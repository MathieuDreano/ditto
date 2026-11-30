import { useEffect, useState } from 'react';

export interface ErrorInfo {
  title: string;
  message: string;
  line?: number;
  column?: number;
}

interface Excerpt {
  lines: { number: number; text: string }[];
  line: number;
  column?: number;
}

const MAX_EXCERPT_SOURCE = 20 * 1024 * 1024;
const MAX_LINE = 160;

/** Lines around a parse error, trimmed around the column for minified documents. */
export function makeExcerpt(text: string, line: number, column?: number): Excerpt {
  const all = text.split('\n');
  const from = Math.max(1, line - 2);
  const to = Math.min(all.length, line + 1);
  const offset = column && column > MAX_LINE ? column - MAX_LINE / 2 : 0;
  const lines = [];
  for (let n = from; n <= to; n += 1) {
    let value = (all[n - 1] ?? '').replace(/\r$/, '');
    if (offset) value = `…${value.slice(offset)}`;
    if (value.length > MAX_LINE) value = `${value.slice(0, MAX_LINE)}…`;
    lines.push({ number: n, text: value });
  }
  return { lines, line, column: column ? column - offset + (offset ? 1 : 0) : undefined };
}

export function ErrorCard({
  error,
  source,
  onClose,
  onRetry,
}: {
  error: ErrorInfo;
  /** The document, to show where parsing failed. */
  source?: Blob;
  onClose: () => void;
  onRetry?: () => void;
}) {
  const [excerpt, setExcerpt] = useState<Excerpt | null>(null);

  useEffect(() => {
    const { line, column } = error;
    if (!source || !line || source.size > MAX_EXCERPT_SOURCE) return;
    let alive = true;
    source
      .text()
      .then((text) => alive && setExcerpt(makeExcerpt(text, line, column)))
      .catch(() => undefined);
    return () => {
      alive = false;
    };
  }, [error, source]);

  return (
    <div
      className="app-overlay"
      role="alertdialog"
      aria-modal="true"
      aria-labelledby="app-error-title"
      onClick={onClose}
    >
      <div className="app-card app-error" onClick={(event) => event.stopPropagation()}>
        <h2 id="app-error-title">{error.title}</h2>
        <p className="app-error-message">{error.message}</p>
        {error.line !== undefined && (
          <p className="app-error-position">
            Line {error.line}
            {error.column !== undefined && `, column ${error.column}`}
          </p>
        )}
        {excerpt && (
          <pre className="app-error-excerpt">
            {excerpt.lines.map((item) => (
              <div
                key={item.number}
                className={item.number === excerpt.line ? 'is-error' : undefined}
              >
                <span className="app-error-lineno">{item.number}</span>
                {item.text || ' '}
                {item.number === excerpt.line && excerpt.column !== undefined && (
                  <div
                    className="app-error-caret"
                    style={{ paddingLeft: `calc(${excerpt.column - 1}ch + 5ch)` }}
                  >
                    ^
                  </div>
                )}
              </div>
            ))}
          </pre>
        )}
        <div className="app-error-actions">
          {onRetry && (
            <button type="button" className="app-button" onClick={onRetry}>
              Try again
            </button>
          )}
          <button type="button" className="app-button is-primary" onClick={onClose} autoFocus>
            OK
          </button>
        </div>
      </div>
    </div>
  );
}
