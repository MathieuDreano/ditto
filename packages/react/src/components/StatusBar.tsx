import { setOption } from '@mdreano/ditto-core';
import { useDittoContext } from '../context';
import { formatCount } from '../utils';

/** Counts: rows, records, groups, selection, columns. */
export function StatusBar() {
  const d = useDittoContext();
  const { setView, rows, records, unwound, groups, selection, columns, autoHidden } = d;
  const filtered = rows.length !== unwound.length;
  const split = unwound.length !== records.length;
  return (
    <div className="dt-statusbar" role="status" aria-live="polite">
      <span>
        <strong>{formatCount(rows.length)}</strong> {rows.length === 1 ? 'row' : 'rows'}
        {filtered && <span className="dt-muted"> of {formatCount(unwound.length)}</span>}
        {split && <span className="dt-muted"> · from {formatCount(records.length)} records</span>}
      </span>
      {groups.length > 0 && (
        <span>
          {formatCount(groups.length)} {groups.length === 1 ? 'group' : 'groups'}
        </span>
      )}
      {selection.size > 0 && (
        <span>
          {formatCount(selection.size)} selected
          <button type="button" className="dt-link-btn" onClick={() => d.setSelection([])}>
            clear
          </button>
        </span>
      )}
      <span className="dt-spacer-flex" />
      {d.pending && <span className="dt-pending">Updating…</span>}
      <span>
        {formatCount(columns.length)} {columns.length === 1 ? 'column' : 'columns'}
        {autoHidden.length > 0 && (
          <button
            type="button"
            className="dt-link-btn"
            title={`Auto-hidden: ${autoHidden.join(', ')}`}
            onClick={() =>
              setView((v) => setOption(setOption(v, 'hideEmpty', false), 'hideConstant', false))
            }
          >
            +{formatCount(autoHidden.length)} hidden
          </button>
        )}
      </span>
    </div>
  );
}
