import { useState, type FormEvent } from 'react';
import { formatBytes } from '../data';
import { SAMPLES, type SampleId } from '../samples';
import type { RecentEntry } from '../storage';
import {
  ClipboardIcon,
  ClockIcon,
  CloseIcon,
  FileIcon,
  LinkIcon,
  LockIcon,
  SparkIcon,
  UploadIcon,
} from './icons';

export interface LandingProps {
  recents: RecentEntry[];
  onChooseFile: () => void;
  onPaste: (text: string) => void;
  onUrl: (url: string) => void;
  onSample: (id: SampleId) => void;
  onRecent: (entry: RecentEntry) => void;
  onForget: (entry: RecentEntry) => void;
}

const isMac =
  typeof navigator !== 'undefined' &&
  /mac|iphone|ipad/i.test(navigator.platform || navigator.userAgent);
const MOD = isMac ? '⌘' : 'Ctrl';

function timeAgo(time: number): string {
  const seconds = Math.round((time - Date.now()) / 1000);
  const format = new Intl.RelativeTimeFormat('en', { numeric: 'auto' });
  const steps: [Intl.RelativeTimeFormatUnit, number][] = [
    ['year', 31_536_000],
    ['month', 2_592_000],
    ['week', 604_800],
    ['day', 86_400],
    ['hour', 3_600],
    ['minute', 60],
  ];
  for (const [unit, size] of steps) {
    if (Math.abs(seconds) >= size) return format.format(Math.round(seconds / size), unit);
  }
  return 'just now';
}

const KIND_ICON = {
  file: FileIcon,
  paste: ClipboardIcon,
  url: LinkIcon,
  sample: SparkIcon,
} as const;

export function Landing({
  recents,
  onChooseFile,
  onPaste,
  onUrl,
  onSample,
  onRecent,
  onForget,
}: LandingProps) {
  const [pasting, setPasting] = useState(false);
  const [text, setText] = useState('');
  const [url, setUrl] = useState('');

  const submitUrl = (event: FormEvent) => {
    event.preventDefault();
    const value = url.trim();
    if (value) onUrl(value);
  };

  return (
    <div className="app-landing">
      <section className="app-hero">
        <h1>
          Make sense of any <span>JSON list</span>.
        </h1>
        <p>
          Open an export, a log or an API response. Keep only the fields you care about, split
          arrays into rows, group, filter and compare — without writing a single query.
        </p>
      </section>

      <section className="app-open" aria-label="Open a document">
        <button type="button" className="app-dropzone" onClick={onChooseFile}>
          <UploadIcon width={28} height={28} />
          <strong>Drop a file here, or click to choose</strong>
          <span>.json, .ndjson, .jsonl — gzip works too · {MOD}O</span>
        </button>

        <div className="app-open-row">
          {pasting ? (
            <form
              className="app-paste"
              onSubmit={(event) => {
                event.preventDefault();
                if (text.trim()) onPaste(text);
              }}
            >
              <textarea
                autoFocus
                value={text}
                onChange={(event) => setText(event.target.value)}
                placeholder='[{"id": 1, "name": "…"}, …]'
                spellCheck={false}
                aria-label="JSON to explore"
              />
              <div className="app-paste-actions">
                <button
                  type="button"
                  className="app-button is-quiet"
                  onClick={() => setPasting(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="app-button is-primary" disabled={!text.trim()}>
                  Explore
                </button>
              </div>
            </form>
          ) : (
            <>
              <button type="button" className="app-button" onClick={() => setPasting(true)}>
                <ClipboardIcon /> Paste JSON
                <kbd>{MOD}V</kbd>
              </button>
              <form className="app-url" onSubmit={submitUrl}>
                <LinkIcon />
                <input
                  type="url"
                  value={url}
                  onChange={(event) => setUrl(event.target.value)}
                  placeholder="https://api.example.com/items.json"
                  aria-label="URL of a JSON document"
                />
                <button type="submit" className="app-button" disabled={!url.trim()}>
                  Load
                </button>
              </form>
            </>
          )}
        </div>
      </section>

      {recents.length > 0 && (
        <section className="app-section" aria-labelledby="app-recents-title">
          <h2 id="app-recents-title">
            <ClockIcon /> Recent
          </h2>
          <ul className="app-recents">
            {recents.map((entry) => {
              const KindIcon = KIND_ICON[entry.kind];
              return (
                <li key={entry.id}>
                  <button type="button" className="app-recent" onClick={() => onRecent(entry)}>
                    <KindIcon className="app-recent-icon" />
                    <span className="app-recent-name">{entry.name}</span>
                    <span className="app-recent-meta">
                      {entry.rows.toLocaleString('en')} rows
                      {entry.bytes ? ` · ${formatBytes(entry.bytes)}` : ''}
                      {!entry.stored && ' · not kept, open again'} · {timeAgo(entry.openedAt)}
                    </span>
                  </button>
                  <button
                    type="button"
                    className="app-icon-button"
                    aria-label={`Forget ${entry.name}`}
                    title="Forget"
                    onClick={() => onForget(entry)}
                  >
                    <CloseIcon />
                  </button>
                </li>
              );
            })}
          </ul>
        </section>
      )}

      <section className="app-section" aria-labelledby="app-samples-title">
        <h2 id="app-samples-title">
          <SparkIcon /> Try a sample
        </h2>
        <div className="app-samples">
          {SAMPLES.map((sample) => (
            <button
              key={sample.id}
              type="button"
              className="app-sample"
              onClick={() => onSample(sample.id)}
            >
              <strong>{sample.name}</strong>
              <span>{sample.description}</span>
              <small>{sample.rows}</small>
            </button>
          ))}
        </div>
      </section>

      <section className="app-tips" aria-label="Tips">
        <div>
          <kbd>{MOD}K</kbd> every action
        </div>
        <div>
          <kbd>/</kbd> search
        </div>
        <div>
          <kbd>{MOD}Z</kbd> undo anything
        </div>
        <div>
          <kbd>Double-click</kbd> a row to inspect it
        </div>
        <div>
          <kbd>Right-click</kbd> a header to filter, group or split
        </div>
      </section>

      <footer className="app-privacy">
        <LockIcon /> Your data never leaves your browser. Files are read locally; nothing is
        uploaded.
      </footer>
    </div>
  );
}
