import { parseDocument } from '@mdreano/ditto-core';
import { processDocument, toLoadError, type Dataset, type LoadError } from './data';
import { generateSample, type SampleId } from './samples';

export type Phase = 'reading' | 'parsing' | 'analyzing';

export type WorkerRequest =
  | { id: number; type: 'blob'; blob: Blob; rootId?: string }
  | { id: number; type: 'url'; url: string; rootId?: string }
  | { id: number; type: 'sample'; sample: SampleId; rootId?: string }
  | { id: number; type: 'root'; rootId: string };

export type WorkerResponse =
  | { id: number; type: 'progress'; phase: Phase; loaded?: number; total?: number }
  | { id: number; type: 'ok'; dataset: Dataset; bytes?: number }
  | { id: number; type: 'error'; error: LoadError };

interface WorkerScope {
  postMessage(message: WorkerResponse): void;
  addEventListener(type: 'message', listener: (event: MessageEvent<WorkerRequest>) => void): void;
}

const scope = self as unknown as WorkerScope;
const post = (message: WorkerResponse) => scope.postMessage(message);

/** The last parsed document, to switch roots without parsing again. */
let current: { doc: unknown; format: Dataset['format'] } | null = null;

async function isGzip(blob: Blob): Promise<boolean> {
  const head = new Uint8Array(await blob.slice(0, 2).arrayBuffer());
  return head[0] === 0x1f && head[1] === 0x8b;
}

/** Reads a byte stream as text, reporting progress on the raw bytes, gunzipping when asked. */
async function readText(
  stream: ReadableStream<Uint8Array>,
  gzip: boolean,
  report: (loaded: number) => void,
): Promise<string> {
  let loaded = 0;
  let source = stream.pipeThrough(
    new TransformStream<Uint8Array, Uint8Array>({
      transform(chunk, controller) {
        loaded += chunk.byteLength;
        report(loaded);
        controller.enqueue(chunk);
      },
    }),
  );
  if (gzip) {
    source = source.pipeThrough(
      new DecompressionStream('gzip') as unknown as TransformStream<Uint8Array, Uint8Array>,
    );
  }
  const reader = source.getReader();
  const decoder = new TextDecoder();
  const parts: string[] = [];
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    parts.push(decoder.decode(value, { stream: true }));
  }
  parts.push(decoder.decode());
  return parts.join('');
}

function progressReporter(id: number, total: number | undefined) {
  let last = 0;
  return (loaded: number) => {
    const now = performance.now();
    if (now - last < 60 && loaded !== total) return;
    last = now;
    post({ id, type: 'progress', phase: 'reading', loaded, total });
  };
}

function fromText(id: number, text: string, rootId?: string): Dataset {
  if (!text.trim()) throw new Error('This document is empty.');
  post({ id, type: 'progress', phase: 'parsing' });
  current = parseDocument(text);
  post({ id, type: 'progress', phase: 'analyzing' });
  return processDocument(current.doc, current.format, rootId);
}

async function fetchText(id: number, url: string): Promise<{ text: string; bytes: number }> {
  let response: Response;
  try {
    response = await fetch(url);
  } catch {
    throw new Error(
      'The URL could not be loaded. The server may not allow other websites to read it (CORS), or it is unreachable. Download the file and open it instead.',
    );
  }
  if (!response.ok)
    throw new Error(`The server answered ${response.status} ${response.statusText}`.trim() + '.');
  const length = Number(response.headers.get('content-length')) || undefined;
  if (!response.body) {
    const text = await response.text();
    return { text, bytes: text.length };
  }
  const gzip = /\.gz($|\?)/i.test(url) && !response.headers.get('content-encoding');
  let bytes = 0;
  const report = progressReporter(id, length);
  const text = await readText(response.body, gzip, (loaded) => {
    bytes = loaded;
    report(loaded);
  });
  return { text, bytes };
}

async function handle(request: WorkerRequest): Promise<void> {
  const { id } = request;
  switch (request.type) {
    case 'blob': {
      const gzip = await isGzip(request.blob);
      const text = await readText(
        request.blob.stream(),
        gzip,
        progressReporter(id, request.blob.size),
      );
      post({
        id,
        type: 'ok',
        dataset: fromText(id, text, request.rootId),
        bytes: request.blob.size,
      });
      return;
    }
    case 'url': {
      const { text, bytes } = await fetchText(id, request.url);
      post({ id, type: 'ok', dataset: fromText(id, text, request.rootId), bytes });
      return;
    }
    case 'sample': {
      post({ id, type: 'progress', phase: 'parsing' });
      current = generateSample(request.sample);
      post({ id, type: 'progress', phase: 'analyzing' });
      post({
        id,
        type: 'ok',
        dataset: processDocument(current.doc, current.format, request.rootId),
      });
      return;
    }
    case 'root': {
      if (!current) throw new Error('No document is loaded.');
      post({ id, type: 'progress', phase: 'analyzing' });
      post({
        id,
        type: 'ok',
        dataset: processDocument(current.doc, current.format, request.rootId),
      });
      return;
    }
  }
}

scope.addEventListener('message', (event: MessageEvent<WorkerRequest>) => {
  handle(event.data).catch((error: unknown) =>
    post({ id: event.data.id, type: 'error', error: toLoadError(error) }),
  );
});
