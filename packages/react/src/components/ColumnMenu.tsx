import {
  EACH,
  EACH_VALUE,
  canExpandColumn,
  collapseGroup,
  expandColumn,
  findField,
  hideColumn,
  isUnwound,
  pinColumn,
  renameColumn,
  samePath,
  setAggregate,
  setColumnDisplay,
  setSort,
  showOnly,
  sortDirection,
  toggleGroupBy,
  toggleUnwind,
  type AggregateFn,
  type ColumnSpec,
  type DisplayMode,
  type ViewState,
} from '@mdreano/ditto-core';
import { useState } from 'react';
import { useDittoContext } from '../context';
import { columnLabel, pathLabel } from '../describe';
import {
  ArrowDown,
  ArrowUp,
  Close,
  Collapse,
  Copy,
  Expand,
  EyeOff,
  Eye,
  Filter,
  Group,
  Pin,
  Split,
} from '../icons';
import { copyText, percent, unwindTargets } from '../utils';
import { MenuHeading, MenuItem, MenuList, MenuSeparator, Segmented } from './Menu';
import { Popover } from './Popover';
import { TypeBadge } from './TypeBadge';

export interface ColumnMenuProps {
  column: ColumnSpec;
  anchor: DOMRect;
  onClose: () => void;
  onAutoFit?: (column: ColumnSpec) => void;
}

function parentPrefix(path: readonly string[]): string[] | null {
  const parent = path.slice(0, -1);
  while (parent.length && (parent.at(-1) === EACH || parent.at(-1) === EACH_VALUE)) parent.pop();
  return parent.length ? parent : null;
}

const DISPLAY_OPTIONS: ReadonlyArray<{ value: DisplayMode; label: string; title: string }> = [
  { value: 'auto', label: 'Auto', title: 'Best rendering for the value' },
  { value: 'chips', label: 'Chips', title: 'Items or keys as chips' },
  { value: 'count', label: 'Count', title: 'Number of items or keys' },
  { value: 'json', label: 'JSON', title: 'Compact JSON' },
];

const AGGREGATE_OPTIONS: ReadonlyArray<{ value: AggregateFn | 'none'; label: string }> = [
  { value: 'none', label: '—' },
  { value: 'count', label: 'count' },
  { value: 'distinct', label: 'distinct' },
  { value: 'sum', label: 'sum' },
  { value: 'avg', label: 'avg' },
  { value: 'min', label: 'min' },
  { value: 'max', label: 'max' },
];

/** Everything you can do with a column. */
export function ColumnMenu({ column, anchor, onClose, onAutoFit }: ColumnMenuProps) {
  const d = useDittoContext();
  const { view, schema, setView } = d;
  const [renaming, setRenaming] = useState(false);
  const [name, setName] = useState(column.label ?? '');
  const field = findField(schema, column.path);
  const label = columnLabel(column);
  const dir = sortDirection(view, column.path);
  const grouped = view.groupBy.some((path) => samePath(path, column.path));
  const targets = unwindTargets(column.path, schema);
  const expandable = canExpandColumn(schema, column.path);
  const parent = parentPrefix(column.path);
  const run = (update: (v: ViewState) => ViewState, close = true) => {
    setView(update);
    if (close) onClose();
  };

  return (
    <Popover anchor={anchor} onClose={onClose} className="dt-column-menu" label={`Column ${label}`}>
      <div className="dt-menu-header">
        <TypeBadge field={field} />
        <div className="dt-menu-titles">
          {renaming ? (
            <form
              onSubmit={(event) => {
                event.preventDefault();
                run((v) => renameColumn(v, column.id, name));
              }}
            >
              <input
                className="dt-input"
                data-autofocus
                autoFocus
                value={name}
                placeholder={pathLabel(column.path)}
                aria-label="Column name"
                onChange={(event) => setName(event.target.value)}
              />
            </form>
          ) : (
            <div className="dt-menu-title">{label}</div>
          )}
          {(renaming || column.id !== label) && <code className="dt-path">{column.id}</code>}
          {field && (
            <div className="dt-menu-stats">
              {percent(field.rowsNonEmpty, schema.rowCount)} filled ·{' '}
              {field.distinctCapped ? '≥' : ''}
              {field.distinct} distinct
              {field.min !== undefined && field.max !== undefined
                ? ` · ${field.min} – ${field.max}`
                : ''}
            </div>
          )}
        </div>
      </div>
      <MenuList>
        <MenuItem
          icon={<ArrowUp />}
          checked={dir === 'asc'}
          onSelect={() => run((v) => setSort(v, [{ path: column.path, dir: 'asc' }]))}
        >
          Sort ascending
        </MenuItem>
        <MenuItem
          icon={<ArrowDown />}
          checked={dir === 'desc'}
          onSelect={() => run((v) => setSort(v, [{ path: column.path, dir: 'desc' }]))}
        >
          Sort descending
        </MenuItem>
        {dir && (
          <MenuItem
            icon={<Close />}
            onSelect={() =>
              run((v) =>
                setSort(
                  v,
                  v.sort.filter((spec) => !samePath(spec.path, column.path)),
                ),
              )
            }
          >
            Clear sort
          </MenuItem>
        )}
        <MenuSeparator />
        <MenuItem
          icon={<Filter />}
          onSelect={() => {
            d.openFilterEditor(column.path, anchor);
            onClose();
          }}
        >
          Filter…
        </MenuItem>
        <MenuItem
          icon={<Group />}
          checked={grouped}
          onSelect={() => run((v) => toggleGroupBy(v, column.path))}
        >
          Group rows by {label}
        </MenuItem>
        {targets.map((target) => (
          <MenuItem
            key={target.join('\u0000')}
            icon={<Split />}
            checked={isUnwound(view, target)}
            hint="one row per item"
            onSelect={() => run((v) => toggleUnwind(v, target))}
          >
            Split rows on {pathLabel(target)}
          </MenuItem>
        ))}
        {expandable && (
          <MenuItem
            icon={<Expand />}
            onSelect={() => run((v) => expandColumn(v, column.path, schema))}
          >
            Show sub-fields as columns
          </MenuItem>
        )}
        {parent && (
          <MenuItem icon={<Collapse />} onSelect={() => run((v) => collapseGroup(v, parent))}>
            Collapse into {pathLabel(parent)}
          </MenuItem>
        )}
        {field && field.kind !== 'primitive' && (
          <>
            <MenuSeparator />
            <MenuHeading>Display</MenuHeading>
            <Segmented
              label="Display"
              value={column.display ?? 'auto'}
              options={DISPLAY_OPTIONS}
              onChange={(display) => run((v) => setColumnDisplay(v, column.id, display), false)}
            />
          </>
        )}
        {view.groupBy.length > 0 && (
          <>
            <MenuSeparator />
            <MenuHeading>Summary on group rows</MenuHeading>
            <Segmented
              label="Summary on group rows"
              value={view.aggregates[column.id] ?? 'none'}
              options={AGGREGATE_OPTIONS}
              onChange={(fn) =>
                run((v) => setAggregate(v, column.id, fn === 'none' ? null : fn), false)
              }
            />
          </>
        )}
        <MenuSeparator />
        <MenuItem
          icon={<Pin />}
          checked={!!column.pinned}
          onSelect={() => run((v) => pinColumn(v, column.id, !column.pinned))}
        >
          {column.pinned ? 'Unpin' : 'Pin to the left'}
        </MenuItem>
        <MenuItem icon={<span className="dt-glyph">Aa</span>} onSelect={() => setRenaming(true)}>
          Rename…
        </MenuItem>
        {onAutoFit && (
          <MenuItem
            icon={<span className="dt-glyph">↔</span>}
            onSelect={() => {
              onAutoFit(column);
              onClose();
            }}
          >
            Fit width to content
          </MenuItem>
        )}
        <MenuItem
          icon={<Copy />}
          onSelect={() => {
            void copyText(column.id);
            onClose();
          }}
        >
          Copy path
        </MenuItem>
        <MenuSeparator />
        <MenuItem icon={<EyeOff />} onSelect={() => run((v) => hideColumn(v, column.path))}>
          Hide column
        </MenuItem>
        <MenuItem icon={<Eye />} onSelect={() => run((v) => showOnly(v, [column.path]))}>
          Hide all other columns
        </MenuItem>
      </MenuList>
    </Popover>
  );
}
