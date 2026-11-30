import type { Dataset } from './data';
import type { Phase, WorkerRequest, WorkerResponse } from './worker';

export type LoadRequest = DistributiveOmit<WorkerRequest, 'id'>;
type DistributiveOmit<T, K extends PropertyKey> = T extends unknown ? Omit<T, K> : never;

export interface Progress {
  phase: Phase;
  loaded?: number;
  total?: number;
}

export interface LoadResult {
  dataset: Dataset;
  bytes?: number;
}

/** Error raised by the worker; keeps the parse position when there is one. */
export class LoadFailure extends Error {
  readonly line?: number;
  readonly column?: number;

  constructor(message: string, line?: number, column?: number) {
    super(message);
    this.name = 'LoadFailure';
    this.line = line;
    this.column = column;
  }
}

export class CancelledError extends Error {
  constructor() {
    super('Cancelled');
    this.name = 'CancelledError';
  }
}

interface Pending {
  resolve: (result: LoadResult) => void;
  reject: (error: Error) => void;
  onProgress?: (progress: Progress) => void;
}

/** Parses and analyzes documents in a worker so that the page stays responsive. */
export class Loader {
  private worker: Worker | null = null;
  private nextId = 1;
  private pending = new Map<number, Pending>();

  private ensureWorker(): Worker {
    if (this.worker) return this.worker;
    const worker = new Worker(new URL('./worker.ts', import.meta.url), {
      type: 'module',
      name: 'ditto-loader',
    });
    worker.addEventListener('message', (event: MessageEvent<WorkerResponse>) => {
      const message = event.data;
      const entry = this.pending.get(message.id);
      if (!entry) return;
      if (message.type === 'progress') {
        entry.onProgress?.({ phase: message.phase, loaded: message.loaded, total: message.total });
        return;
      }
      this.pending.delete(message.id);
      if (message.type === 'ok') entry.resolve({ dataset: message.dataset, bytes: message.bytes });
      else
        entry.reject(
          new LoadFailure(message.error.message, message.error.line, message.error.column),
        );
    });
    worker.addEventListener('error', (event) => {
      const error = new LoadFailure(event.message || 'The document could not be processed.');
      for (const entry of this.pending.values()) entry.reject(error);
      this.pending.clear();
      this.reset();
    });
    this.worker = worker;
    return worker;
  }

  /** True when the worker still holds the last document (needed to switch roots without reloading). */
  get hasDocument(): boolean {
    return this.worker !== null;
  }

  load(request: LoadRequest, onProgress?: (progress: Progress) => void): Promise<LoadResult> {
    const id = this.nextId;
    this.nextId += 1;
    return new Promise<LoadResult>((resolve, reject) => {
      this.pending.set(id, { resolve, reject, onProgress });
      this.ensureWorker().postMessage({ ...request, id } as WorkerRequest);
    });
  }

  /** Stops whatever the worker is doing. The worker restarts on the next load. */
  cancel(): void {
    for (const entry of this.pending.values()) entry.reject(new CancelledError());
    this.pending.clear();
    this.reset();
  }

  private reset() {
    this.worker?.terminate();
    this.worker = null;
  }
}
