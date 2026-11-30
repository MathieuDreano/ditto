/**
 * A path is a list of segments addressing a value inside a JSON row.
 *
 * Reserved segments:
 * - `[]`    every element of an array   (`filters[].code`)
 * - `{}`    every value of an object     (`labels{}.title`)
 * - `{key}` the keys of an object        (`labels{key}`)
 *
 * Any other segment is an object key (numeric segments also index arrays: `images.0.url`).
 */
export type Path = readonly string[];

export const EACH = '[]';
export const EACH_VALUE = '{}';
export const KEYS = '{key}';

const RESERVED = new Set([EACH, EACH_VALUE, KEYS]);
const PLAIN_KEY = /^[^.[\]{}"'\s]+$/;
const INDEX = /^\d+$/;

export function isReservedSegment(segment: string): boolean {
  return RESERVED.has(segment);
}

export function formatPath(path: Path): string {
  let out = '';
  for (const segment of path) {
    if (RESERVED.has(segment)) {
      out += segment;
    } else if (PLAIN_KEY.test(segment)) {
      out += (out ? '.' : '') + segment;
    } else {
      out += `[${JSON.stringify(segment)}]`;
    }
  }
  return out;
}

export function parsePath(input: string): string[] {
  const out: string[] = [];
  let i = 0;
  while (i < input.length) {
    const char = input[i];
    if (char === '.') {
      i += 1;
      continue;
    }
    const reserved = [EACH, EACH_VALUE, KEYS].find((token) => input.startsWith(token, i));
    if (reserved) {
      out.push(reserved);
      i += reserved.length;
      continue;
    }
    if (char === '[' && input[i + 1] === '"') {
      let j = i + 2;
      while (j < input.length && input[j] !== '"') j += input[j] === '\\' ? 2 : 1;
      if (input[j + 1] !== ']') throw new SyntaxError(`Invalid path "${input}" at ${i}`);
      out.push(JSON.parse(input.slice(i + 1, j + 1)) as string);
      i = j + 2;
      continue;
    }
    let j = i;
    while (j < input.length && !'.[{'.includes(input[j] as string)) j += 1;
    if (j === i) throw new SyntaxError(`Invalid path "${input}" at ${i}`);
    out.push(input.slice(i, j));
    i = j;
  }
  return out;
}

/** Stable identifier of a path (its formatted string). */
export const pathId = formatPath;

export function samePath(a: Path, b: Path): boolean {
  return a.length === b.length && a.every((segment, i) => segment === b[i]);
}

/** True when `prefix` is a strict ancestor of `path`. */
export function isAncestor(prefix: Path, path: Path): boolean {
  return prefix.length < path.length && prefix.every((segment, i) => segment === path[i]);
}

export function commonPrefixLength(a: Path, b: Path): number {
  let i = 0;
  while (i < a.length && i < b.length && a[i] === b[i]) i += 1;
  return i;
}

/**
 * Turns a concrete path coming from a real value (with array indexes) into a column path:
 * every index that addresses an array element becomes `[]`.
 */
export function generalizePath(root: unknown, concrete: Path): string[] {
  const out: string[] = [];
  let current: unknown = root;
  for (const segment of concrete) {
    if (Array.isArray(current) && INDEX.test(segment)) {
      out.push(EACH);
      current = current[Number(segment)];
    } else {
      out.push(segment);
      current =
        current !== null && typeof current === 'object'
          ? (current as Record<string, unknown>)[segment]
          : undefined;
    }
  }
  return out;
}

/** Bound array elements / map entries for rows produced by unwinding (keyed by the array path id). */
export interface Binding {
  value: unknown;
  index: number;
  key?: string;
}
export type Bindings = Readonly<Record<string, Binding>>;

export interface Collected {
  values: unknown[];
  /** True when the path crossed an unbound `[]` / `{}` / `{key}` and may hold any number of values. */
  multi: boolean;
}

type Step =
  | { kind: 'key'; key: string; index: number | null }
  | { kind: 'each' | 'values' | 'keys'; prefixId: string };

const hasOwn = (object: object, key: string) => Object.prototype.hasOwnProperty.call(object, key);

function compileSteps(path: Path): Step[] {
  return path.map((segment, i) => {
    if (segment === EACH) return { kind: 'each', prefixId: formatPath(path.slice(0, i)) };
    if (segment === EACH_VALUE) return { kind: 'values', prefixId: formatPath(path.slice(0, i)) };
    if (segment === KEYS) return { kind: 'keys', prefixId: formatPath(path.slice(0, i)) };
    return { kind: 'key', key: segment, index: INDEX.test(segment) ? Number(segment) : null };
  });
}

export type Accessor = (root: unknown, bindings?: Bindings) => Collected;

const accessorCache = new Map<string, Accessor>();

/** Returns a cached, compiled accessor for a path. */
export function compilePath(path: Path): Accessor {
  const id = formatPath(path);
  const cached = accessorCache.get(id);
  if (cached) return cached;
  const steps = compileSteps(path);
  const accessor: Accessor = (root, bindings) => {
    // the array (or map) a row was split on reads as the element of that row
    const own = bindings?.[id];
    if (own) return { values: own.value === undefined ? [] : [own.value], multi: false };
    let current: unknown[] = [root];
    let multi = false;
    for (const step of steps) {
      if (current.length === 0) break;
      if (step.kind === 'key') {
        const next: unknown[] = [];
        for (const value of current) {
          if (value === null || typeof value !== 'object') {
            if (!multi) next.push(undefined);
            continue;
          }
          if (Array.isArray(value)) {
            if (step.index !== null && step.index < value.length) next.push(value[step.index]);
            else if (!multi) next.push(undefined);
          } else if (hasOwn(value, step.key)) {
            next.push((value as Record<string, unknown>)[step.key]);
          } else if (!multi) {
            next.push(undefined);
          }
        }
        current = next;
        continue;
      }
      const binding = bindings?.[step.prefixId];
      if (binding) {
        current = [step.kind === 'keys' ? binding.key : binding.value];
        multi = false;
        continue;
      }
      const next: unknown[] = [];
      for (const value of current) {
        if (value === null || typeof value !== 'object') continue;
        if (step.kind === 'each') {
          if (Array.isArray(value)) next.push(...value);
        } else if (!Array.isArray(value)) {
          if (step.kind === 'values') next.push(...Object.values(value));
          else next.push(...Object.keys(value));
        }
      }
      current = next;
      multi = true;
    }
    if (!multi && current.length === 1 && current[0] === undefined) return { values: [], multi };
    return { values: current, multi };
  };
  if (accessorCache.size > 5000) accessorCache.clear();
  accessorCache.set(id, accessor);
  return accessor;
}

/**
 * Reads the value at `path`. Paths crossing arrays (`a[].b`) return the list of matching values.
 * Missing values return `undefined`.
 */
export function getAt(root: unknown, path: Path, bindings?: Bindings): unknown {
  const { values, multi } = compilePath(path)(root, bindings);
  return multi ? values : values[0];
}
