import {
  EACH,
  EACH_VALUE,
  commonPrefixLength,
  formatPath,
  isAncestor,
  parsePath,
  samePath,
  type Path,
} from './path';
import { canExpand, fieldChildren, findField, type Schema, type SchemaHint } from './schema';
import { isPlainObject } from './value';

export type DisplayMode = 'auto' | 'json' | 'chips' | 'count';

export interface ColumnSpec {
  /** Formatted path. */
  id: string;
  path: string[];
  label?: string;
  width?: number;
  pinned?: boolean;
  display?: DisplayMode;
}

export type FilterOp =
  | 'in'
  | 'notIn'
  | 'eq'
  | 'neq'
  | 'contains'
  | 'notContains'
  | 'regex'
  | 'gt'
  | 'gte'
  | 'lt'
  | 'lte'
  | 'between'
  | 'exists'
  | 'missing'
  | 'empty'
  | 'notEmpty'
  | 'rows';

export interface Filter {
  id: string;
  path: string[];
  op: FilterOp;
  value?: unknown;
  values?: unknown[];
  min?: number | string;
  max?: number | string;
  caseSensitive?: boolean;
  disabled?: boolean;
}

export type SortDirection = 'asc' | 'desc';

export interface SortSpec {
  path: string[];
  dir: SortDirection;
}

export type AggregateFn = 'count' | 'distinct' | 'sum' | 'avg' | 'min' | 'max';

export interface ViewOptions {
  /** Render values identical to the row above as 〃. */
  dittoMarks: boolean;
  /** Hide columns without any value in the current rows. */
  hideEmpty: boolean;
  /** Hide columns holding the same value in all current rows. */
  hideConstant: boolean;
  density: 'compact' | 'normal' | 'comfortable';
  /** Global search looks into visible columns only, or into whole rows. */
  searchScope: 'visible' | 'all';
}

export interface ViewState {
  version: 1;
  columns: ColumnSpec[];
  filters: Filter[];
  sort: SortSpec[];
  groupBy: string[][];
  /** Aggregation per column id, shown on group rows. */
  aggregates: Record<string, AggregateFn>;
  /** Arrays/maps exploded into one row per element, in order. */
  unwind: string[][];
  search: string;
  /** Overrides of the map detection, per field id. */
  hints: Record<string, SchemaHint>;
  options: ViewOptions;
}

export const DEFAULT_OPTIONS: ViewOptions = {
  dittoMarks: true,
  hideEmpty: false,
  hideConstant: false,
  density: 'normal',
  searchScope: 'all',
};

export function emptyView(): ViewState {
  return {
    version: 1,
    columns: [],
    filters: [],
    sort: [],
    groupBy: [],
    aggregates: {},
    unwind: [],
    search: '',
    hints: {},
    options: { ...DEFAULT_OPTIONS },
  };
}

export function column(
  path: Path,
  extra: Partial<Omit<ColumnSpec, 'id' | 'path'>> = {},
): ColumnSpec {
  return { id: formatPath(path), path: [...path], ...extra };
}

/** A default view: every top-level field (up to `maxColumns`), non-empty ones first. */
export function createView(schema: Schema, options: { maxColumns?: number } = {}): ViewState {
  const maxColumns = options.maxColumns ?? 40;
  const fields = schema.root.children;
  const chosen =
    fields.length <= maxColumns
      ? fields
      : fields.filter((field) => field.rowsNonEmpty > 0).slice(0, maxColumns);
  return { ...emptyView(), columns: chosen.map((field) => column(field.path)) };
}

const FILTER_OPS = new Set<FilterOp>([
  'in',
  'notIn',
  'eq',
  'neq',
  'contains',
  'notContains',
  'regex',
  'gt',
  'gte',
  'lt',
  'lte',
  'between',
  'exists',
  'missing',
  'empty',
  'notEmpty',
  'rows',
]);
const AGGREGATES = new Set<AggregateFn>(['count', 'distinct', 'sum', 'avg', 'min', 'max']);
const DISPLAY = new Set<DisplayMode>(['auto', 'json', 'chips', 'count']);

function toPath(value: unknown): string[] | null {
  if (typeof value === 'string') {
    try {
      return parsePath(value);
    } catch {
      return null;
    }
  }
  if (Array.isArray(value) && value.every((segment) => typeof segment === 'string'))
    return [...value];
  return null;
}

/** Validates and completes an untrusted view (from storage, URL, user input). */
export function normalizeView(input: unknown): ViewState {
  const view = emptyView();
  if (!isPlainObject(input)) return view;
  const seen = new Set<string>();
  if (Array.isArray(input.columns)) {
    for (const raw of input.columns) {
      const path = toPath(isPlainObject(raw) ? raw.path : raw);
      if (!path || path.length === 0) continue;
      const spec = column(path);
      if (seen.has(spec.id)) continue;
      seen.add(spec.id);
      if (isPlainObject(raw)) {
        if (typeof raw.label === 'string' && raw.label) spec.label = raw.label;
        if (typeof raw.width === 'number' && raw.width > 0) spec.width = Math.round(raw.width);
        if (raw.pinned === true) spec.pinned = true;
        if (DISPLAY.has(raw.display as DisplayMode) && raw.display !== 'auto') {
          spec.display = raw.display as DisplayMode;
        }
      }
      view.columns.push(spec);
    }
  }
  if (Array.isArray(input.filters)) {
    input.filters.forEach((raw, index) => {
      if (!isPlainObject(raw)) return;
      const path = toPath(raw.path) ?? [];
      if (!FILTER_OPS.has(raw.op as FilterOp)) return;
      const filter: Filter = {
        id: typeof raw.id === 'string' ? raw.id : `f${index + 1}`,
        path,
        op: raw.op as FilterOp,
      };
      if ('value' in raw) filter.value = raw.value;
      if (Array.isArray(raw.values)) filter.values = raw.values;
      if (typeof raw.min === 'number' || typeof raw.min === 'string') filter.min = raw.min;
      if (typeof raw.max === 'number' || typeof raw.max === 'string') filter.max = raw.max;
      if (raw.caseSensitive === true) filter.caseSensitive = true;
      if (raw.disabled === true) filter.disabled = true;
      view.filters.push(filter);
    });
  }
  if (Array.isArray(input.sort)) {
    for (const raw of input.sort) {
      if (!isPlainObject(raw)) continue;
      const path = toPath(raw.path);
      if (path && path.length) view.sort.push({ path, dir: raw.dir === 'desc' ? 'desc' : 'asc' });
    }
  }
  for (const key of ['groupBy', 'unwind'] as const) {
    const raw = input[key];
    if (Array.isArray(raw)) {
      for (const entry of raw) {
        const path = toPath(entry);
        if (path && path.length) view[key].push(path);
      }
    }
  }
  if (isPlainObject(input.aggregates)) {
    for (const [id, fn] of Object.entries(input.aggregates)) {
      if (AGGREGATES.has(fn as AggregateFn)) view.aggregates[id] = fn as AggregateFn;
    }
  }
  if (typeof input.search === 'string') view.search = input.search;
  if (isPlainObject(input.hints)) {
    for (const [id, hint] of Object.entries(input.hints)) {
      if (hint === 'map' || hint === 'object') view.hints[id] = hint;
    }
  }
  if (isPlainObject(input.options)) {
    const options = input.options;
    for (const key of ['dittoMarks', 'hideEmpty', 'hideConstant'] as const) {
      if (typeof options[key] === 'boolean') view.options[key] = options[key];
    }
    if (['compact', 'normal', 'comfortable'].includes(options.density as string)) {
      view.options.density = options.density as ViewOptions['density'];
    }
    if (options.searchScope === 'visible' || options.searchScope === 'all') {
      view.options.searchScope = options.searchScope;
    }
  }
  return view;
}

/* ------------------------------------------------------------------ */
/* Columns                                                             */
/* ------------------------------------------------------------------ */

export function hasColumn(view: ViewState, path: Path): boolean {
  const id = formatPath(path);
  return view.columns.some((spec) => spec.id === id);
}

/** `'all'` when the path is a column, `'some'` when descendants are, `'none'` otherwise. */
export function columnState(view: ViewState, path: Path): 'all' | 'some' | 'none' {
  const id = formatPath(path);
  let some = false;
  for (const spec of view.columns) {
    if (spec.id === id) return 'all';
    if (isAncestor(path, spec.path)) some = true;
  }
  return some ? 'some' : 'none';
}

/** Shows a column. Without explicit index it lands next to its closest relative. */
export function showColumn(view: ViewState, path: Path, index?: number): ViewState {
  if (hasColumn(view, path)) return view;
  const spec = column(path);
  const columns = [...view.columns];
  let at = index ?? -1;
  if (at < 0) {
    let best = 0;
    columns.forEach((existing, i) => {
      const shared = commonPrefixLength(existing.path, path);
      if (shared > 0 && shared >= best) {
        best = shared;
        at = i + 1;
      }
    });
    if (at < 0) at = columns.length;
  }
  columns.splice(Math.min(Math.max(at, 0), columns.length), 0, spec);
  return { ...view, columns };
}

/** Hides a column, or every column below a group path. */
export function hideColumn(view: ViewState, path: Path): ViewState {
  const columns = view.columns.filter(
    (spec) => !samePath(spec.path, path) && !isAncestor(path, spec.path),
  );
  return columns.length === view.columns.length ? view : { ...view, columns };
}

export function toggleColumn(view: ViewState, path: Path): ViewState {
  return columnState(view, path) === 'none' ? showColumn(view, path) : hideColumn(view, path);
}

export function showOnly(view: ViewState, paths: readonly Path[]): ViewState {
  const previous = new Map(view.columns.map((spec) => [spec.id, spec]));
  const seen = new Set<string>();
  const columns: ColumnSpec[] = [];
  for (const path of paths) {
    const spec = previous.get(formatPath(path)) ?? column(path);
    if (seen.has(spec.id)) continue;
    seen.add(spec.id);
    columns.push(spec);
  }
  return { ...view, columns };
}

export function canExpandColumn(schema: Schema, path: Path): boolean {
  return canExpand(findField(schema, path));
}

/** Replaces an object/array/map column by its children columns. */
export function expandColumn(view: ViewState, path: Path, schema: Schema): ViewState {
  const index = view.columns.findIndex((spec) => samePath(spec.path, path));
  const node = findField(schema, path);
  if (index < 0 || !node) return view;
  const existing = new Set(view.columns.map((spec) => spec.id));
  const children = fieldChildren(node)
    .map((child) => column(child.path))
    .filter((spec) => !existing.has(spec.id));
  if (children.length === 0) return view;
  const columns = [...view.columns];
  columns.splice(index, 1, ...children);
  return { ...view, columns };
}

/** Merges every column under `prefix` back into a single column. */
export function collapseGroup(view: ViewState, prefix: Path): ViewState {
  const target = [...prefix];
  while (target.length > 1 && (target.at(-1) === EACH || target.at(-1) === EACH_VALUE))
    target.pop();
  const indexes: number[] = [];
  view.columns.forEach((spec, i) => {
    if (isAncestor(target, spec.path)) indexes.push(i);
  });
  if (indexes.length === 0) return view;
  const first = indexes[0] as number;
  const removed = new Set(indexes);
  const pinned = view.columns[first]?.pinned;
  const columns = view.columns.filter((spec, i) => !removed.has(i) && !samePath(spec.path, target));
  const insertAt = view.columns
    .slice(0, first)
    .filter((spec) => !samePath(spec.path, target)).length;
  columns.splice(insertAt, 0, column(target, pinned ? { pinned } : {}));
  return { ...view, columns };
}

export function moveColumn(view: ViewState, id: string, toIndex: number): ViewState {
  const from = view.columns.findIndex((spec) => spec.id === id);
  if (from < 0) return view;
  const columns = [...view.columns];
  const [spec] = columns.splice(from, 1);
  columns.splice(Math.max(0, Math.min(toIndex, columns.length)), 0, spec as ColumnSpec);
  return { ...view, columns };
}

/** Moves every column under a group prefix as one block. */
export function moveGroup(view: ViewState, prefix: Path, toIndex: number): ViewState {
  const block = view.columns.filter((spec) => isAncestor(prefix, spec.path));
  if (block.length === 0) return view;
  const before = view.columns
    .slice(0, toIndex)
    .filter((spec) => !isAncestor(prefix, spec.path)).length;
  const rest = view.columns.filter((spec) => !isAncestor(prefix, spec.path));
  rest.splice(before, 0, ...block);
  return { ...view, columns: rest };
}

export function updateColumn(
  view: ViewState,
  id: string,
  patch: Partial<Omit<ColumnSpec, 'id' | 'path'>>,
): ViewState {
  return {
    ...view,
    columns: view.columns.map((spec) => {
      if (spec.id !== id) return spec;
      const next: ColumnSpec = { ...spec, ...patch };
      for (const key of Object.keys(patch) as Array<keyof typeof patch>) {
        if (patch[key] === undefined || patch[key] === '' || patch[key] === false) delete next[key];
      }
      if (next.display === 'auto') delete next.display;
      return next;
    }),
  };
}

export const resizeColumn = (view: ViewState, id: string, width: number) =>
  updateColumn(view, id, { width: Math.max(40, Math.round(width)) });
export const pinColumn = (view: ViewState, id: string, pinned: boolean) =>
  updateColumn(view, id, { pinned });
export const renameColumn = (view: ViewState, id: string, label: string) =>
  updateColumn(view, id, { label: label.trim() });
export const setColumnDisplay = (view: ViewState, id: string, display: DisplayMode) =>
  updateColumn(view, id, { display });

/** Columns in display order: pinned first. */
export function orderedColumns(view: ViewState): ColumnSpec[] {
  return [
    ...view.columns.filter((spec) => spec.pinned),
    ...view.columns.filter((spec) => !spec.pinned),
  ];
}

/* ------------------------------------------------------------------ */
/* Sort, filters, grouping, unwind                                     */
/* ------------------------------------------------------------------ */

export function setSort(view: ViewState, sort: SortSpec[]): ViewState {
  return { ...view, sort };
}

/** Cycles asc → desc → none. With `multi` the column is added to the existing sort. */
export function toggleSort(view: ViewState, path: Path, multi = false): ViewState {
  const current = view.sort.find((spec) => samePath(spec.path, path));
  const others = multi ? view.sort.filter((spec) => !samePath(spec.path, path)) : [];
  if (!current) return { ...view, sort: [...others, { path: [...path], dir: 'asc' }] };
  if (current.dir === 'asc') {
    const sort = multi
      ? view.sort.map((spec) => (spec === current ? { ...spec, dir: 'desc' as const } : spec))
      : [{ path: [...path], dir: 'desc' as const }];
    return { ...view, sort };
  }
  return { ...view, sort: others };
}

export function sortDirection(view: ViewState, path: Path): SortDirection | undefined {
  return view.sort.find((spec) => samePath(spec.path, path))?.dir;
}

function nextFilterId(view: ViewState): string {
  let max = 0;
  for (const filter of view.filters) {
    const n = Number(/^f(\d+)$/.exec(filter.id)?.[1] ?? 0);
    if (n > max) max = n;
  }
  return `f${max + 1}`;
}

export function addFilter(
  view: ViewState,
  filter: Omit<Filter, 'id'> & { id?: string },
): ViewState {
  const id = filter.id ?? nextFilterId(view);
  return { ...view, filters: [...view.filters, { ...filter, path: [...filter.path], id }] };
}

export function updateFilter(
  view: ViewState,
  id: string,
  patch: Partial<Omit<Filter, 'id'>>,
): ViewState {
  return {
    ...view,
    filters: view.filters.map((filter) => (filter.id === id ? { ...filter, ...patch } : filter)),
  };
}

export function removeFilter(view: ViewState, id: string): ViewState {
  return { ...view, filters: view.filters.filter((filter) => filter.id !== id) };
}

export function clearFilters(view: ViewState): ViewState {
  return { ...view, filters: [], search: '' };
}

/** Sets (or removes, with an empty list) the value-list filter of a path. */
export function setValuesFilter(
  view: ViewState,
  path: Path,
  values: unknown[],
  op: 'in' | 'notIn' = 'in',
): ViewState {
  const existing = view.filters.find(
    (filter) => (filter.op === 'in' || filter.op === 'notIn') && samePath(filter.path, path),
  );
  if (values.length === 0) return existing ? removeFilter(view, existing.id) : view;
  if (existing) return updateFilter(view, existing.id, { values, op });
  return addFilter(view, { path: [...path], op, values });
}

export function setGroupBy(view: ViewState, groupBy: string[][]): ViewState {
  return { ...view, groupBy };
}

export function toggleGroupBy(view: ViewState, path: Path): ViewState {
  const exists = view.groupBy.some((entry) => samePath(entry, path));
  return {
    ...view,
    groupBy: exists
      ? view.groupBy.filter((entry) => !samePath(entry, path))
      : [...view.groupBy, [...path]],
  };
}

export function setAggregate(view: ViewState, columnId: string, fn: AggregateFn | null): ViewState {
  const aggregates = { ...view.aggregates };
  if (fn) aggregates[columnId] = fn;
  else delete aggregates[columnId];
  return { ...view, aggregates };
}

export function toggleUnwind(view: ViewState, path: Path): ViewState {
  const exists = view.unwind.some((entry) => samePath(entry, path));
  if (exists) {
    // also drop unwinds nested below this one: they depend on it
    return {
      ...view,
      unwind: view.unwind.filter((entry) => !samePath(entry, path) && !isAncestor(path, entry)),
    };
  }
  return { ...view, unwind: [...view.unwind, [...path]] };
}

export function isUnwound(view: ViewState, path: Path): boolean {
  return view.unwind.some((entry) => samePath(entry, path));
}

export function setSearch(view: ViewState, search: string): ViewState {
  return search === view.search ? view : { ...view, search };
}

export function setOption<K extends keyof ViewOptions>(
  view: ViewState,
  key: K,
  value: ViewOptions[K],
): ViewState {
  return { ...view, options: { ...view.options, [key]: value } };
}

export function setHint(view: ViewState, fieldId: string, hint: SchemaHint | null): ViewState {
  const hints = { ...view.hints };
  if (hint) hints[fieldId] = hint;
  else delete hints[fieldId];
  return { ...view, hints };
}
