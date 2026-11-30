import {
  aggregate,
  canExpandColumn,
  cellValue,
  collapseGroup,
  createView,
  clearFilters,
  expandColumn,
  hideColumn,
  isAncestor,
  isEmpty,
  isPrimitive,
  isUnwound,
  moveColumn,
  moveGroup,
  pinColumn,
  resizeColumn,
  samePath,
  showColumn,
  sortDirection,
  toText,
  toggleSort,
  valueKey,
  findField,
  headerLayout,
  type AggregateFn,
  type ColumnSpec,
  type GroupNode,
  type HeaderGroupCell,
  type HeaderLeafCell,
  type JsonRow,
  type ViewRow,
  type ViewState,
} from '@mdreano/ditto-core';
import { useVirtualizer } from '@tanstack/react-virtual';
import {
  useCallback,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type DragEvent,
  type KeyboardEvent,
  type MouseEvent,
  type PointerEvent,
  type ReactNode,
} from 'react';
import { useDittoContext } from '../context';
import { columnLabel, pathLabel } from '../describe';
import { dragPayload, endDrag, isDittoDrag, startDrag } from '../dnd';
import {
  ArrowDown,
  ArrowUp,
  ChevronRight,
  Collapse,
  EyeOff,
  Filter,
  Group,
  More,
  Plus,
  Split,
} from '../icons';
import { columnWidth, copyText, cx, formatCount, formatNumber, pointRect } from '../utils';
import { CellMenu } from './CellMenu';
import { CellValue, valueTitle } from './CellValue';
import { ColumnMenu } from './ColumnMenu';
import { TypeBadge } from './TypeBadge';

export const ROW_HEIGHTS = { compact: 26, normal: 32, comfortable: 40 } as const;
export const HEADER_ROW_HEIGHT = 30;
export const GUTTER_WIDTH = 56;

/** Wide enough for the longest row number, e.g. `1234.12` once arrays are split. */
function gutterWidth(rows: readonly ViewRow[]): number {
  let longest = 0;
  for (const row of rows) if (row.id.length > longest) longest = row.id.length;
  return Math.max(GUTTER_WIDTH, 32 + Math.ceil(longest * 6.8));
}
const GROUP_LABEL_MIN = 260;
const INITIAL_RECT = { width: 1024, height: 640 };

interface ActiveCell {
  row: number;
  col: number;
}

type MenuState =
  | { kind: 'column'; column: ColumnSpec; anchor: DOMRect }
  | { kind: 'cell'; row: ViewRow; column: ColumnSpec | null; anchor: DOMRect }
  | null;

type GroupSummary =
  | { kind: 'aggregate'; fn: AggregateFn; value: unknown }
  | { kind: 'common'; value: unknown }
  | null;

export interface GridProps {
  onRowClick?: (record: JsonRow, row: ViewRow) => void;
  /** Custom cell content. Return `undefined` to use the default rendering. */
  renderCell?: (value: unknown, column: ColumnSpec, row: ViewRow) => ReactNode | undefined;
}

function isDitto(value: unknown, previous: unknown): boolean {
  if (isEmpty(value)) return false;
  // split rows share the objects of their parent record
  if (value === previous) return true;
  if (isPrimitive(value)) return false;
  return (
    Array.isArray(value) &&
    value.length <= 20 &&
    value.every(isPrimitive) &&
    valueKey(previous) === valueKey(value)
  );
}

function commonValue(rows: readonly ViewRow[], path: string[]): GroupSummary {
  const first = rows[0];
  if (!first) return null;
  const value = cellValue(first, path);
  if (isEmpty(value)) return null;
  const key = valueKey(value);
  for (let i = 1; i < rows.length; i += 1) {
    if (valueKey(cellValue(rows[i] as ViewRow, path)) !== key) return null;
  }
  return { kind: 'common', value };
}

function formatAggregate(value: unknown): string {
  if (typeof value === 'number') return formatNumber(value);
  if (value === undefined) return '–';
  return toText(value);
}

function sum(values: readonly number[], from = 0, to = values.length): number {
  let total = 0;
  for (let i = from; i < to; i += 1) total += values[i] ?? 0;
  return total;
}

/** The virtualized table: multi-level headers, pinned columns, group rows. */
export function Grid({ onRowClick, renderCell }: GridProps) {
  const d = useDittoContext();
  const { view, schema, columns, items, setView, selection, unwound } = d;
  const scrollRef = useRef<HTMLDivElement>(null);
  const rowHeight = ROW_HEIGHTS[view.options.density];
  const [active, setActive] = useState<ActiveCell | null>(null);
  const [menu, setMenu] = useState<MenuState>(null);
  const [drop, setDrop] = useState<{ index: number; after: boolean } | null>(null);
  const resizing = useRef(false);

  /* ---------------- geometry ---------------- */

  const layout = useMemo(() => headerLayout(columns), [columns]);
  const widths = useMemo(
    () => columns.map((spec) => columnWidth(spec, schema, columnLabel(spec))),
    [columns, schema],
  );
  const gutter = useMemo(() => gutterWidth(unwound), [unwound]);
  const offsets = useMemo(() => {
    const out: number[] = [];
    let x = gutter;
    for (const width of widths) {
      out.push(x);
      x += width;
    }
    return out;
  }, [widths, gutter]);
  const totalWidth = gutter + sum(widths);
  const firstUnpinned = columns.findIndex((spec) => !spec.pinned);
  const pinnedCount = firstUnpinned < 0 ? columns.length : firstUnpinned;
  const pinnedWidth = sum(widths, 0, pinnedCount);
  const levels = Math.max(1, layout.levels);
  const headerHeight = levels * HEADER_ROW_HEIGHT;

  const groupCover = useMemo(() => {
    let cover = pinnedCount;
    let width = gutter + pinnedWidth;
    while (width < GROUP_LABEL_MIN && cover < columns.length) {
      width += widths[cover] ?? 0;
      cover += 1;
    }
    return { cover, width: Math.max(width, cover >= columns.length ? GROUP_LABEL_MIN : 0) };
  }, [pinnedCount, pinnedWidth, columns.length, widths, gutter]);

  /* ---------------- virtualization ---------------- */

  const rowKey = useCallback(
    (index: number) => {
      const item = items[index];
      if (!item) return index;
      return item.type === 'group' ? `g:${item.group.id}` : `r:${item.row.id}`;
    },
    [items],
  );
  // eslint-disable-next-line react-hooks/incompatible-library -- the virtualizer re-renders us on scroll
  const rowVirtualizer = useVirtualizer({
    count: items.length,
    getScrollElement: () => scrollRef.current,
    estimateSize: () => rowHeight,
    getItemKey: rowKey,
    overscan: 12,
    paddingStart: headerHeight,
    scrollPaddingStart: headerHeight,
    initialRect: INITIAL_RECT,
  });
  useLayoutEffect(() => {
    rowVirtualizer.measure();
  }, [rowVirtualizer, rowHeight]);

  const unpinnedCount = columns.length - pinnedCount;
  const colKey = useCallback(
    (index: number) =>
      `${columns[pinnedCount + index]?.id ?? index}:${widths[pinnedCount + index] ?? 0}`,
    [columns, widths, pinnedCount],
  );
  const colVirtualizer = useVirtualizer({
    horizontal: true,
    count: unpinnedCount,
    getScrollElement: () => scrollRef.current,
    estimateSize: (index) => widths[pinnedCount + index] ?? 120,
    getItemKey: colKey,
    overscan: 3,
    paddingStart: gutter + pinnedWidth,
    scrollPaddingStart: gutter + pinnedWidth,
    initialRect: INITIAL_RECT,
  });
  const visibleColumnIndexes = colVirtualizer
    .getVirtualItems()
    .map((item) => item.index + pinnedCount);
  const virtualRows = rowVirtualizer.getVirtualItems();

  /* ---------------- helpers ---------------- */

  const activeRow = active && items.length ? Math.min(active.row, items.length - 1) : -1;
  const activeCol = active && columns.length ? Math.min(active.col, columns.length - 1) : -1;

  const summaryCache = useMemo(() => {
    void view.aggregates;
    return new WeakMap<GroupNode, Map<string, GroupSummary>>();
  }, [view.aggregates]);

  const groupSummary = (group: GroupNode, column: ColumnSpec): GroupSummary => {
    let perGroup = summaryCache.get(group);
    if (!perGroup) {
      perGroup = new Map();
      summaryCache.set(group, perGroup);
    }
    if (perGroup.has(column.id)) return perGroup.get(column.id) ?? null;
    const fn = view.aggregates[column.id];
    const summary: GroupSummary = fn
      ? { kind: 'aggregate', fn, value: aggregate(group.rows, column.path, fn) }
      : commonValue(group.rows, column.path);
    perGroup.set(column.id, summary);
    return summary;
  };

  const autoFit = useCallback(
    (column: ColumnSpec) => {
      let width = columnLabel(column).length * 7.5 + 64;
      for (const row of d.rows.slice(0, 1000)) {
        const text = toText(cellValue(row, column.path));
        width = Math.max(width, Math.min(text.length, 90) * 7.2 + 28);
      }
      setView((v) => resizeColumn(v, column.id, Math.min(width, 640)));
    },
    [d.rows, setView],
  );

  const scrollTo = (row: number, col: number) => {
    if (row >= 0) rowVirtualizer.scrollToIndex(row, { align: 'auto' });
    if (col >= pinnedCount) colVirtualizer.scrollToIndex(col - pinnedCount, { align: 'auto' });
  };

  const activate = (row: number, col: number) => {
    setActive({ row, col });
    const column = columns[col];
    d.setActiveColumn(column ? column.id : null);
  };

  /** Renders pinned cells, then the visible unpinned ones separated by spacers. */
  const renderCells = (from: number, render: (column: ColumnSpec, index: number) => ReactNode) => {
    const out: ReactNode[] = [];
    for (let i = from; i < pinnedCount; i += 1) out.push(render(columns[i] as ColumnSpec, i));
    const start = Math.max(from, pinnedCount);
    let cursor = start < columns.length ? (offsets[start] as number) : totalWidth;
    for (const i of visibleColumnIndexes) {
      if (i < start) continue;
      const left = offsets[i] as number;
      if (left > cursor)
        out.push(
          <div key={`spacer-${i}`} className="dt-spacer" style={{ width: left - cursor }} />,
        );
      out.push(render(columns[i] as ColumnSpec, i));
      cursor = left + (widths[i] as number);
    }
    return out;
  };

  const cellClass = (index: number, extra?: string | false) =>
    cx(
      'dt-cell',
      index < pinnedCount && 'is-pinned',
      index === pinnedCount - 1 && 'is-last-pinned',
      extra,
    );
  const cellStyle = (index: number) => ({
    width: widths[index],
    left: index < pinnedCount ? offsets[index] : undefined,
  });

  /* ---------------- header ---------------- */

  const startResize = (
    event: PointerEvent<HTMLSpanElement>,
    column: ColumnSpec,
    startWidth: number,
  ) => {
    event.preventDefault();
    event.stopPropagation();
    const target = event.currentTarget;
    target.setPointerCapture?.(event.pointerId);
    const startX = event.clientX;
    resizing.current = true;
    const move = (moveEvent: globalThis.PointerEvent) => {
      setView((v) => resizeColumn(v, column.id, startWidth + moveEvent.clientX - startX), {
        merge: `resize:${column.id}`,
      });
    };
    const up = () => {
      target.removeEventListener('pointermove', move);
      target.removeEventListener('pointerup', up);
      target.removeEventListener('pointercancel', up);
      setTimeout(() => {
        resizing.current = false;
      });
    };
    target.addEventListener('pointermove', move);
    target.addEventListener('pointerup', up);
    target.addEventListener('pointercancel', up);
  };

  const onDragOver = (event: DragEvent<HTMLElement>, index: number, after?: boolean) => {
    if (!isDittoDrag(event)) return;
    event.preventDefault();
    event.stopPropagation();
    event.dataTransfer.dropEffect = 'move';
    let side = after;
    if (side === undefined) {
      const rect = event.currentTarget.getBoundingClientRect();
      side = event.clientX > rect.left + rect.width / 2;
    }
    setDrop((previous) =>
      previous?.index === index && previous.after === side ? previous : { index, after: !!side },
    );
  };

  const onDrop = (event: DragEvent<HTMLElement>, index: number) => {
    if (!isDittoDrag(event)) return;
    event.preventDefault();
    event.stopPropagation();
    const payload = dragPayload(event);
    const after = drop?.index === index ? drop.after : false;
    setDrop(null);
    endDrag();
    const target = columns[index];
    if (!payload || !target) return;
    setView((v) => {
      const targetIndex = v.columns.findIndex((spec) => spec.id === target.id);
      if (targetIndex < 0) return v;
      if (payload.kind === 'group') {
        if (isAncestor(payload.path, target.path)) return v;
        const moved = moveGroup(v, payload.path, targetIndex + (after ? 1 : 0));
        return {
          ...moved,
          columns: moved.columns.map((spec) =>
            isAncestor(payload.path, spec.path) && !!spec.pinned !== !!target.pinned
              ? { ...spec, pinned: target.pinned || undefined }
              : spec,
          ),
        };
      }
      if (payload.id === target.id) return v;
      const without = v.columns.filter((spec) => spec.id !== payload.id);
      const at = without.findIndex((spec) => spec.id === target.id) + (after ? 1 : 0);
      let next =
        without.length === v.columns.length
          ? showColumn(v, payload.path, at)
          : moveColumn(v, payload.id, at);
      const moved = next.columns.find((spec) => spec.id === payload.id);
      if (moved && !!moved.pinned !== !!target.pinned)
        next = pinColumn(next, payload.id, !!target.pinned);
      return next;
    });
  };

  const onHeaderDrop = (event: DragEvent<HTMLElement>) => {
    if (!isDittoDrag(event)) return;
    event.preventDefault();
    const payload = dragPayload(event);
    setDrop(null);
    endDrag();
    if (payload?.kind === 'column') setView((v) => showColumn(v, payload.path, v.columns.length));
  };

  const openColumnMenu = (column: ColumnSpec, anchor: DOMRect) =>
    setMenu((current) =>
      current?.kind === 'column' && current.column.id === column.id && anchor.width > 0
        ? null
        : { kind: 'column', column, anchor },
    );

  const renderLeaf = (cell: HeaderLeafCell) => {
    const { column } = cell;
    const index = cell.start;
    const field = findField(schema, column.path);
    const dir = sortDirection(view, column.path);
    const sortIndex =
      view.sort.length > 1 ? view.sort.findIndex((spec) => samePath(spec.path, column.path)) : -1;
    const filtered = view.filters.some(
      (filter) => !filter.disabled && samePath(filter.path, column.path),
    );
    const grouped = view.groupBy.some((path) => samePath(path, column.path));
    const split = isUnwound(view, column.path);
    const expandable = canExpandColumn(schema, column.path);
    const width = widths[index] as number;
    return (
      <div
        key={cell.key}
        role="columnheader"
        aria-sort={dir === 'asc' ? 'ascending' : dir === 'desc' ? 'descending' : undefined}
        aria-colindex={index + 2}
        data-column={column.id}
        className={cx(
          'dt-th',
          'dt-th-leaf',
          cell.pinned && 'is-pinned',
          index === pinnedCount - 1 && 'is-last-pinned',
          dir && 'is-sorted',
          activeCol === index && 'is-active',
          drop?.index === index && (drop.after ? 'is-drop-after' : 'is-drop-before'),
        )}
        style={{
          gridColumn: `${index + 2}`,
          gridRow: `${cell.level + 1} / span ${cell.levelSpan}`,
          left: cell.pinned ? offsets[index] : undefined,
        }}
        title={`${column.id}\nClick to sort · Shift+click to add to the sort · Drag to move`}
        draggable
        onDragStart={(event) => {
          if (resizing.current) {
            event.preventDefault();
            return;
          }
          startDrag(event, { kind: 'column', path: column.path, id: column.id });
        }}
        onDragEnd={() => {
          endDrag();
          setDrop(null);
        }}
        onDragOver={(event) => onDragOver(event, index)}
        onDragLeave={() => setDrop(null)}
        onDrop={(event) => onDrop(event, index)}
        onClick={(event) => {
          if (resizing.current) return;
          setView((v) => toggleSort(v, column.path, event.shiftKey));
        }}
        onContextMenu={(event) => {
          event.preventDefault();
          openColumnMenu(column, pointRect(event.clientX, event.clientY));
        }}
      >
        <TypeBadge field={field} />
        <span className="dt-th-label">{cell.label}</span>
        {dir && (
          <span className="dt-sort" aria-hidden="true">
            {dir === 'asc' ? <ArrowUp size={13} /> : <ArrowDown size={13} />}
            {sortIndex >= 0 && <sub>{sortIndex + 1}</sub>}
          </span>
        )}
        {grouped && <Group size={13} className="dt-th-flag" aria-label="Grouped" />}
        {split && <Split size={13} className="dt-th-flag" aria-label="Rows split" />}
        <span className="dt-th-actions">
          {filtered ? (
            <button
              type="button"
              className="dt-icon-btn is-on"
              title="Edit filter"
              aria-label={`Edit filter on ${columnLabel(column)}`}
              onClick={(event) => {
                event.stopPropagation();
                d.openFilterEditor(column.path, event.currentTarget);
              }}
            >
              <Filter size={13} />
            </button>
          ) : null}
          {expandable && width >= 90 && (
            <button
              type="button"
              className="dt-icon-btn dt-th-hover"
              title="Show sub-fields as columns"
              aria-label={`Expand ${columnLabel(column)}`}
              onClick={(event) => {
                event.stopPropagation();
                setView((v) => expandColumn(v, column.path, schema));
              }}
            >
              <Plus size={13} />
            </button>
          )}
          <button
            type="button"
            className="dt-icon-btn dt-th-menu"
            title="Column menu"
            aria-label={`Column menu for ${columnLabel(column)}`}
            aria-haspopup="menu"
            onClick={(event) => {
              event.stopPropagation();
              openColumnMenu(column, event.currentTarget.getBoundingClientRect());
            }}
          >
            <More size={14} />
          </button>
        </span>
        <span
          className="dt-resizer"
          role="separator"
          aria-orientation="vertical"
          aria-label={`Resize ${columnLabel(column)}`}
          onMouseDown={(event) => event.preventDefault()}
          onPointerDown={(event) => startResize(event, column, width)}
          onClick={(event) => event.stopPropagation()}
          onDoubleClick={(event) => {
            event.stopPropagation();
            autoFit(column);
          }}
        />
      </div>
    );
  };

  const renderGroupHeader = (cell: HeaderGroupCell) => {
    const id = cell.prefix.join('\u0000');
    return (
      <div
        key={cell.key}
        role="columnheader"
        aria-colindex={cell.start + 2}
        aria-colspan={cell.span}
        className={cx('dt-th', 'dt-th-group', cell.pinned && 'is-pinned')}
        style={{
          gridColumn: `${cell.start + 2} / span ${cell.span}`,
          gridRow: `${cell.level + 1}`,
          left: cell.pinned ? offsets[cell.start] : undefined,
        }}
        title={`${pathLabel(cell.prefix)} — drag to move the whole group`}
        draggable
        onDragStart={(event) => startDrag(event, { kind: 'group', path: cell.prefix, id })}
        onDragEnd={() => {
          endDrag();
          setDrop(null);
        }}
        onDragOver={(event) => {
          const rect = event.currentTarget.getBoundingClientRect();
          const after = event.clientX > rect.left + rect.width / 2;
          onDragOver(event, after ? cell.start + cell.span - 1 : cell.start, after);
        }}
        onDrop={(event) => onDrop(event, drop?.index ?? cell.start)}
      >
        <span className="dt-th-label">{cell.label}</span>
        <span className="dt-th-actions">
          <button
            type="button"
            className="dt-icon-btn"
            title="Collapse into a single column"
            aria-label={`Collapse ${cell.label}`}
            onClick={() => setView((v) => collapseGroup(v, cell.prefix))}
          >
            <Collapse size={13} />
          </button>
          <button
            type="button"
            className="dt-icon-btn dt-th-hover"
            title="Hide these columns"
            aria-label={`Hide ${cell.label}`}
            onClick={() => setView((v) => hideColumn(v, cell.prefix))}
          >
            <EyeOff size={13} />
          </button>
        </span>
      </div>
    );
  };

  const allSelected =
    d.rows.length > 0 &&
    selection.size >= d.rows.length &&
    d.rows.every((row) => selection.has(row.id));

  /* ---------------- rows ---------------- */

  const renderRow = (index: number, start: number) => {
    const item = items[index];
    if (!item) return null;
    const style = { height: rowHeight, width: totalWidth, transform: `translateY(${start}px)` };
    if (item.type === 'group') {
      const { group, expanded } = item;
      return (
        <div
          key={`g:${group.id}`}
          role="row"
          aria-rowindex={index + 2}
          aria-expanded={expanded}
          aria-level={group.depth + 1}
          className={cx('dt-row', 'dt-group-row', activeRow === index && 'is-active-row')}
          style={style}
          onClick={() => {
            activate(index, Math.max(activeCol, 0));
            d.toggleGroup(group);
          }}
        >
          <div
            role="rowheader"
            className="dt-group-label"
            style={{ width: groupCover.width, paddingLeft: 8 + group.depth * 18 }}
          >
            <ChevronRight size={14} className={cx('dt-caret', expanded && 'is-open')} />
            <span className="dt-group-field">{pathLabel(group.path)}</span>
            <span className="dt-group-value">
              {group.value === undefined ? (
                <span className="dt-null">(empty)</span>
              ) : (
                <CellValue value={group.value} />
              )}
            </span>
            <span className="dt-group-count">{formatCount(group.rows.length)}</span>
          </div>
          {renderCells(groupCover.cover, (column, i) => {
            const summary = groupSummary(group, column);
            return (
              <div
                key={column.id}
                role="gridcell"
                className={cellClass(i, 'dt-group-cell')}
                style={cellStyle(i)}
              >
                {summary?.kind === 'aggregate' && (
                  <span className="dt-aggregate">
                    <span className="dt-aggregate-fn">{summary.fn}</span>{' '}
                    {formatAggregate(summary.value)}
                  </span>
                )}
                {summary?.kind === 'common' && (
                  <span className="dt-common" title="Same value in the whole group">
                    <CellValue value={summary.value} display={column.display} />
                  </span>
                )}
              </div>
            );
          })}
        </div>
      );
    }

    const { row } = item;
    const previousItem = items[index - 1];
    const previous =
      view.options.dittoMarks && previousItem?.type === 'row' ? previousItem.row : null;
    const selected = selection.has(row.id);
    const unwoundSuffix = row.id.includes('.') ? row.id.slice(row.id.indexOf('.')) : '';
    return (
      <div
        key={`r:${row.id}`}
        role="row"
        aria-rowindex={index + 2}
        aria-selected={selected}
        className={cx(
          'dt-row',
          index % 2 === 1 && 'is-odd',
          selected && 'is-selected',
          d.inspected?.id === row.id && 'is-inspected',
          activeRow === index && 'is-active-row',
        )}
        style={style}
        onClick={(event: MouseEvent<HTMLDivElement>) => {
          const cell = (event.target as HTMLElement).closest<HTMLElement>('[data-col]');
          activate(index, cell ? Number(cell.dataset.col) : Math.max(activeCol, 0));
          if (d.panels.inspector) d.inspect(row);
          onRowClick?.(row.data, row);
        }}
        onDoubleClick={() => d.inspect(row)}
        onContextMenu={(event) => {
          event.preventDefault();
          const cell = (event.target as HTMLElement).closest<HTMLElement>('[data-col]');
          const col = cell ? Number(cell.dataset.col) : -1;
          if (col >= 0) activate(index, col);
          setMenu({
            kind: 'cell',
            row,
            column: columns[col] ?? null,
            anchor: pointRect(event.clientX, event.clientY),
          });
        }}
      >
        <div
          role="rowheader"
          className="dt-gutter"
          title={`Record ${row.index + 1}${unwoundSuffix ? ` · element ${unwoundSuffix.slice(1)}` : ''} — click to select, shift+click for a range`}
          onClick={(event) => {
            event.stopPropagation();
            d.toggleSelection(row.id, event.shiftKey);
          }}
        >
          <input
            type="checkbox"
            className="dt-check"
            checked={selected}
            readOnly
            tabIndex={-1}
            aria-label="Select row"
          />
          <span className="dt-rownum">
            {row.index + 1}
            {unwoundSuffix && <span className="dt-rownum-sub">{unwoundSuffix}</span>}
          </span>
        </div>
        {renderCells(0, (column, i) => {
          const value = cellValue(row, column.path);
          const ditto = previous !== null && isDitto(value, cellValue(previous, column.path));
          const custom = ditto ? undefined : renderCell?.(value, column, row);
          return (
            <div
              key={column.id}
              role="gridcell"
              data-col={i}
              aria-colindex={i + 2}
              className={cellClass(
                i,
                cx(
                  typeof value === 'number' && 'is-number',
                  activeRow === index && activeCol === i && 'is-active',
                ),
              )}
              style={cellStyle(i)}
              title={ditto ? `Same as above: ${toText(value)}` : valueTitle(value)}
            >
              {ditto ? (
                <span className="dt-ditto" aria-label={toText(value)}>
                  〃
                </span>
              ) : custom === undefined ? (
                <CellValue value={value} display={column.display} />
              ) : (
                custom
              )}
            </div>
          );
        })}
      </div>
    );
  };

  /* ---------------- keyboard ---------------- */

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.target !== event.currentTarget) return;
    if (items.length === 0) return;
    let row = activeRow < 0 ? 0 : activeRow;
    let col = activeCol < 0 ? 0 : activeCol;
    const item = items[row];
    const page = Math.max(
      1,
      Math.floor(((scrollRef.current?.clientHeight ?? 600) - headerHeight) / rowHeight) - 1,
    );
    const mod = event.metaKey || event.ctrlKey;
    switch (event.key) {
      case 'ArrowDown':
        row += 1;
        break;
      case 'ArrowUp':
        row -= 1;
        break;
      case 'ArrowRight':
        if (item?.type === 'group' && !item.expanded) d.toggleGroup(item.group);
        else col += 1;
        break;
      case 'ArrowLeft':
        if (item?.type === 'group' && item.expanded) d.toggleGroup(item.group);
        else col -= 1;
        break;
      case 'Home':
        if (mod) row = 0;
        col = 0;
        break;
      case 'End':
        if (mod) row = items.length - 1;
        col = columns.length - 1;
        break;
      case 'PageDown':
        row += page;
        break;
      case 'PageUp':
        row -= page;
        break;
      case 'Enter':
        if (item?.type === 'group') d.toggleGroup(item.group);
        else if (item) d.inspect(item.row);
        break;
      case ' ':
        if (item?.type === 'group') d.toggleGroup(item.group);
        else if (item) d.toggleSelection(item.row.id, event.shiftKey);
        break;
      case 'c':
      case 'C': {
        if (!mod || window.getSelection()?.toString()) return;
        const column = columns[col];
        if (item?.type === 'row' && column) void copyText(toText(cellValue(item.row, column.path)));
        break;
      }
      default:
        return;
    }
    event.preventDefault();
    row = Math.max(0, Math.min(row, items.length - 1));
    col = Math.max(0, Math.min(col, columns.length - 1));
    activate(row, col);
    scrollTo(row, col);
  };

  /* ---------------- render ---------------- */

  const empty = (() => {
    if (d.records.length === 0) return { title: 'No data', body: 'There are no records to show.' };
    if (columns.length === 0)
      return {
        title: 'No columns',
        body: 'Pick fields in the side panel, or drag them here.',
        action: {
          label: 'Show top-level fields',
          run: () => setView((v: ViewState) => ({ ...v, columns: createView(schema).columns })),
        },
      };
    if (items.length === 0)
      return {
        title: 'No matching rows',
        body: 'Filters or search exclude every record.',
        action: { label: 'Clear filters and search', run: () => setView(clearFilters) },
      };
    return null;
  })();

  return (
    <div
      ref={scrollRef}
      className="dt-grid"
      role="grid"
      aria-label="Data"
      aria-rowcount={items.length + 1}
      aria-colcount={columns.length + 1}
      aria-multiselectable="true"
      tabIndex={0}
      onKeyDown={onKeyDown}
      data-density={view.options.density}
      style={{ ['--dt-gutter-width' as string]: `${gutter}px` }}
    >
      <div
        className="dt-canvas"
        style={{ width: totalWidth, height: Math.max(rowVirtualizer.getTotalSize(), headerHeight) }}
      >
        <div
          className="dt-header"
          role="row"
          style={{
            width: totalWidth,
            height: headerHeight,
            gridTemplateColumns: [gutter, ...widths].map((w) => `${w}px`).join(' '),
            gridTemplateRows: `repeat(${levels}, ${HEADER_ROW_HEIGHT}px)`,
            ['--dt-sticky-left' as string]: `${gutter + pinnedWidth}px`,
          }}
          onDragOver={(event) => {
            if (isDittoDrag(event)) event.preventDefault();
          }}
          onDrop={onHeaderDrop}
        >
          <div
            className="dt-th dt-th-gutter"
            role="columnheader"
            aria-colindex={1}
            style={{ gridColumn: '1', gridRow: `1 / span ${levels}` }}
          >
            <input
              type="checkbox"
              className="dt-check"
              aria-label={allSelected ? 'Clear selection' : 'Select all rows'}
              checked={allSelected}
              ref={(input) => {
                if (input) input.indeterminate = selection.size > 0 && !allSelected;
              }}
              onChange={() => d.setSelection(allSelected ? [] : d.rows.map((row) => row.id))}
            />
          </div>
          {layout.cells.map((cell) =>
            cell.kind === 'leaf' ? renderLeaf(cell) : renderGroupHeader(cell),
          )}
        </div>
        {virtualRows.map((virtualRow) => renderRow(virtualRow.index, virtualRow.start))}
      </div>
      {empty && (
        <div className="dt-empty" style={{ top: headerHeight + 32 }}>
          <strong>{empty.title}</strong>
          <span>{empty.body}</span>
          {empty.action && (
            <button type="button" className="dt-btn" onClick={empty.action.run}>
              {empty.action.label}
            </button>
          )}
        </div>
      )}
      {menu?.kind === 'column' && (
        <ColumnMenu
          column={menu.column}
          anchor={menu.anchor}
          onClose={() => setMenu(null)}
          onAutoFit={autoFit}
        />
      )}
      {menu?.kind === 'cell' && (
        <CellMenu
          row={menu.row}
          column={menu.column}
          anchor={menu.anchor}
          onClose={() => setMenu(null)}
        />
      )}
    </div>
  );
}
