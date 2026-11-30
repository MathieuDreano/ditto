import { decodeView, encodeView, pathId, type ViewState } from '@mdreano/ditto-core';
import { DittoTable } from '@mdreano/ditto-react';
import '@mdreano/ditto-react/styles.css';
import { StrictMode, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { makeIssues } from './data';

function viewFromHash(): ViewState | undefined {
  const encoded = new URLSearchParams(location.hash.slice(1)).get('view');
  if (!encoded) return undefined;
  const view = decodeView(encoded);
  return view.columns.length > 0 ? view : undefined;
}

function App() {
  const issues = useMemo(() => makeIssues(1000), []);
  const [copied, setCopied] = useState(false);
  const [view, setView] = useState<ViewState | undefined>(viewFromHash);

  const share = async () => {
    if (!view) return;
    const url = `${location.origin}${location.pathname}#view=${encodeView(view)}`;
    history.replaceState(null, '', url);
    await navigator.clipboard?.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <DittoTable
      data={issues}
      height="100vh"
      // Start from the shared view if there is one; Ditto still owns the state.
      defaultView={view}
      onViewChange={setView}
      exportName="issues"
      globalShortcuts
      toolbarEnd={
        <button type="button" className="dt-btn" onClick={share}>
          {copied ? 'Link copied' : 'Share view'}
        </button>
      }
      renderCell={(value, column) => {
        if (pathId(column.path) === 'state') {
          const open = value === 'open';
          return (
            <span style={{ color: open ? 'var(--dt-success)' : 'var(--dt-fg-muted)' }}>
              {open ? '● open' : '○ closed'}
            </span>
          );
        }
        return undefined;
      }}
    />
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
