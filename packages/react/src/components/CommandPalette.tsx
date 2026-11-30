import {
  clearFilters,
  flattenFields,
  formatPath,
  hasColumn,
  hideColumn,
  isUnwound,
  setOption,
  setSort,
  showColumn,
  showOnly,
  toggleGroupBy,
  toggleUnwind,
  type FieldNode,
  type ViewState,
} from '@mdreano/ditto-core';
import {
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { createPortal } from 'react-dom';
import { PortalContext, useDittoContext } from '../context';
import { pathLabel } from '../describe';
import {
  ArrowDown,
  ArrowUp,
  Eye,
  EyeOff,
  Filter,
  Group,
  Split,
  Command as CommandIcon,
} from '../icons';
import { cx, fuzzyScore, pointRect } from '../utils';
import type { DittoController } from '../useDitto';
import { TypeBadge } from './TypeBadge';

export interface PaletteCommand {
  id: string;
  label: string;
  /** Extra text matched by the search (e.g. a field path). */
  keywords?: string;
  hint?: string;
  icon?: ReactNode;
  field?: FieldNode;
  run: (controller: DittoController, anchor: DOMRect) => void;
}

const RESULT_LIMIT = 60;

function globalCommands(d: DittoController): PaletteCommand[] {
  const v = d.view;
  const update = (fn: (view: ViewState) => ViewState) => () => d.setView(fn);
  const list: Array<PaletteCommand | false> = [
    {
      id: 'fields',
      label: d.panels.fields ? 'Hide fields panel' : 'Show fields panel',
      run: () => d.setPanels({ fields: !d.panels.fields }),
    },
    {
      id: 'inspector',
      label: d.panels.inspector ? 'Hide inspector' : 'Show inspector',
      run: () => d.setPanels({ inspector: !d.panels.inspector }),
    },
    (v.filters.length > 0 || !!v.search) && {
      id: 'clear-filters',
      label: 'Clear filters and search',
      run: update(clearFilters),
    },
    v.groupBy.length > 0 && {
      id: 'ungroup',
      label: 'Remove grouping',
      run: update((view) => ({ ...view, groupBy: [] })),
    },
    v.groupBy.length > 0 && {
      id: 'expand-groups',
      label: 'Expand all groups',
      run: () => d.setAllGroups(true),
    },
    v.groupBy.length > 0 && {
      id: 'collapse-groups',
      label: 'Collapse all groups',
      run: () => d.setAllGroups(false),
    },
    v.unwind.length > 0 && {
      id: 'unsplit',
      label: 'Merge split rows back',
      run: update((view) => ({ ...view, unwind: [] })),
    },
    v.sort.length > 0 && {
      id: 'unsort',
      label: 'Remove sorting',
      run: update((view) => setSort(view, [])),
    },
    {
      id: 'hide-empty',
      label: `${v.options.hideEmpty ? 'Show' : 'Hide'} empty columns`,
      run: update((view) => setOption(view, 'hideEmpty', !view.options.hideEmpty)),
    },
    {
      id: 'hide-constant',
      label: `${v.options.hideConstant ? 'Show' : 'Hide'} constant columns`,
      run: update((view) => setOption(view, 'hideConstant', !view.options.hideConstant)),
    },
    {
      id: 'ditto-marks',
      label: `${v.options.dittoMarks ? 'Disable' : 'Enable'} ditto marks (〃)`,
      run: update((view) => setOption(view, 'dittoMarks', !view.options.dittoMarks)),
    },
    {
      id: 'density-compact',
      label: 'Density: compact',
      run: update((view) => setOption(view, 'density', 'compact')),
    },
    {
      id: 'density-normal',
      label: 'Density: normal',
      run: update((view) => setOption(view, 'density', 'normal')),
    },
    {
      id: 'density-comfortable',
      label: 'Density: comfortable',
      run: update((view) => setOption(view, 'density', 'comfortable')),
    },
    d.canUndo && { id: 'undo', label: 'Undo', hint: '⌘Z', run: () => d.undo() },
    d.canRedo && { id: 'redo', label: 'Redo', hint: '⌘⇧Z', run: () => d.redo() },
    { id: 'reset', label: 'Reset view', run: () => d.resetView() },
  ];
  return list.filter((item): item is PaletteCommand => !!item);
}

function fieldCommands(d: DittoController, field: FieldNode): PaletteCommand[] {
  const { view } = d;
  const path = field.path;
  const name = pathLabel(path);
  const keywords = formatPath(path);
  const shown = hasColumn(view, path);
  const list: Array<PaletteCommand | false> = [
    shown
      ? {
          id: `hide:${field.id}`,
          label: `Hide ${name}`,
          icon: <EyeOff size={14} />,
          run: () => d.setView((v) => hideColumn(v, path)),
        }
      : {
          id: `show:${field.id}`,
          label: `Show ${name}`,
          icon: <Eye size={14} />,
          run: () => d.setView((v) => showColumn(v, path)),
        },
    {
      id: `only:${field.id}`,
      label: `Show only ${name}`,
      icon: <Eye size={14} />,
      run: () => d.setView((v) => showOnly(v, [path])),
    },
    {
      id: `filter:${field.id}`,
      label: `Filter ${name}…`,
      icon: <Filter size={14} />,
      run: (c, anchor) => c.openFilterEditor(path, anchor),
    },
    field.kind === 'primitive' && {
      id: `group:${field.id}`,
      label: view.groupBy.some((p) => formatPath(p) === field.id)
        ? `Stop grouping by ${name}`
        : `Group by ${name}`,
      icon: <Group size={14} />,
      run: () => d.setView((v) => toggleGroupBy(v, path)),
    },
    (field.kind === 'array' || field.kind === 'map') && {
      id: `split:${field.id}`,
      label: isUnwound(view, path) ? `Merge rows split on ${name}` : `Split rows on ${name}`,
      icon: <Split size={14} />,
      run: () => d.setView((v) => toggleUnwind(v, path)),
    },
    field.kind === 'primitive' && {
      id: `asc:${field.id}`,
      label: `Sort by ${name} ascending`,
      icon: <ArrowUp size={14} />,
      run: () => d.setView((v) => setSort(v, [{ path, dir: 'asc' }])),
    },
    field.kind === 'primitive' && {
      id: `desc:${field.id}`,
      label: `Sort by ${name} descending`,
      icon: <ArrowDown size={14} />,
      run: () => d.setView((v) => setSort(v, [{ path, dir: 'desc' }])),
    },
  ];
  return list
    .filter((item): item is PaletteCommand => !!item)
    .map((item) => ({ ...item, keywords, field }));
}

/** ⌘K: search any field and act on it, or run a view command. */
export function CommandPalette() {
  const d = useDittoContext();
  if (!d.paletteOpen) return null;
  return <PaletteDialog onClose={() => d.setPaletteOpen(false)} />;
}

function PaletteDialog({ onClose }: { onClose: () => void }) {
  const d = useDittoContext();
  const container = useContext(PortalContext);
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const listRef = useRef<HTMLUListElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const fields = useMemo(() => flattenFields(d.schema), [d.schema]);

  const results = useMemo(() => {
    const q = query.trim();
    const global = globalCommands(d);
    if (!q) return global;
    const all = [...global, ...fields.flatMap((field) => fieldCommands(d, field))];
    return all
      .map((command) => ({
        command,
        score: Math.max(
          fuzzyScore(q, command.label),
          command.keywords ? fuzzyScore(q, command.keywords) - 5 : -1,
        ),
      }))
      .filter((item) => item.score >= 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, RESULT_LIMIT)
      .map((item) => item.command);
  }, [d, fields, query]);

  const current = Math.min(active, Math.max(results.length - 1, 0));

  // give the focus back on close (layout effect: runs before a popover opened by a command takes it)
  useLayoutEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    return () => {
      if (previous && document.contains(previous)) previous.focus({ preventScroll: true });
    };
  }, []);

  useEffect(() => {
    listRef.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: 'nearest' });
  }, [current]);

  const run = (command: PaletteCommand) => {
    const rect = dialogRef.current?.getBoundingClientRect();
    const anchor = rect ? pointRect(rect.left + 16, rect.top + 48) : pointRect(80, 80);
    onClose();
    command.run(d, anchor);
  };

  const content = (
    <div
      className="dt-palette-backdrop"
      onPointerDown={(event) => event.target === event.currentTarget && onClose()}
    >
      <div
        ref={dialogRef}
        className="dt-palette"
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
      >
        <div className="dt-palette-input">
          <CommandIcon size={16} />
          <input
            autoFocus
            className="dt-input dt-input-bare"
            role="combobox"
            aria-expanded="true"
            aria-controls="dt-palette-list"
            aria-activedescendant={results[current] ? `dt-cmd-${current}` : undefined}
            placeholder="Type a field or a command…"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setActive(0);
            }}
            onKeyDown={(event) => {
              if (event.key === 'ArrowDown') {
                event.preventDefault();
                setActive((current + 1) % Math.max(results.length, 1));
              } else if (event.key === 'ArrowUp') {
                event.preventDefault();
                setActive((current - 1 + results.length) % Math.max(results.length, 1));
              } else if (event.key === 'Enter') {
                event.preventDefault();
                const command = results[current];
                if (command) run(command);
              } else if (event.key === 'Escape') {
                event.preventDefault();
                event.stopPropagation();
                onClose();
              }
            }}
          />
        </div>
        <ul ref={listRef} id="dt-palette-list" className="dt-palette-list" role="listbox">
          {results.map((command, i) => (
            <li
              key={command.id}
              id={`dt-cmd-${i}`}
              role="option"
              aria-selected={i === current}
              className={cx('dt-palette-item', i === current && 'is-active')}
              onPointerMove={() => i !== current && setActive(i)}
              onClick={() => run(command)}
            >
              <span className="dt-palette-icon">
                {command.field ? <TypeBadge field={command.field} /> : command.icon}
              </span>
              <span className="dt-palette-label">{command.label}</span>
              {command.field && <code className="dt-path">{formatPath(command.field.path)}</code>}
              {command.hint && <kbd>{command.hint}</kbd>}
            </li>
          ))}
          {results.length === 0 && <li className="dt-muted dt-pad">Nothing matches “{query}”.</li>}
        </ul>
        {!query && (
          <div className="dt-palette-footer dt-muted">
            Type a field name to show, filter, group, split or sort it.
          </div>
        )}
      </div>
    </div>
  );
  return container ? createPortal(content, container) : content;
}
