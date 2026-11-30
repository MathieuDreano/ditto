import { createView, decodeView, encodeView, type ViewState } from '@mdreano/ditto-core';
import { DittoTable } from '@mdreano/ditto-react';
import { useCallback, useEffect, useRef, useState, type ChangeEvent } from 'react';
import { AppHeader } from './components/AppHeader';
import { DropOverlay } from './components/DropOverlay';
import { ErrorCard, type ErrorInfo } from './components/ErrorCard';
import { FileIcon, ShareIcon } from './components/icons';
import { Landing } from './components/Landing';
import { Loading } from './components/Loading';
import { Toast, type ToastMessage } from './components/Toast';
import { baseName, nameFromUrl, type Dataset } from './data';
import { CancelledError, LoadFailure, Loader, type LoadRequest, type Progress } from './loader';
import { SAMPLES, isSampleId, type SampleId } from './samples';
import {
  addRecent,
  forgetView,
  listRecents,
  loadRecentContent,
  loadSavedView,
  loadTheme,
  recentId,
  removeRecent,
  saveView,
  storeTheme,
  updateRecent,
  type RecentEntry,
  type ThemeSetting,
} from './storage';

export type Source = { id: string; name: string } & (
  | { kind: 'file' | 'paste'; blob: Blob }
  | { kind: 'url'; url: string }
  | { kind: 'sample'; sample: SampleId }
);

interface Opened {
  /** Remounts the table when the data or its starting view changes. */
  key: number;
  source: Source;
  dataset: Dataset;
  bytes?: number;
  initialView?: ViewState;
}

interface Failure {
  info: ErrorInfo;
  source: Source;
}

const fileSource = (file: File): Source => ({
  kind: 'file',
  name: file.name || 'Untitled.json',
  id: recentId('file', `${file.name}|${file.size}|${file.lastModified}`),
  blob: file,
});

const textSource = (text: string): Source => ({
  kind: 'paste',
  name: 'Pasted JSON',
  id: recentId('paste', text),
  blob: new Blob([text], { type: 'application/json' }),
});

const urlSource = (url: string): Source => ({
  kind: 'url',
  name: nameFromUrl(url),
  id: recentId('url', url),
  url,
});

const sampleSource = (sample: SampleId): Source => ({
  kind: 'sample',
  name: SAMPLES.find((item) => item.id === sample)?.name ?? sample,
  id: `sample:${sample}`,
  sample,
});

function toRequest(source: Source, rootId?: string): LoadRequest {
  switch (source.kind) {
    case 'url':
      return { type: 'url', url: source.url, rootId };
    case 'sample':
      return { type: 'sample', sample: source.sample, rootId };
    default:
      return { type: 'blob', blob: source.blob, rootId };
  }
}

function readLocation() {
  const params = new URLSearchParams(window.location.search);
  const hash = new URLSearchParams(window.location.hash.replace(/^#/, ''));
  const encoded = hash.get('view');
  const view = encoded ? decodeView(encoded) : undefined;
  const sample = params.get('sample');
  return {
    url: params.get('url') ?? undefined,
    sample: isSampleId(sample) ? sample : undefined,
    view: view && view.columns.length > 0 ? view : undefined,
  };
}

/** Keeps the address bar in sync: `?url=` / `?sample=` are reloadable, files are not. */
function setAddress(source: Source | null) {
  const url = new URL(window.location.href);
  url.search = '';
  url.hash = '';
  if (source?.kind === 'url') url.searchParams.set('url', source.url);
  if (source?.kind === 'sample') url.searchParams.set('sample', source.sample);
  window.history.replaceState(null, '', url);
}

function isEditable(target: EventTarget | null): boolean {
  return (
    target instanceof HTMLElement &&
    (target.isContentEditable ||
      target instanceof HTMLInputElement ||
      target instanceof HTMLTextAreaElement ||
      target instanceof HTMLSelectElement)
  );
}

const looksLikeUrl = (text: string) => /^https?:\/\/\S+$/i.test(text.trim());

function describeFailure(error: unknown, source: Source): ErrorInfo {
  const message = error instanceof Error ? error.message : String(error);
  const line = error instanceof LoadFailure ? error.line : undefined;
  const column = error instanceof LoadFailure ? error.column : undefined;
  const title =
    line !== undefined || /JSON|Unexpected|token/i.test(message)
      ? `${source.name} is not valid JSON`
      : source.kind === 'url'
        ? 'The URL could not be loaded'
        : `${source.name} could not be opened`;
  return { title, message, line, column };
}

export function App() {
  const [theme, setTheme] = useState<ThemeSetting>(loadTheme);
  const [opened, setOpened] = useState<Opened | null>(null);
  const [busy, setBusy] = useState<{ name: string; progress: Progress | null } | null>(null);
  const [failure, setFailure] = useState<Failure | null>(null);
  const [recents, setRecents] = useState<RecentEntry[]>([]);
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const [dragging, setDragging] = useState(false);

  const loaderRef = useRef<Loader | null>(null);
  const fileInput = useRef<HTMLInputElement>(null);
  const ticketRef = useRef(0);
  const keyRef = useRef(0);
  const busyRef = useRef(false);
  const openedRef = useRef<Opened | null>(null);
  const viewRef = useRef<ViewState | null>(null);
  const sharedRef = useRef<ViewState | undefined>(undefined);
  const pendingSave = useRef<{ fingerprint: string; view: ViewState } | null>(null);
  const saveTimer = useRef<number | undefined>(undefined);

  openedRef.current = opened;
  busyRef.current = busy !== null;

  const loader = () => (loaderRef.current ??= new Loader());

  const notify = useCallback((text: string, options: Omit<ToastMessage, 'id' | 'text'> = {}) => {
    setToast({ id: Date.now(), text, ...options });
  }, []);
  const closeToast = useCallback(() => setToast(null), []);

  const flushSave = useCallback(() => {
    window.clearTimeout(saveTimer.current);
    const pending = pendingSave.current;
    pendingSave.current = null;
    if (pending) void saveView(pending.fingerprint, pending.view);
  }, []);

  const onViewChange = useCallback(
    (view: ViewState) => {
      viewRef.current = view;
      const current = openedRef.current;
      if (!current) return;
      pendingSave.current = { fingerprint: current.dataset.fingerprint, view };
      window.clearTimeout(saveTimer.current);
      saveTimer.current = window.setTimeout(flushSave, 400);
    },
    [flushSave],
  );

  const resetView = useCallback(() => {
    const current = openedRef.current;
    if (!current) return;
    pendingSave.current = null;
    window.clearTimeout(saveTimer.current);
    void forgetView(current.dataset.fingerprint);
    viewRef.current = null;
    keyRef.current += 1;
    setOpened({ ...current, key: keyRef.current, initialView: undefined });
  }, []);

  /** Loads a source (or another root of the current document) and shows it. */
  const run = useCallback(
    async (source: Source, rootId?: string, switchingRoot = false) => {
      if (busyRef.current) loader().cancel();
      ticketRef.current += 1;
      const ticket = ticketRef.current;
      setFailure(null);
      setBusy({ name: source.name, progress: null });
      busyRef.current = true;
      try {
        const request: LoadRequest =
          switchingRoot && rootId && loader().hasDocument
            ? { type: 'root', rootId }
            : toRequest(source, rootId);
        const { dataset, bytes } = await loader().load(request, (progress) => {
          if (ticket === ticketRef.current) setBusy({ name: source.name, progress });
        });
        if (ticket !== ticketRef.current) return;

        flushSave();
        const shared = sharedRef.current;
        sharedRef.current = undefined;
        const saved = shared ? undefined : await loadSavedView(dataset.fingerprint);
        if (ticket !== ticketRef.current) return;

        const previous = openedRef.current;
        const size =
          bytes ??
          (switchingRoot && previous?.source.id === source.id ? previous.bytes : undefined);
        keyRef.current += 1;
        viewRef.current = shared ?? saved ?? null;
        setOpened({
          key: keyRef.current,
          source,
          dataset,
          bytes: size,
          initialView: shared ?? saved,
        });
        setBusy(null);
        busyRef.current = false;
        setAddress(source);
        document.title = `${source.name} — Ditto`;

        if (shared) notify('Shared view applied.', { tone: 'success' });
        else if (saved)
          notify('Restored your last view of this kind of data.', {
            action: { label: 'Reset view', run: resetView },
          });

        const entry = {
          id: source.id,
          kind: source.kind,
          name: source.name,
          openedAt: Date.now(),
          rows: dataset.rows.length,
          bytes: size,
          format: dataset.format,
          rootId: dataset.root.id,
          url: source.kind === 'url' ? source.url : undefined,
          sample: source.kind === 'sample' ? source.sample : undefined,
        };
        if (switchingRoot)
          void updateRecent(source.id, { rootId: dataset.root.id, rows: dataset.rows.length });
        else void addRecent(entry, 'blob' in source ? source.blob : undefined).then(setRecents);
      } catch (error) {
        if (ticket !== ticketRef.current) return;
        setBusy(null);
        busyRef.current = false;
        if (error instanceof CancelledError) return;
        setFailure({ info: describeFailure(error, source), source });
      }
    },
    [flushSave, notify, resetView],
  );

  const openFile = useCallback((file: File) => void run(fileSource(file)), [run]);
  const openText = useCallback(
    (text: string) => {
      if (looksLikeUrl(text)) void run(urlSource(text.trim()));
      else void run(textSource(text));
    },
    [run],
  );
  const openUrl = useCallback((url: string) => void run(urlSource(url)), [run]);
  const openSample = useCallback((sample: SampleId) => void run(sampleSource(sample)), [run]);
  const chooseFile = useCallback(() => fileInput.current?.click(), []);

  const openRecent = useCallback(
    async (entry: RecentEntry) => {
      if (entry.kind === 'sample' && entry.sample)
        return run(sampleSource(entry.sample), entry.rootId);
      if (entry.kind === 'url' && entry.url) return run(urlSource(entry.url), entry.rootId);
      const blob = await loadRecentContent(entry.id);
      if (!blob) {
        notify(`${entry.name} was too large to be kept. Open it again.`, {
          action: { label: 'Choose file', run: chooseFile },
        });
        return;
      }
      return run(
        { kind: entry.kind === 'paste' ? 'paste' : 'file', id: entry.id, name: entry.name, blob },
        entry.rootId,
      );
    },
    [run, notify, chooseFile],
  );

  const forgetRecent = useCallback((entry: RecentEntry) => {
    void removeRecent(entry.id).then(setRecents);
  }, []);

  const closeDocument = useCallback(() => {
    flushSave();
    setOpened(null);
    viewRef.current = null;
    setAddress(null);
    document.title = 'Ditto — JSON table explorer';
    void listRecents().then(setRecents);
  }, [flushSave]);

  const changeRoot = useCallback(
    (rootId: string) => {
      const current = openedRef.current;
      if (current) void run(current.source, rootId, true);
    },
    [run],
  );

  const cancel = useCallback(() => {
    loader().cancel();
    ticketRef.current += 1;
    busyRef.current = false;
    setBusy(null);
  }, []);

  const share = useCallback(async () => {
    const current = openedRef.current;
    if (!current) return;
    const view = viewRef.current ?? createView(current.dataset.schema);
    const url = new URL(window.location.href);
    url.hash = `view=${encodeView(view)}`;
    const reloadable = current.source.kind === 'url' || current.source.kind === 'sample';
    const text = reloadable
      ? 'Link copied. It opens the same data with this exact view.'
      : 'Link copied. It holds the view only — your data is not shared. Whoever opens it is asked for their copy of the file.';
    try {
      await navigator.clipboard.writeText(url.toString());
      notify(text, { tone: 'success' });
    } catch {
      window.prompt('Copy this link', url.toString());
    }
  }, [notify]);

  const onFileInput = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (file) openFile(file);
  };

  // Theme
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    storeTheme(theme);
  }, [theme]);

  // Recent documents
  useEffect(() => {
    void listRecents().then(setRecents);
  }, []);

  // Links (?url=, ?sample=, #view=) and files opened from the operating system.
  const started = useRef(false);
  useEffect(() => {
    if (started.current) return;
    started.current = true;
    const initial = readLocation();
    sharedRef.current = initial.view;
    if (initial.url) openUrl(initial.url);
    else if (initial.sample) openSample(initial.sample);
    else if (initial.view) {
      notify('Open the data this link was made for: its view will be applied.', {
        action: { label: 'Choose file', run: chooseFile },
      });
    }
    const launch = (
      window as Window & {
        launchQueue?: {
          setConsumer: (
            consumer: (params: { files?: readonly FileSystemFileHandle[] }) => void,
          ) => void;
        };
      }
    ).launchQueue;
    launch?.setConsumer((params) => {
      const handle = params.files?.[0];
      if (handle) void handle.getFile().then(openFile);
    });
  }, [openUrl, openSample, openFile, notify, chooseFile]);

  // Paste, drag and drop, ⌘O: anywhere on the page.
  const handlers = useRef({ openFile, openText, chooseFile });
  handlers.current = { openFile, openText, chooseFile };
  useEffect(() => {
    let depth = 0;
    // Only outside documents: columns and fields dragged inside the table carry their own type.
    const hasData = (event: DragEvent) => {
      const types = event.dataTransfer?.types ?? [];
      if (types.some((type) => type.startsWith('application/x-ditto'))) return false;
      return types.some(
        (type) => type === 'Files' || type === 'text/uri-list' || type === 'text/plain',
      );
    };

    const onPaste = (event: ClipboardEvent) => {
      if (isEditable(event.target)) return;
      const file = event.clipboardData?.files[0];
      const text = event.clipboardData?.getData('text/plain') ?? '';
      if (file) handlers.current.openFile(file);
      else if (text.trim()) handlers.current.openText(text);
      else return;
      event.preventDefault();
    };
    const onDragEnter = (event: DragEvent) => {
      if (!hasData(event)) return;
      event.preventDefault();
      depth += 1;
      setDragging(true);
    };
    const onDragOver = (event: DragEvent) => {
      if (!hasData(event)) return;
      event.preventDefault();
      if (event.dataTransfer) event.dataTransfer.dropEffect = 'copy';
    };
    const onDragLeave = () => {
      depth = Math.max(0, depth - 1);
      if (depth === 0) setDragging(false);
    };
    const onDrop = (event: DragEvent) => {
      depth = 0;
      setDragging(false);
      const data = event.dataTransfer;
      if (!data || event.defaultPrevented || isEditable(event.target) || !hasData(event)) return;
      const file = data.files[0];
      const text = data.getData('text/uri-list') || data.getData('text/plain');
      if (!file && !text.trim()) return;
      event.preventDefault();
      if (file) handlers.current.openFile(file);
      else handlers.current.openText(text);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'o') {
        event.preventDefault();
        handlers.current.chooseFile();
      }
    };
    const onHide = () => flushSave();

    window.addEventListener('paste', onPaste);
    window.addEventListener('dragenter', onDragEnter);
    window.addEventListener('dragover', onDragOver);
    window.addEventListener('dragleave', onDragLeave);
    window.addEventListener('drop', onDrop);
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('pagehide', onHide);
    return () => {
      window.removeEventListener('paste', onPaste);
      window.removeEventListener('dragenter', onDragEnter);
      window.removeEventListener('dragover', onDragOver);
      window.removeEventListener('dragleave', onDragLeave);
      window.removeEventListener('drop', onDrop);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('pagehide', onHide);
    };
  }, [flushSave]);

  return (
    <div className="app">
      <AppHeader
        theme={theme}
        onTheme={setTheme}
        onHome={closeDocument}
        onClose={opened ? closeDocument : undefined}
        onRoot={changeRoot}
        document={
          opened
            ? {
                name: opened.source.name,
                rows: opened.dataset.rows.length,
                bytes: opened.bytes,
                format: opened.dataset.format,
                roots: opened.dataset.roots,
                rootId: opened.dataset.root.id,
              }
            : undefined
        }
        actions={
          opened && (
            <>
              <button
                type="button"
                className="app-button is-quiet"
                onClick={chooseFile}
                title="Open another file (⌘O)"
              >
                <FileIcon /> <span className="app-hide-narrow">Open</span>
              </button>
              <button
                type="button"
                className="app-button is-quiet"
                onClick={() => void share()}
                title="Copy a link to this view"
              >
                <ShareIcon /> <span className="app-hide-narrow">Share view</span>
              </button>
            </>
          )
        }
      />
      <main className="app-main">
        {opened ? (
          <DittoTable
            key={opened.key}
            data={opened.dataset.rows}
            schema={opened.dataset.schema}
            defaultView={opened.initialView}
            onViewChange={onViewChange}
            theme={theme}
            exportName={baseName(opened.source.name)}
            globalShortcuts
          />
        ) : (
          <Landing
            recents={recents}
            onChooseFile={chooseFile}
            onPaste={openText}
            onUrl={openUrl}
            onSample={openSample}
            onRecent={(entry) => void openRecent(entry)}
            onForget={forgetRecent}
          />
        )}
      </main>
      <input
        ref={fileInput}
        type="file"
        hidden
        accept=".json,.ndjson,.jsonl,.gz,.txt,application/json,application/x-ndjson,application/gzip"
        onChange={onFileInput}
        data-testid="file-input"
      />
      {dragging && <DropOverlay />}
      {busy && <Loading name={busy.name} progress={busy.progress} onCancel={cancel} />}
      {failure && (
        <ErrorCard
          error={failure.info}
          source={'blob' in failure.source ? failure.source.blob : undefined}
          onClose={() => setFailure(null)}
          onRetry={failure.source.kind === 'url' ? () => void run(failure.source) : undefined}
        />
      )}
      <Toast toast={toast} onClose={closeToast} />
    </div>
  );
}
