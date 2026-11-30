import {
  generalizePath,
  hasColumn,
  isPrimitive,
  setValuesFilter,
  showColumn,
  hideColumn,
  toggleGroupBy,
  isEmpty,
} from '@mdreano/ditto-core';
import { useState } from 'react';
import { useDittoContext } from '../context';
import { ArrowDown, ArrowUp, Close, Copy, Eye, EyeOff, Filter, Group, Search } from '../icons';
import { copyText, formatCount } from '../utils';
import { JsonTree } from './JsonTree';

export interface InspectorProps {
  onClose?: () => void;
}

/** Full JSON of the inspected row. Any node can be turned into a column, a filter or a grouping. */
export function Inspector({ onClose }: InspectorProps) {
  const d = useDittoContext();
  const { inspected: row, rows, view, setView } = d;
  const [query, setQuery] = useState('');
  const [copied, setCopied] = useState(false);
  const position = row ? rows.findIndex((item) => item.id === row.id) : -1;

  const go = (delta: number) => {
    const next = rows[position + delta];
    if (next) d.inspect(next);
  };

  return (
    <aside className="dt-panel dt-inspector" aria-label="Row inspector">
      <div className="dt-panel-header">
        <span className="dt-panel-title">
          {row ? `Record #${row.index + 1}` : 'Inspector'}
          {row && row.id !== String(row.index) && <span className="dt-muted"> · {row.id}</span>}
        </span>
        {row && position >= 0 && (
          <span className="dt-muted">
            {formatCount(position + 1)} / {formatCount(rows.length)}
          </span>
        )}
        <span className="dt-spacer-flex" />
        {row && (
          <>
            <button
              type="button"
              className="dt-icon-btn"
              title="Previous row"
              aria-label="Previous row"
              disabled={position <= 0}
              onClick={() => go(-1)}
            >
              <ArrowUp />
            </button>
            <button
              type="button"
              className="dt-icon-btn"
              title="Next row"
              aria-label="Next row"
              disabled={position < 0 || position >= rows.length - 1}
              onClick={() => go(1)}
            >
              <ArrowDown />
            </button>
            <button
              type="button"
              className="dt-icon-btn"
              title={copied ? 'Copied' : 'Copy JSON'}
              aria-label="Copy JSON"
              onClick={async () => {
                if (await copyText(JSON.stringify(row.data, null, 2))) {
                  setCopied(true);
                  setTimeout(() => setCopied(false), 1200);
                }
              }}
            >
              <Copy />
            </button>
          </>
        )}
        {onClose && (
          <button
            type="button"
            className="dt-icon-btn"
            title="Close"
            aria-label="Close inspector"
            onClick={onClose}
          >
            <Close />
          </button>
        )}
      </div>
      {row ? (
        <>
          <div className="dt-panel-search">
            <Search size={14} />
            <input
              className="dt-input dt-input-bare"
              value={query}
              placeholder="Find in this record…"
              aria-label="Find in this record"
              onChange={(event) => setQuery(event.target.value)}
            />
          </div>
          <div className="dt-panel-body">
            <JsonTree
              key={row.id}
              value={row.data}
              query={query}
              isHighlighted={(path) => hasColumn(view, generalizePath(row.data, path))}
              renderActions={(path, value) => {
                const columnPath = generalizePath(row.data, path);
                const shown = hasColumn(view, columnPath);
                const primitive = isPrimitive(value) || value === null;
                return (
                  <>
                    <button
                      type="button"
                      className="dt-icon-btn"
                      title={shown ? 'Hide column' : 'Show as a column'}
                      aria-label={shown ? 'Hide column' : 'Show as a column'}
                      onClick={() =>
                        setView((v) =>
                          shown ? hideColumn(v, columnPath) : showColumn(v, columnPath),
                        )
                      }
                    >
                      {shown ? <EyeOff size={13} /> : <Eye size={13} />}
                    </button>
                    {primitive && (
                      <>
                        <button
                          type="button"
                          className="dt-icon-btn"
                          title="Only rows with this value"
                          aria-label="Filter on this value"
                          onClick={() =>
                            setView((v) =>
                              setValuesFilter(
                                v,
                                columnPath,
                                [isEmpty(value) ? undefined : value],
                                'in',
                              ),
                            )
                          }
                        >
                          <Filter size={13} />
                        </button>
                        <button
                          type="button"
                          className="dt-icon-btn"
                          title="Group rows by this field"
                          aria-label="Group by this field"
                          onClick={() => setView((v) => toggleGroupBy(v, columnPath))}
                        >
                          <Group size={13} />
                        </button>
                      </>
                    )}
                  </>
                );
              }}
            />
          </div>
        </>
      ) : (
        <div className="dt-panel-empty">
          <p>Click a row to see its full JSON.</p>
          <p className="dt-muted">
            From here, any field can become a column, a filter or a grouping.
          </p>
        </div>
      )}
    </aside>
  );
}
