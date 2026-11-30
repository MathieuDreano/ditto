export type ValueType = 'string' | 'number' | 'boolean' | 'null' | 'object' | 'array' | 'undefined';

export type JsonRow = Record<string, unknown>;

export function typeOf(value: unknown): ValueType {
  if (value === null) return 'null';
  if (Array.isArray(value)) return 'array';
  const type = typeof value;
  if (type === 'object') return 'object';
  if (type === 'string' || type === 'number' || type === 'boolean') return type;
  if (type === 'bigint') return 'number';
  return 'undefined';
}

export function isPlainObject(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

export function isPrimitive(value: unknown): value is string | number | boolean | null {
  return value === null || (typeof value !== 'object' && typeof value !== 'undefined');
}

/** `undefined`, `null`, `''`, `[]` and `{}` are empty. */
export function isEmpty(value: unknown): boolean {
  if (value === undefined || value === null || value === '') return true;
  if (Array.isArray(value)) return value.length === 0;
  if (typeof value === 'object') {
    for (const _ in value) return false;
    return true;
  }
  return false;
}

const stringifyCache = new WeakMap<object, string>();

/** JSON with sorted object keys, cached per object. */
export function stableStringify(value: unknown): string {
  if (value === undefined) return 'undefined';
  if (value === null || typeof value !== 'object') return JSON.stringify(value) ?? String(value);
  const cached = stringifyCache.get(value);
  if (cached !== undefined) return cached;
  let out: string;
  if (Array.isArray(value)) {
    out = `[${value.map(stableStringify).join(',')}]`;
  } else {
    const keys = Object.keys(value).sort();
    out = `{${keys
      .map(
        (key) =>
          `${JSON.stringify(key)}:${stableStringify((value as Record<string, unknown>)[key])}`,
      )
      .join(',')}}`;
  }
  stringifyCache.set(value, out);
  return out;
}

/** A string that is equal for deep-equal values (type-aware: `1` and `"1"` differ). */
export function valueKey(value: unknown): string {
  switch (typeof value) {
    case 'string':
      return `s:${value}`;
    case 'number':
    case 'bigint':
      return `n:${String(value)}`;
    case 'boolean':
      return `b:${String(value)}`;
    case 'undefined':
      return 'u';
    default:
      return value === null ? 'z' : `o:${stableStringify(value)}`;
  }
}

export function deepEqual(a: unknown, b: unknown): boolean {
  return a === b || valueKey(a) === valueKey(b);
}

const collator = new Intl.Collator(undefined, { numeric: true, sensitivity: 'base' });

const TYPE_RANK: Record<ValueType, number> = {
  number: 0,
  string: 1,
  boolean: 2,
  array: 3,
  object: 4,
  null: 5,
  undefined: 6,
};

/** Total order used for sorting: numbers < strings < booleans < arrays < objects < null < missing. */
export function compareValues(a: unknown, b: unknown): number {
  const ta = typeOf(a);
  const tb = typeOf(b);
  if (ta !== tb) return TYPE_RANK[ta] - TYPE_RANK[tb];
  switch (ta) {
    case 'number':
      return (a as number) - (b as number);
    case 'string':
      return collator.compare(a as string, b as string);
    case 'boolean':
      return Number(a) - Number(b);
    case 'array': {
      const x = a as unknown[];
      const y = b as unknown[];
      for (let i = 0; i < Math.min(x.length, y.length); i += 1) {
        const c = compareValues(x[i], y[i]);
        if (c !== 0) return c;
      }
      return x.length - y.length;
    }
    case 'object':
      return collator.compare(stableStringify(a), stableStringify(b));
    default:
      return 0;
  }
}

export type StringFormat = 'url' | 'email' | 'date' | 'datetime' | 'uuid' | 'color' | 'html';

const FORMATS: Array<[StringFormat, RegExp]> = [
  ['url', /^(https?:)?\/\/[^\s]+$/i],
  ['email', /^[^\s@]+@[^\s@]+\.[^\s@]+$/],
  ['datetime', /^\d{4}-\d{2}-\d{2}[T ]\d{2}:\d{2}(:\d{2}(\.\d+)?)?(Z|[+-]\d{2}:?\d{2})?$/],
  ['date', /^\d{4}-\d{2}-\d{2}$/],
  ['uuid', /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i],
  ['color', /^#(?:[0-9a-f]{3}|[0-9a-f]{4}|[0-9a-f]{6}|[0-9a-f]{8})$/i],
];
const HTML = /^\s*<[a-z][a-z0-9]*\b[^>]*>[\s\S]*>\s*$/i;

export function detectFormat(value: string): StringFormat | undefined {
  if (value.length <= 512) {
    const match = FORMATS.find(([, pattern]) => pattern.test(value));
    if (match) return match[0];
  }
  return HTML.test(value) ? 'html' : undefined;
}

/** Short, human summary of any value (used for collapsed objects and arrays). */
export function summarize(value: unknown, maxLength = 80): string {
  if (value === undefined) return '';
  if (value === null) return 'null';
  if (Array.isArray(value)) {
    if (value.length === 0) return '[]';
    if (value.every(isPrimitive)) return truncate(value.map(String).join(', '), maxLength);
    return `[${value.length} item${value.length > 1 ? 's' : ''}]`;
  }
  if (typeof value === 'object') {
    const keys = Object.keys(value);
    if (keys.length === 0) return '{}';
    return truncate(`{ ${keys.join(', ')} }`, maxLength);
  }
  return truncate(String(value), maxLength);
}

export function truncate(text: string, maxLength: number): string {
  return text.length > maxLength ? `${text.slice(0, Math.max(0, maxLength - 1))}…` : text;
}

/** Plain-text rendering of a value for exports and search. */
export function toText(value: unknown): string {
  if (value === undefined || value === null) return '';
  if (typeof value === 'string') return value;
  if (typeof value !== 'object') return String(value);
  if (Array.isArray(value) && value.every(isPrimitive)) return value.map(toText).join(', ');
  return JSON.stringify(value);
}

/** Small fast 32-bit string hash (FNV-1a). */
export function hashString(text: string, seed = 0x811c9dc5): number {
  let hash = seed >>> 0;
  for (let i = 0; i < text.length; i += 1) {
    hash ^= text.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return hash >>> 0;
}

export function mixHash(a: number, b: number): number {
  let h = Math.imul(a ^ b, 0x9e3779b1);
  h ^= h >>> 15;
  h = Math.imul(h, 0x85ebca6b);
  return (h ^ (h >>> 13)) >>> 0;
}
