import { EACH, EACH_VALUE, KEYS, formatPath, type Path } from './path';
import {
  detectFormat,
  hashString,
  isEmpty,
  mixHash,
  typeOf,
  valueKey,
  type StringFormat,
  type ValueType,
} from './value';

export type FieldKind = 'primitive' | 'object' | 'array' | 'map' | 'mixed';
export type SchemaHint = 'map' | 'object';

export interface ValueCount {
  value: unknown;
  count: number;
}

export interface FieldNode {
  /** Formatted path, unique in the schema. */
  id: string;
  path: string[];
  /** Last path segment (`[]` for array items, `{}` for map values). */
  key: string;
  kind: FieldKind;
  /** Occurrences per JSON type. */
  types: Partial<Record<ValueType, number>>;
  /** Most frequent non-null type. */
  primaryType: ValueType;
  /** Number of values seen (can exceed the row count below arrays). */
  count: number;
  /** Rows in which the field exists. */
  rowsPresent: number;
  /** Rows in which the field holds a non-empty value. */
  rowsNonEmpty: number;
  /** Approximate number of distinct values. */
  distinct: number;
  distinctCapped: boolean;
  /** Same value in every row. */
  constant: boolean;
  /** Most frequent primitive values. */
  top: ValueCount[];
  min?: number;
  max?: number;
  minLength?: number;
  maxLength?: number;
  avgLength?: number;
  format?: StringFormat;
  /** Object properties, in first-seen order. */
  children: FieldNode[];
  /** Array element (`[]`) or map value (`{}`). */
  item?: FieldNode;
  /** For maps: the most frequent keys. */
  mapKeys?: Array<{ key: string; count: number }>;
  /** For maps: number of distinct keys. */
  keyCount?: number;
}

export interface Schema {
  root: FieldNode;
  rowCount: number;
  scannedRows: number;
}

export interface InferOptions {
  /** Force some object paths to be treated as maps (dynamic keys) or as plain objects. */
  hints?: Readonly<Record<string, SchemaHint>>;
  /** Only scan the first N rows. */
  maxRows?: number;
  distinctCap?: number;
  topCap?: number;
  topSize?: number;
  /** Objects with more keys than this are always treated as maps. */
  maxKeys?: number;
}

interface Acc {
  types: Record<ValueType, number>;
  count: number;
  rowsPresent: number;
  rowsNonEmpty: number;
  lastPresent: number;
  lastNonEmpty: number;
  distinct: Set<number> | null;
  top: Map<string, ValueCount>;
  min: number;
  max: number;
  minLen: number;
  maxLen: number;
  totalLen: number;
  lenCount: number;
  formats: Map<string, number>;
  formatSamples: number;
  children: Map<string, Acc> | null;
  overflow: Acc | null;
  item: Acc | null;
  objects: number;
  keyOccurrences: number;
}

interface Ctx {
  distinctCap: number;
  topCap: number;
  topSize: number;
  maxKeys: number;
  rows: number;
  hints: Readonly<Record<string, SchemaHint>>;
}

const FORMAT_SAMPLES = 200;

function createAcc(): Acc {
  return {
    types: { string: 0, number: 0, boolean: 0, null: 0, object: 0, array: 0, undefined: 0 },
    count: 0,
    rowsPresent: 0,
    rowsNonEmpty: 0,
    lastPresent: -1,
    lastNonEmpty: -1,
    distinct: new Set(),
    top: new Map(),
    min: Infinity,
    max: -Infinity,
    minLen: Infinity,
    maxLen: -Infinity,
    totalLen: 0,
    lenCount: 0,
    formats: new Map(),
    formatSamples: 0,
    children: null,
    overflow: null,
    item: null,
    objects: 0,
    keyOccurrences: 0,
  };
}

function trackLength(acc: Acc, length: number) {
  if (length < acc.minLen) acc.minLen = length;
  if (length > acc.maxLen) acc.maxLen = length;
  acc.totalLen += length;
  acc.lenCount += 1;
}

function hashText(text: string): number {
  if (text.length <= 4096) return hashString(text, 0x5157);
  return mixHash(
    hashString(text.slice(0, 2048)),
    mixHash(hashString(text.slice(-2048)), text.length),
  );
}

function visit(acc: Acc, value: unknown, row: number, ctx: Ctx): number {
  acc.count += 1;
  const type = typeOf(value);
  acc.types[type] += 1;
  if (acc.lastPresent !== row) {
    acc.lastPresent = row;
    acc.rowsPresent += 1;
  }
  let hash: number;
  switch (type) {
    case 'object': {
      acc.objects += 1;
      const object = value as Record<string, unknown>;
      const children = (acc.children ??= new Map());
      let sum = 0;
      let size = 0;
      for (const key of Object.keys(object)) {
        size += 1;
        let child = children.get(key);
        if (!child) {
          if (children.size >= ctx.maxKeys) {
            child = acc.overflow ??= createAcc();
          } else {
            child = createAcc();
            children.set(key, child);
          }
        }
        sum = (sum + mixHash(hashString(key), visit(child, object[key], row, ctx))) >>> 0;
      }
      acc.keyOccurrences += size;
      hash = mixHash(mixHash(sum, size), 0x0b1ec7);
      break;
    }
    case 'array': {
      const array = value as unknown[];
      trackLength(acc, array.length);
      const item = (acc.item ??= createAcc());
      let combined = 0xa77a7;
      for (const element of array) combined = mixHash(combined, visit(item, element, row, ctx));
      hash = mixHash(combined, array.length);
      break;
    }
    case 'string': {
      const text = value as string;
      trackLength(acc, text.length);
      if (acc.formatSamples < FORMAT_SAMPLES && text.length > 0) {
        acc.formatSamples += 1;
        const format = detectFormat(text) ?? 'none';
        acc.formats.set(format, (acc.formats.get(format) ?? 0) + 1);
      }
      hash = hashText(text);
      break;
    }
    case 'number': {
      const number = value as number;
      if (number < acc.min) acc.min = number;
      if (number > acc.max) acc.max = number;
      hash = hashString(String(number), 0x4e55);
      break;
    }
    case 'boolean':
      hash = value ? 0x7e5 : 0xfa15e;
      break;
    default:
      hash = 0x9011;
  }
  if (isEmpty(value)) {
    // empty values do not count as "non empty" rows
  } else if (acc.lastNonEmpty !== row) {
    acc.lastNonEmpty = row;
    acc.rowsNonEmpty += 1;
  }
  if (acc.distinct) {
    acc.distinct.add(hash);
    if (acc.distinct.size > ctx.distinctCap) acc.distinct = null;
  }
  if (type !== 'object' && type !== 'array') {
    const key = valueKey(value);
    const entry = acc.top.get(key);
    if (entry) entry.count += 1;
    else if (acc.top.size < ctx.topCap) acc.top.set(key, { value, count: 1 });
  }
  return hash;
}

function mergeAcc(target: Acc, source: Acc, ctx: Ctx) {
  for (const type of Object.keys(source.types) as ValueType[]) {
    target.types[type] += source.types[type];
  }
  target.count += source.count;
  target.rowsPresent += source.rowsPresent;
  target.rowsNonEmpty += source.rowsNonEmpty;
  if (target.distinct && source.distinct) {
    for (const hash of source.distinct) target.distinct.add(hash);
    if (target.distinct.size > ctx.distinctCap) target.distinct = null;
  } else {
    target.distinct = null;
  }
  for (const [key, entry] of source.top) {
    const existing = target.top.get(key);
    if (existing) existing.count += entry.count;
    else if (target.top.size < ctx.topCap) target.top.set(key, { ...entry });
  }
  target.min = Math.min(target.min, source.min);
  target.max = Math.max(target.max, source.max);
  target.minLen = Math.min(target.minLen, source.minLen);
  target.maxLen = Math.max(target.maxLen, source.maxLen);
  target.totalLen += source.totalLen;
  target.lenCount += source.lenCount;
  for (const [format, count] of source.formats) {
    target.formats.set(format, (target.formats.get(format) ?? 0) + count);
  }
  target.formatSamples += source.formatSamples;
  target.objects += source.objects;
  target.keyOccurrences += source.keyOccurrences;
  if (source.children) {
    const children = (target.children ??= new Map());
    for (const [key, child] of source.children) {
      let existing = children.get(key);
      if (!existing) {
        existing = createAcc();
        children.set(key, existing);
      }
      mergeAcc(existing, child, ctx);
    }
  }
  if (source.overflow) mergeAcc((target.overflow ??= createAcc()), source.overflow, ctx);
  if (source.item) mergeAcc((target.item ??= createAcc()), source.item, ctx);
}

const ISO_639_1 = new Set(
  'aa ab ae af ak am an ar as av ay az ba be bg bh bi bm bn bo br bs ca ce ch co cr cs cu cv cy da de dv dz ee el en eo es et eu fa ff fi fj fo fr fy ga gd gl gn gu gv ha he hi ho hr ht hu hy hz ia id ie ig ii ik io is it iu ja jv ka kg ki kj kk kl km kn ko kr ks ku kv kw ky la lb lg li ln lo lt lu lv mg mh mi mk ml mn mr ms mt my na nb nd ne ng nl nn no nr nv ny oc oj om or os pa pi pl ps pt qu rm rn ro ru rw sa sc sd se sg si sk sl sm sn so sq sr ss st su sv sw ta te tg th ti tk tl tn to tr ts tt tw ty ug uk ur uz ve vi vo wa wo xh yi yo za zh zu'.split(
    ' ',
  ),
);
const LOCALE = /^([a-z]{2})(?:[-_](?:[A-Za-z]{2,4}|\d{3}))?$/;
const ID_LIKE = [
  /^-?\d+$/,
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i,
  /^(?=.*\d)[0-9a-f]{8,}$/i,
  /^\d{4}-\d{2}(-\d{2})?([T ][\d:.]+Z?)?$/,
  /^[A-Za-z]{0,6}[-_:]?\d{2,}$/,
];

function isLocaleKey(key: string): boolean {
  const match = LOCALE.exec(key);
  return !!match && ISO_639_1.has(match[1] as string);
}

function isIdLikeKey(key: string): boolean {
  return ID_LIKE.some((pattern) => pattern.test(key));
}

function dominantKind(acc: Acc): string {
  let best = 'null';
  let bestCount = 0;
  for (const type of ['object', 'array', 'string', 'number', 'boolean'] as const) {
    if (acc.types[type] > bestCount) {
      best = type;
      bestCount = acc.types[type];
    }
  }
  return best;
}

function looksLikeMap(acc: Acc): boolean {
  const children = acc.children;
  if (!children || children.size < 2) return false;
  const kinds = new Set<string>();
  for (const child of children.values()) {
    const kind = dominantKind(child);
    if (kind !== 'null') kinds.add(kind);
  }
  if (kinds.size > 1) return false;
  const kind = [...kinds][0] ?? 'null';
  const keys = [...children.keys()];
  if (keys.every(isIdLikeKey)) return true;
  if ((kind === 'object' || kind === 'string') && keys.every(isLocaleKey)) return true;
  const avgKeys = acc.keyOccurrences / Math.max(1, acc.objects);
  if (keys.length >= 20 && avgKeys / keys.length < 0.3) return true;
  return keys.length >= 200;
}

function finalize(acc: Acc, path: string[], ctx: Ctx, parentRows: number): FieldNode {
  const id = formatPath(path);
  const rowsPresent = Math.min(acc.rowsPresent, parentRows);
  const rowsNonEmpty = Math.min(acc.rowsNonEmpty, rowsPresent);
  const hint = path.length > 0 ? ctx.hints[id] : 'object';
  const asMap =
    !!acc.children &&
    acc.children.size > 0 &&
    !acc.item &&
    (hint === 'map' || (hint !== 'object' && (!!acc.overflow || looksLikeMap(acc))));

  let children: FieldNode[] = [];
  let item: FieldNode | undefined;
  let mapKeys: FieldNode['mapKeys'];
  let keyCount: number | undefined;
  if (asMap && acc.children) {
    mapKeys = [...acc.children.entries()]
      .map(([key, child]) => ({ key, count: child.count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 200);
    keyCount = acc.children.size;
    const merged = createAcc();
    for (const child of acc.children.values()) mergeAcc(merged, child, ctx);
    if (acc.overflow) mergeAcc(merged, acc.overflow, ctx);
    item = finalize(merged, [...path, EACH_VALUE], ctx, rowsPresent);
  } else {
    if (acc.children) {
      children = [...acc.children.entries()].map(([key, child]) =>
        finalize(child, [...path, key], ctx, rowsPresent),
      );
    }
    if (acc.item) item = finalize(acc.item, [...path, EACH], ctx, rowsPresent);
  }

  const types: Partial<Record<ValueType, number>> = {};
  for (const [type, count] of Object.entries(acc.types) as Array<[ValueType, number]>) {
    if (count > 0) types[type] = count;
  }
  const hasObject = acc.types.object > 0;
  const hasArray = acc.types.array > 0;
  const hasPrimitive = acc.types.string + acc.types.number + acc.types.boolean > 0;
  const families = Number(hasObject) + Number(hasArray) + Number(hasPrimitive);
  let kind: FieldKind = 'primitive';
  if (families > 1) kind = 'mixed';
  else if (asMap) kind = 'map';
  else if (hasObject) kind = 'object';
  else if (hasArray) kind = 'array';
  const dominant = dominantKind(acc);
  const primaryType: ValueType =
    dominant !== 'null' ? (dominant as ValueType) : acc.types.null > 0 ? 'null' : 'undefined';

  const distinctCapped = acc.distinct === null;
  const distinct = acc.distinct ? acc.distinct.size : ctx.distinctCap;

  let format: StringFormat | undefined;
  if (acc.formatSamples > 0) {
    for (const [candidate, count] of acc.formats) {
      if (candidate !== 'none' && count / acc.formatSamples >= 0.9)
        format = candidate as StringFormat;
    }
  }

  const node: FieldNode = {
    id,
    path,
    key: path[path.length - 1] ?? '',
    kind,
    types,
    primaryType,
    count: acc.count,
    rowsPresent,
    rowsNonEmpty,
    distinct,
    distinctCapped,
    constant: ctx.rows > 1 && rowsPresent === ctx.rows && !distinctCapped && distinct === 1,
    top: [...acc.top.values()].sort((a, b) => b.count - a.count).slice(0, ctx.topSize),
    children,
  };
  if (acc.min !== Infinity) {
    node.min = acc.min;
    node.max = acc.max;
  }
  if (acc.lenCount > 0) {
    node.minLength = acc.minLen;
    node.maxLength = acc.maxLen;
    node.avgLength = acc.totalLen / acc.lenCount;
  }
  if (format) node.format = format;
  if (item) node.item = item;
  if (mapKeys) {
    node.mapKeys = mapKeys;
    node.keyCount = keyCount;
  }
  return node;
}

/** Scans rows and infers the union schema of all of them, with per-field statistics. */
export function inferSchema(rows: readonly unknown[], options: InferOptions = {}): Schema {
  const scanned = Math.min(rows.length, options.maxRows ?? Infinity);
  const ctx: Ctx = {
    distinctCap: options.distinctCap ?? 10_000,
    topCap: options.topCap ?? 1_000,
    topSize: options.topSize ?? 20,
    maxKeys: options.maxKeys ?? 2_000,
    rows: scanned,
    hints: options.hints ?? {},
  };
  const root = createAcc();
  for (let i = 0; i < scanned; i += 1) visit(root, rows[i], i, ctx);
  return { root: finalize(root, [], ctx, scanned), rowCount: rows.length, scannedRows: scanned };
}

const childIndex = new WeakMap<FieldNode, Map<string, FieldNode>>();

function childByKey(node: FieldNode, key: string): FieldNode | undefined {
  let index = childIndex.get(node);
  if (!index) {
    index = new Map(node.children.map((child) => [child.key, child]));
    childIndex.set(node, index);
  }
  return index.get(key);
}

/** Copies a field subtree under another path (used for concrete map keys and array indexes). */
export function rebaseField(node: FieldNode, path: Path): FieldNode {
  const base = node.path.length;
  const rebase = (field: FieldNode): FieldNode => {
    const newPath = [...path, ...field.path.slice(base)];
    const copy: FieldNode = {
      ...field,
      id: formatPath(newPath),
      path: newPath,
      key: newPath[newPath.length - 1] ?? '',
      children: field.children.map(rebase),
    };
    if (field.item) copy.item = rebase(field.item);
    return copy;
  };
  return rebase(node);
}

const lookupCache = new WeakMap<Schema, Map<string, FieldNode | undefined>>();

/** Finds the schema node addressed by a column path (supports concrete map keys and array indexes). */
export function findField(schema: Schema, path: Path): FieldNode | undefined {
  const id = formatPath(path);
  let cache = lookupCache.get(schema);
  if (!cache) {
    cache = new Map();
    lookupCache.set(schema, cache);
  }
  if (cache.has(id)) return cache.get(id);
  let node: FieldNode | undefined = schema.root;
  let rebased = false;
  for (const segment of path) {
    if (!node) break;
    const isArrayItem: boolean = node.item?.key === EACH;
    if (segment === EACH) {
      node = isArrayItem ? node.item : undefined;
    } else if (segment === EACH_VALUE) {
      node = node.kind === 'map' ? node.item : undefined;
    } else if (segment === KEYS) {
      node = undefined;
    } else if (node.kind === 'map') {
      node = node.item;
      rebased = true;
    } else {
      const child: FieldNode | undefined = childByKey(node, segment);
      if (child) {
        node = child;
      } else if (isArrayItem && /^\d+$/.test(segment)) {
        node = node.item;
        rebased = true;
      } else {
        node = undefined;
      }
    }
  }
  const result = node && rebased ? rebaseField(node, path) : node;
  cache.set(id, result);
  return result;
}

/**
 * Children to show when expanding a field: object properties, properties of array items
 * (`a[].b`), or the most frequent keys of a map.
 */
export function fieldChildren(node: FieldNode, maxMapKeys = 25): FieldNode[] {
  if (node.kind === 'map' && node.item && node.mapKeys) {
    const item = node.item;
    return node.mapKeys
      .slice(0, maxMapKeys)
      .map(({ key }) => rebaseField(item, [...node.path, key]));
  }
  if (node.children.length > 0) return node.children;
  if (node.item && node.item.key === EACH) {
    if (node.item.children.length > 0) return node.item.children;
    if (node.item.kind === 'map') return fieldChildren(node.item, maxMapKeys);
  }
  return [];
}

export function canExpand(node: FieldNode | undefined): boolean {
  return !!node && fieldChildren(node).length > 0;
}

/** All fields of the schema in depth-first order (array items and map values are traversed). */
export function flattenFields(schema: Schema): FieldNode[] {
  const out: FieldNode[] = [];
  const walk = (node: FieldNode) => {
    for (const child of node.children) {
      out.push(child);
      walk(child);
    }
    if (node.item) {
      if (node.item.kind === 'primitive' || node.item.kind === 'mixed') {
        if (node.kind === 'map') out.push(node.item);
      }
      walk(node.item);
    }
  };
  walk(schema.root);
  return out;
}

/** Display name of a field: the last meaningful key, e.g. `code` for `filters[].code`. */
export function fieldLabel(path: Path): string {
  for (let i = path.length - 1; i >= 0; i -= 1) {
    const segment = path[i] as string;
    if (segment === EACH || segment === EACH_VALUE) continue;
    if (segment === KEYS) return `${fieldLabel(path.slice(0, i))} keys`;
    return segment;
  }
  return '';
}
