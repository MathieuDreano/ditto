import {
  EXPORT_EXTENSION,
  EXPORT_MIME,
  exportRows,
  setOption,
  setSearch,
  type ExportFormat,
  type ViewOptions,
  type ViewState,
} from '@mdreano/ditto-core';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { useDittoContext } from '../context';
import {
  Command,
  Compare,
  Copy,
  Download,
  Fields,
  Inspector as InspectorIcon,
  More,
  Redo,
  Reset,
  Search,
  Undo,
  Close,
} from '../icons';
import { copyText, cx, downloadText, formatCount } from '../utils';
import { MenuHeading, MenuItem, MenuList, MenuSeparator, Segmented } from './Menu';
import { Popover } from './Popover';

export interface ToolbarProps {
  start?: ReactNode;
  end?: ReactNode;
  /** Base name of exported files. */
  exportName?: string;
}

const COMPARE_ID = 'compare';

/** True when the view shows the "compare selected rows" state. */
export function isComparing(view: ViewState): boolean {
  return view.filters.some((filter) => filter.id === COMPARE_ID);
}

/** Keeps only the given rows and hides the columns where they agree. */
export function compareRows(view: ViewState, ids: Iterable<string>): ViewState {
  const filters = view.filters.filter((filter) => filter.id !== COMPARE_ID);
  return {
    ...view,
    filters: [...filters, { id: COMPARE_ID, path: [], op: 'rows', values: [...ids] }],
    options: { ...view.options, hideConstant: true },
  };
}

export function stopComparing(view: ViewState): ViewState {
  if (!isComparing(view)) return view;
  return {
    ...view,
    filters: view.filters.filter((filter) => filter.id !== COMPARE_ID),
    options: { ...view.options, hideConstant: false },
  };
}

const FORMATS: ReadonlyArray<{ value: ExportFormat; label: string }> = [
  { value: 'csv', label: 'CSV' },
  { value: 'tsv', label: 'TSV (spreadsheet paste)' },
  { value: 'json', label: 'JSON' },
  { value: 'ndjson', label: 'NDJSON' },
  { value: 'markdown', label: 'Markdown table' },
];

export function Toolbar({ start, end, exportName = 'ditto' }: ToolbarProps) {
  const d = useDittoContext();
  const { view, setView, panels, setPanels, selection } = d;
  const [popover, setPopover] = useState<{ kind: 'options' | 'export'; anchor: DOMRect } | null>(
    null,
  );
  const toggle = (kind: 'options' | 'export', element: Element) =>
    setPopover((current) =>
      current?.kind === kind ? null : { kind, anchor: element.getBoundingClientRect() },
    );
  const comparing = isComparing(view);

  return (
    <div className="dt-toolbar" role="toolbar" aria-label="Table tools">
      {start}
      <button
        type="button"
        className={cx('dt-btn dt-btn-ghost', panels.fields && 'is-on')}
        aria-pressed={panels.fields}
        title="Fields panel"
        onClick={() => setPanels({ fields: !panels.fields })}
      >
        <Fields />
        <span className="dt-btn-label">Fields</span>
      </button>
      <SearchBox />
      {(selection.size >= 2 || comparing) && (
        <button
          type="button"
          className={cx('dt-btn', comparing ? 'is-on' : 'dt-btn-accent')}
          title={
            comparing
              ? 'Show all rows again'
              : 'Show only the selected rows and the fields where they differ'
          }
          onClick={() => setView((v) => (comparing ? stopComparing(v) : compareRows(v, selection)))}
        >
          <Compare />
          <span className="dt-btn-label">
            {comparing ? 'Stop comparing' : `Compare ${selection.size}`}
          </span>
        </button>
      )}
      <span className="dt-spacer-flex" />
      <button
        type="button"
        className="dt-icon-btn"
        title="Undo (⌘Z)"
        aria-label="Undo"
        disabled={!d.canUndo}
        onClick={d.undo}
      >
        <Undo />
      </button>
      <button
        type="button"
        className="dt-icon-btn"
        title="Redo (⌘⇧Z)"
        aria-label="Redo"
        disabled={!d.canRedo}
        onClick={d.redo}
      >
        <Redo />
      </button>
      <button
        type="button"
        className={cx('dt-icon-btn', popover?.kind === 'export' && 'is-on')}
        title="Export"
        aria-label="Export"
        aria-haspopup="menu"
        onClick={(event) => toggle('export', event.currentTarget)}
      >
        <Download />
      </button>
      <button
        type="button"
        className={cx('dt-icon-btn', popover?.kind === 'options' && 'is-on')}
        title="View options"
        aria-label="View options"
        aria-haspopup="dialog"
        onClick={(event) => toggle('options', event.currentTarget)}
      >
        <More />
      </button>
      <button
        type="button"
        className={cx('dt-icon-btn', panels.inspector && 'is-on')}
        aria-pressed={panels.inspector}
        title="Row inspector"
        aria-label="Row inspector"
        onClick={() => setPanels({ inspector: !panels.inspector })}
      >
        <InspectorIcon />
      </button>
      <button
        type="button"
        className="dt-btn dt-btn-ghost dt-kbd-btn"
        title="Command palette (⌘K)"
        aria-label="Command palette"
        onClick={() => d.setPaletteOpen(true)}
      >
        <Command size={14} />
        <kbd>K</kbd>
      </button>
      {end}
      {popover?.kind === 'options' && (
        <ViewOptionsPopover anchor={popover.anchor} onClose={() => setPopover(null)} />
      )}
      {popover?.kind === 'export' && (
        <ExportPopover
          anchor={popover.anchor}
          onClose={() => setPopover(null)}
          exportName={exportName}
        />
      )}
    </div>
  );
}

function SearchBox() {
  const d = useDittoContext();
  const { view, setView } = d;
  const [text, setText] = useState(view.search);
  const lastSent = useRef(view.search);
  // follow external changes (undo, clear filters…)
  useEffect(() => {
    if (view.search !== lastSent.current) {
      lastSent.current = view.search;
      setText(view.search);
    }
  }, [view.search]);
  const update = (value: string) => {
    setText(value);
    lastSent.current = value;
    setView((v) => setSearch(v, value), { merge: 'search' });
  };
  return (
    <div className={cx('dt-search', text && 'has-value')}>
      <Search size={14} />
      <input
        className="dt-input dt-input-bare"
        type="search"
        value={text}
        placeholder="Search rows…"
        aria-label="Search rows"
        data-ditto-search
        onChange={(event) => update(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === 'Escape' && text) {
            event.stopPropagation();
            update('');
          }
        }}
      />
      {text && (
        <button
          type="button"
          className="dt-icon-btn dt-search-clear"
          aria-label="Clear search"
          onClick={() => update('')}
        >
          <Close size={12} />
        </button>
      )}
      <button
        type="button"
        className="dt-search-scope"
        title={
          view.options.searchScope === 'all'
            ? 'Searching whole records. Click to search visible columns only.'
            : 'Searching visible columns. Click to search whole records.'
        }
        onClick={() =>
          setView((v) =>
            setOption(v, 'searchScope', v.options.searchScope === 'all' ? 'visible' : 'all'),
          )
        }
      >
        {view.options.searchScope === 'all' ? 'all fields' : 'visible'}
      </button>
    </div>
  );
}

function ViewOptionsPopover({ anchor, onClose }: { anchor: DOMRect; onClose: () => void }) {
  const d = useDittoContext();
  const { view, setView } = d;
  const toggle = (key: 'hideEmpty' | 'hideConstant' | 'dittoMarks') =>
    setView((v) => setOption(v, key, !v.options[key]));
  return (
    <Popover
      anchor={anchor}
      onClose={onClose}
      align="end"
      label="View options"
      className="dt-options"
    >
      <MenuList>
        <MenuHeading>Columns</MenuHeading>
        <MenuItem
          checked={view.options.hideEmpty}
          onSelect={() => toggle('hideEmpty')}
          hint="no value in these rows"
        >
          Hide empty columns
        </MenuItem>
        <MenuItem
          checked={view.options.hideConstant}
          onSelect={() => toggle('hideConstant')}
          hint="same value everywhere"
        >
          Hide constant columns
        </MenuItem>
        <MenuSeparator />
        <MenuHeading>Rows</MenuHeading>
        <MenuItem
          checked={view.options.dittoMarks}
          onSelect={() => toggle('dittoMarks')}
          hint="〃 for repeated values"
        >
          Ditto marks
        </MenuItem>
        <div className="dt-menu-row">
          <span>Density</span>
          <Segmented<ViewOptions['density']>
            label="Density"
            value={view.options.density}
            options={[
              { value: 'compact', label: 'S', title: 'Compact' },
              { value: 'normal', label: 'M', title: 'Normal' },
              { value: 'comfortable', label: 'L', title: 'Comfortable' },
            ]}
            onChange={(density) => setView((v) => setOption(v, 'density', density))}
          />
        </div>
        <MenuSeparator />
        <MenuItem
          icon={<Reset />}
          onSelect={() => {
            d.resetView();
            onClose();
          }}
          danger
        >
          Reset view
        </MenuItem>
      </MenuList>
    </Popover>
  );
}

function ExportPopover({
  anchor,
  onClose,
  exportName,
}: {
  anchor: DOMRect;
  onClose: () => void;
  exportName: string;
}) {
  const d = useDittoContext();
  const [format, setFormat] = useState<ExportFormat>('csv');
  const [mode, setMode] = useState<'columns' | 'records'>('columns');
  const [done, setDone] = useState<string | null>(null);
  const tabular = format === 'csv' || format === 'tsv' || format === 'markdown';
  const effectiveMode = tabular ? 'columns' : mode;
  const selected = d.selection.size > 0 ? d.rows.filter((row) => d.selection.has(row.id)) : null;
  const [scope, setScope] = useState<'rows' | 'selection'>(selected ? 'selection' : 'rows');
  const rows = scope === 'selection' && selected ? selected : d.rows;
  const build = () => exportRows(rows, d.columns, format, { mode: effectiveMode });

  return (
    <Popover anchor={anchor} onClose={onClose} align="end" label="Export" className="dt-export">
      <div className="dt-export-body">
        <div className="dt-menu-title">Export {formatCount(rows.length)} rows</div>
        <label className="dt-field">
          <span>Format</span>
          <select
            className="dt-input dt-select"
            value={format}
            data-autofocus
            onChange={(event) => setFormat(event.target.value as ExportFormat)}
          >
            {FORMATS.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
        </label>
        {selected && (
          <div className="dt-menu-row">
            <span>Rows</span>
            <Segmented
              label="Rows to export"
              value={scope}
              options={[
                { value: 'rows', label: `All (${formatCount(d.rows.length)})` },
                { value: 'selection', label: `Selected (${formatCount(selected.length)})` },
              ]}
              onChange={setScope}
            />
          </div>
        )}
        {!tabular && (
          <div className="dt-menu-row">
            <span>Content</span>
            <Segmented
              label="Content"
              value={mode}
              options={[
                { value: 'columns', label: 'Visible columns', title: 'Only the visible columns' },
                {
                  value: 'records',
                  label: 'Full records',
                  title: 'The original records, untouched',
                },
              ]}
              onChange={setMode}
            />
          </div>
        )}
        <div className="dt-export-actions">
          <button
            type="button"
            className="dt-btn"
            onClick={async () => {
              if (await copyText(build())) setDone('Copied to clipboard');
            }}
          >
            <Copy size={14} /> Copy
          </button>
          <button
            type="button"
            className="dt-btn dt-btn-primary"
            onClick={() => {
              downloadText(
                build(),
                `${exportName}.${EXPORT_EXTENSION[format]}`,
                EXPORT_MIME[format],
              );
              onClose();
            }}
          >
            <Download size={14} /> Download
          </button>
        </div>
        {done && <div className="dt-hint">{done}</div>}
      </div>
    </Popover>
  );
}
