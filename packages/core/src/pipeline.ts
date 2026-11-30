import {
  EACH,
  EACH_VALUE,
  compilePath,
  formatPath,
  samePath,
  type Binding,
  type Bindings,
  type Path,
} from './path';
import {
  compareValues,
  isEmpty,
  isPlainObject,
  isPrimitive,
  toText,
  valueKey,
  type JsonRow,
} from './value';
import type { AggregateFn, ColumnSpec, Filter, SortSpec, ViewState } from './view';
import { orderedColumns } from './view';

/** A row as displayed: the source record plus the array elements it was unwound on. */
export interface ViewRow {
  /** Stable id: source index, plus element indexes when unwound (`"3.1"`). */
  id: string;
  /** Index of the source record. */
  index: number;
  data: JsonRow;
  bindings?: Bindings;
}

export function toViewRows(rows: readonly JsonRow[]): ViewRow[] {
  return rows.map((data, index) => ({ id: String(index), index, data }));
}

/** Reads a cell. Returns an array when the path crosses an unbound `[]`/`{}`. */
export function cellValue(row: ViewRow, path: Path): unknown {
  const { values, multi } = compilePath(path)(row.data, row.bindings);
  return multi ? values : values[0];
}

function cellValues(row: ViewRow, path: Path): { values: unknown[]; multi: boolean } {
  return compilePath(path)(row.data, row.bindings);
}

/* ------------------------------------------------------------------ */
/* Unwind                                                              */
/* ------------------------------------------------------------------ */

/** Adds the array/map ancestors a nested unwind depends on (`a[].b` needs `a`). */
export function resolveUnwind(unwind: readonly Path[]): string[][] {
  const out: string[][] = [];
  const add = (path: Path) => {
    if (!out.some((entry) => samePath(entry, path))) out.push([...path]);
  };
  for (const path of unwind) {
    path.forEach((segment, i) => {
      if ((segment === EACH || segment === EACH_VALUE) && i > 0) add(path.slice(0, i));
    });
    add(path);
  }
  return out;
}

/** One row per element of the array (or entry of the map) at each path. Empty arrays keep one row. */
export function unwindRows(rows: readonly ViewRow[], unwind: readonly Path[]): ViewRow[] {
  let current = rows as ViewRow[];
  for (const path of resolveUnwind(unwind)) {
    const id = formatPath(path);
    const next: ViewRow[] = [];
    for (const row of current) {
      const { values, multi } = cellValues(row, path);
      const value = multi ? values : values[0];
      const entries: Array<[Binding, string]> = [];
      if (Array.isArray(value)) {
        value.forEach((element, index) => entries.push([{ value: element, index }, String(index)]));
      } else if (isPlainObject(value)) {
        Object.entries(value).forEach(([key, element], index) =>
          entries.push([{ value: element, index, key }, String(index)]),
        );
      }
      if (entries.length === 0) {
        next.push({
          ...row,
          id: `${row.id}.-`,
          bindings: { ...row.bindings, [id]: { value: undefined, index: -1 } },
        });
        continue;
      }
      for (const [binding, suffix] of entries) {
        next.push({
          ...row,
          id: `${row.id}.${suffix}`,
          bindings: { ...row.bindings, [id]: binding },
        });
      }
    }
    current = next;
  }
  return current;
}

/* ------------------------------------------------------------------ */
/* Filter & search                                                     */
/* ------------------------------------------------------------------ */

/** Candidate values for matching: each value, plus the elements of primitive arrays. */
function candidates(values: readonly unknown[]): unknown[] {
  const out: unknown[] = [];
  for (const value of values) {
    out.push(value);
    if (Array.isArray(value))
      for (const element of value) if (isPrimitive(element)) out.push(element);
  }
  return out;
}

function compare(value: unknown, target: unknown): number {
  if (typeof value === 'number') {
    const n = typeof target === 'number' ? target : Number(target);
    return Number.isNaN(n) ? NaN : value - n;
  }
  if (typeof value === 'string' && (typeof target === 'string' || typeof target === 'number')) {
    if (typeof target === 'number' || /^-?\d+(\.\d+)?$/.test(target)) {
      const n = Number(value);
      if (value.trim() !== '' && !Number.isNaN(n)) return n - Number(target);
    }
    return compareValues(value, String(target));
  }
  return NaN;
}

type Predicate = (row: ViewRow) => boolean;

function compileFilter(filter: Filter): Predicate | null {
  if (filter.disabled) return null;
  const path = filter.path;
  const read = (row: ViewRow) => cellValues(row, path);
  const values = () => filter.values ?? (filter.value !== undefined ? [filter.value] : []);
  const textOf = (value: unknown) =>
    filter.caseSensitive ? toText(value) : toText(value).toLowerCase();
  const needle = filter.caseSensitive ? toText(filter.value) : toText(filter.value).toLowerCase();
  const anyCandidate = (row: ViewRow, test: (value: unknown) => boolean) => {
    const { values: found, multi } = read(row);
    const list = multi ? found : found.length ? found : [undefined];
    return candidates(list).some(test);
  };
  switch (filter.op) {
    case 'rows': {
      const ids = new Set(values().map(String));
      return (row) => ids.has(row.id);
    }
    case 'in':
    case 'notIn': {
      // empty values (missing, null, "", [], {}) all match the "(empty)" facet
      const normalize = (value: unknown) => valueKey(isEmpty(value) ? undefined : value);
      const keys = new Set(values().map(normalize));
      const test: Predicate = (row) => anyCandidate(row, (value) => keys.has(normalize(value)));
      return filter.op === 'in' ? test : (row) => !test(row);
    }
    case 'eq':
    case 'neq': {
      const key = valueKey(filter.value);
      const test: Predicate = (row) => anyCandidate(row, (value) => valueKey(value) === key);
      return filter.op === 'eq' ? test : (row) => !test(row);
    }
    case 'contains':
    case 'notContains': {
      if (needle === '') return null;
      const test: Predicate = (row) =>
        anyCandidate(row, (value) => value !== undefined && textOf(value).includes(needle));
      return filter.op === 'contains' ? test : (row) => !test(row);
    }
    case 'regex': {
      let regex: RegExp;
      try {
        regex = new RegExp(toText(filter.value), filter.caseSensitive ? '' : 'i');
      } catch {
        return null;
      }
      return (row) =>
        anyCandidate(row, (value) => value !== undefined && regex.test(toText(value)));
    }
    case 'gt':
    case 'gte':
    case 'lt':
    case 'lte': {
      if (filter.value === undefined || filter.value === '') return null;
      const op = filter.op;
      const ok = (c: number) =>
        op === 'gt' ? c > 0 : op === 'gte' ? c >= 0 : op === 'lt' ? c < 0 : c <= 0;
      return (row) => anyCandidate(row, (value) => ok(compare(value, filter.value)));
    }
    case 'between': {
      const hasMin = filter.min !== undefined && filter.min !== '';
      const hasMax = filter.max !== undefined && filter.max !== '';
      if (!hasMin && !hasMax) return null;
      return (row) =>
        anyCandidate(
          row,
          (value) =>
            (!hasMin || compare(value, filter.min) >= 0) &&
            (!hasMax || compare(value, filter.max) <= 0),
        );
    }
    case 'exists':
    case 'missing': {
      const test: Predicate = (row) => read(row).values.some((value) => value !== undefined);
      return filter.op === 'exists' ? test : (row) => !test(row);
    }
    case 'empty':
    case 'notEmpty': {
      const test: Predicate = (row) => read(row).values.every(isEmpty);
      return filter.op === 'empty' ? test : (row) => !test(row);
    }
    default:
      return null;
  }
}

const allTextCache = new WeakMap<object, string>();

function collectText(value: unknown, out: string[]) {
  if (value === undefined || value === null) return;
  if (typeof value !== 'object') {
    out.push(String(value));
    return;
  }
  for (const child of Array.isArray(value) ? value : Object.values(value)) collectText(child, out);
}

/** Lower-cased text of every primitive of a record (cached). */
export function rowText(data: JsonRow): string {
  let text = allTextCache.get(data);
  if (text === undefined) {
    const parts: string[] = [];
    collectText(data, parts);
    text = parts.join('\u0000').toLowerCase();
    allTextCache.set(data, text);
  }
  return text;
}

export function searchTokens(search: string): string[] {
  return search.trim().toLowerCase().split(/\s+/).filter(Boolean);
}

function compileSearch(view: ViewState): Predicate | null {
  const tokens = searchTokens(view.search);
  if (tokens.length === 0) return null;
  if (view.options.searchScope === 'visible') {
    const paths = view.columns.map((spec) => spec.path);
    return (row) => {
      const text = paths
        .map((path) => {
          const parts: string[] = [];
          collectText(cellValue(row, path), parts);
          return parts.join('\u0000');
        })
        .join('\u0000')
        .toLowerCase();
      return tokens.every((token) => text.includes(token));
    };
  }
  return (row) => {
    const text = rowText(row.data);
    return tokens.every((token) => text.includes(token));
  };
}

export interface FilterOptions {
  /** Ignore the filters on this path (to compute facet counts "as if" it was not filtered). */
  exceptPath?: Path;
  /** Ignore the global search. */
  ignoreSearch?: boolean;
}

export function filterRows(
  rows: readonly ViewRow[],
  view: ViewState,
  options: FilterOptions = {},
): ViewRow[] {
  const predicates: Predicate[] = [];
  for (const filter of view.filters) {
    if (options.exceptPath && samePath(filter.path, options.exceptPath)) continue;
    const predicate = compileFilter(filter);
    if (predicate) predicates.push(predicate);
  }
  const search = options.ignoreSearch ? null : compileSearch(view);
  if (search) predicates.push(search);
  if (predicates.length === 0) return rows as ViewRow[];
  return rows.filter((row) => predicates.every((predicate) => predicate(row)));
}

/* ------------------------------------------------------------------ */
/* Sort                                                                */
/* ------------------------------------------------------------------ */

function sortKey(row: ViewRow, path: Path): unknown {
  const { values, multi } = cellValues(row, path);
  if (!multi) return values[0];
  return values.find((value) => !isEmpty(value));
}

/** Stable multi-column sort. Empty values always go last. */
export function sortRows(rows: readonly ViewRow[], sort: readonly SortSpec[]): ViewRow[] {
  if (sort.length === 0) return rows as ViewRow[];
  const decorated = rows.map((row, position) => ({
    row,
    position,
    keys: sort.map((spec) => sortKey(row, spec.path)),
  }));
  decorated.sort((a, b) => {
    for (let i = 0; i < sort.length; i += 1) {
      const x = a.keys[i];
      const y = b.keys[i];
      const ex = isEmpty(x);
      const ey = isEmpty(y);
      if (ex || ey) {
        if (ex && ey) continue;
        return ex ? 1 : -1;
      }
      const c = compareValues(x, y);
      if (c !== 0) return sort[i]?.dir === 'desc' ? -c : c;
    }
    return a.position - b.position;
  });
  return decorated.map((entry) => entry.row);
}

/* ------------------------------------------------------------------ */
/* Group & aggregate                                                   */
/* ------------------------------------------------------------------ */

export interface GroupNode {
  /** Unique id: parent id + value key. */
  id: string;
  path: string[];
  value: unknown;
  depth: number;
  /** All rows of the group (including sub-groups). */
  rows: ViewRow[];
  children?: GroupNode[];
}

export function groupRows(
  rows: readonly ViewRow[],
  groupBy: readonly Path[],
  sort: readonly SortSpec[] = [],
  depth = 0,
  parentId = '',
): GroupNode[] {
  const path = groupBy[depth];
  if (!path) return [];
  const buckets = new Map<string, GroupNode>();
  for (const row of rows) {
    const value = cellValue(row, path);
    const key = valueKey(isEmpty(value) ? undefined : value);
    let node = buckets.get(key);
    if (!node) {
      node = {
        id: `${parentId}/${key}`,
        path: [...path],
        value: isEmpty(value) ? undefined : value,
        depth,
        rows: [],
      };
      buckets.set(key, node);
    }
    node.rows.push(row);
  }
  const dir = sort.find((spec) => samePath(spec.path, path))?.dir ?? 'asc';
  const groups = [...buckets.values()].sort((a, b) => {
    const ea = a.value === undefined;
    const eb = b.value === undefined;
    if (ea || eb) return ea === eb ? 0 : ea ? 1 : -1;
    const c = compareValues(a.value, b.value);
    return dir === 'desc' ? -c : c;
  });
  if (depth + 1 < groupBy.length) {
    for (const group of groups)
      group.children = groupRows(group.rows, groupBy, sort, depth + 1, group.id);
  }
  return groups;
}

export function aggregate(rows: readonly ViewRow[], path: Path, fn: AggregateFn): unknown {
  const values: unknown[] = [];
  for (const row of rows) {
    const { values: found } = cellValues(row, path);
    for (const value of candidates(found)) {
      if (!isEmpty(value) && !Array.isArray(value)) values.push(value);
    }
  }
  switch (fn) {
    case 'count':
      return values.length;
    case 'distinct':
      return new Set(values.map(valueKey)).size;
    case 'sum':
    case 'avg': {
      const numbers = values.filter((value): value is number => typeof value === 'number');
      if (numbers.length === 0) return undefined;
      const sum = numbers.reduce((a, b) => a + b, 0);
      return fn === 'sum' ? sum : sum / numbers.length;
    }
    case 'min':
    case 'max': {
      if (values.length === 0) return undefined;
      return values.reduce((a, b) => {
        const c = compareValues(a, b);
        return fn === 'min' ? (c <= 0 ? a : b) : c >= 0 ? a : b;
      });
    }
    default:
      return undefined;
  }
}

export type DisplayItem =
  | { type: 'group'; group: GroupNode; expanded: boolean }
  | { type: 'row'; row: ViewRow; depth: number };

/** Flattens a group tree into the list of lines to display. */
export function flattenGroups(
  groups: readonly GroupNode[],
  isExpanded: (group: GroupNode) => boolean,
): DisplayItem[] {
  const out: DisplayItem[] = [];
  const walk = (nodes: readonly GroupNode[]) => {
    for (const group of nodes) {
      const expanded = isExpanded(group);
      out.push({ type: 'group', group, expanded });
      if (!expanded) continue;
      if (group.children) walk(group.children);
      else for (const row of group.rows) out.push({ type: 'row', row, depth: group.depth + 1 });
    }
  };
  walk(groups);
  return out;
}

/* ------------------------------------------------------------------ */
/* Column statistics on the current rows                               */
/* ------------------------------------------------------------------ */

export interface ColumnStats {
  /** No row holds a value. */
  empty: boolean;
  /** At least 2 rows and every row holds the same value. */
  constant: boolean;
}

export function columnStats(rows: readonly ViewRow[], path: Path): ColumnStats {
  let empty = true;
  let constant = rows.length >= 2;
  let first: string | undefined;
  for (const row of rows) {
    const value = cellValue(row, path);
    if (empty && !isEmpty(value)) empty = false;
    if (constant) {
      const key = valueKey(isEmpty(value) ? undefined : value);
      if (first === undefined) first = key;
      else if (key !== first) constant = false;
    }
    if (!empty && !constant) break;
  }
  return { empty, constant };
}

export interface FacetValue {
  value: unknown;
  key: string;
  count: number;
}

/** Distinct values of a column (array elements are counted individually), most frequent first. */
export function facetValues(rows: readonly ViewRow[], path: Path, limit = 500): FacetValue[] {
  const counts = new Map<string, FacetValue>();
  for (const row of rows) {
    const { values, multi } = cellValues(row, path);
    const list = multi ? values : values.length ? values : [undefined];
    const seen = new Set<string>();
    for (const value of list) {
      const items =
        Array.isArray(value) && value.length > 0 && value.every(isPrimitive) ? value : [value];
      for (const item of items) {
        const normalized = isEmpty(item) ? undefined : item;
        const key = valueKey(normalized);
        if (seen.has(key)) continue;
        seen.add(key);
        const entry = counts.get(key);
        if (entry) entry.count += 1;
        else counts.set(key, { value: normalized, key, count: 1 });
      }
    }
  }
  return [...counts.values()]
    .sort((a, b) => b.count - a.count || compareValues(a.value, b.value))
    .slice(0, limit);
}

/** Numeric range of a column, if it holds numbers. */
export function numericRange(
  rows: readonly ViewRow[],
  path: Path,
): { min: number; max: number } | undefined {
  let min = Infinity;
  let max = -Infinity;
  for (const row of rows) {
    for (const value of candidates(cellValues(row, path).values)) {
      if (typeof value === 'number' && Number.isFinite(value)) {
        if (value < min) min = value;
        if (value > max) max = value;
      }
    }
  }
  return min <= max ? { min, max } : undefined;
}

/* ------------------------------------------------------------------ */
/* Whole pipeline                                                      */
/* ------------------------------------------------------------------ */

export interface PipelineResult {
  /** Rows after unwind (before filtering). */
  unwound: ViewRow[];
  /** Rows after filter, search and sort. */
  rows: ViewRow[];
  groups: GroupNode[];
  /** Displayed columns, pinned first, without the auto-hidden ones. */
  columns: ColumnSpec[];
  /** Column ids hidden by `hideEmpty` / `hideConstant`. */
  autoHidden: string[];
}

/** Columns left once `hideEmpty` / `hideConstant` are applied on the current rows. */
export function visibleColumns(
  view: ViewState,
  rows: readonly ViewRow[],
): { columns: ColumnSpec[]; autoHidden: string[] } {
  const ordered = orderedColumns(view);
  const { hideEmpty, hideConstant } = view.options;
  if (!hideEmpty && !hideConstant) return { columns: ordered, autoHidden: [] };
  const keep = new Set(view.groupBy.map(formatPath));
  const autoHidden: string[] = [];
  const columns = ordered.filter((spec) => {
    if (keep.has(spec.id) || spec.pinned) return true;
    const stats = columnStats(rows, spec.path);
    const hide = (hideEmpty && stats.empty) || (hideConstant && stats.constant);
    if (hide) autoHidden.push(spec.id);
    return !hide;
  });
  return { columns, autoHidden };
}

/** Runs unwind → filter/search → sort → group → auto-hide on raw records. */
export function runPipeline(records: readonly JsonRow[], view: ViewState): PipelineResult {
  const unwound = unwindRows(toViewRows(records), view.unwind);
  const rows = sortRows(filterRows(unwound, view), view.sort);
  const groups = groupRows(rows, view.groupBy, view.sort);
  const { columns, autoHidden } = visibleColumns(view, rows);
  return { unwound, rows, groups, columns, autoHidden };
}
