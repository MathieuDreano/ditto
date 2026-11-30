import { formatPath, getAt, type Path } from './path';
import { isPlainObject, type JsonRow } from './value';

export type RootKind = 'array' | 'entries' | 'single';

export interface RootCandidate {
  /** Concrete path of the rows inside the document. */
  path: string[];
  /** `kind:path`, unique among candidates. */
  id: string;
  kind: RootKind;
  /** Number of rows this root produces. */
  count: number;
  /** Share of elements that are objects (arrays only). */
  objectRatio: number;
}

export type DocumentFormat = 'json' | 'ndjson';

export class JsonParseError extends Error {
  readonly line?: number;
  readonly column?: number;

  constructor(message: string, line?: number, column?: number) {
    super(message);
    this.name = 'JsonParseError';
    this.line = line;
    this.column = column;
  }
}

function positionToLineColumn(text: string, position: number) {
  let line = 1;
  let column = 1;
  for (let i = 0; i < position && i < text.length; i += 1) {
    if (text[i] === '\n') {
      line += 1;
      column = 1;
    } else {
      column += 1;
    }
  }
  return { line, column };
}

class SyntaxStop {
  constructor(readonly at: number) {}
}

/**
 * Offset of the first JSON syntax error, or undefined when the text is valid. Engines do not
 * always report it (V8 says "Unexpected token '}', … is not valid JSON"), so we find it ourselves.
 */
export function locateJsonError(text: string): number | undefined {
  const length = text.length;
  let i = 0;
  const fail = (): never => {
    throw new SyntaxStop(i);
  };
  const space = () => {
    while (i < length) {
      const c = text.charCodeAt(i);
      if (c === 32 || c === 9 || c === 10 || c === 13) i += 1;
      else break;
    }
  };
  const literal = (word: string) => {
    if (!text.startsWith(word, i)) fail();
    i += word.length;
  };
  const string = () => {
    i += 1;
    while (i < length) {
      const c = text.charCodeAt(i);
      if (c === 34) {
        i += 1;
        return;
      }
      if (c === 92) {
        const escape = text[i + 1];
        if (escape === 'u') {
          if (!/^[0-9a-fA-F]{4}$/.test(text.slice(i + 2, i + 6))) {
            i += 1;
            fail();
          }
          i += 6;
          continue;
        }
        if (escape === undefined || !'"\\/bfnrt'.includes(escape)) {
          i += 1;
          fail();
        }
        i += 2;
        continue;
      }
      if (c < 32) fail();
      i += 1;
    }
    fail();
  };
  const numberPattern = /-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?/y;
  const number = () => {
    numberPattern.lastIndex = i;
    const match = numberPattern.exec(text);
    if (!match || match[0] === '' || match[0] === '-') fail();
    i += (match as RegExpExecArray)[0].length;
  };
  const value = (): void => {
    space();
    const c = text[i];
    if (c === '{') {
      i += 1;
      space();
      if (text[i] === '}') {
        i += 1;
        return;
      }
      for (;;) {
        space();
        if (text[i] !== '"') fail();
        string();
        space();
        if (text[i] !== ':') fail();
        i += 1;
        value();
        space();
        if (text[i] === ',') i += 1;
        else if (text[i] === '}') {
          i += 1;
          return;
        } else fail();
      }
    }
    if (c === '[') {
      i += 1;
      space();
      if (text[i] === ']') {
        i += 1;
        return;
      }
      for (;;) {
        value();
        space();
        if (text[i] === ',') i += 1;
        else if (text[i] === ']') {
          i += 1;
          return;
        } else fail();
      }
    }
    if (c === '"') return string();
    if (c === 't') return literal('true');
    if (c === 'f') return literal('false');
    if (c === 'n') return literal('null');
    if (c === '-' || (c !== undefined && c >= '0' && c <= '9')) return number();
    fail();
  };
  try {
    value();
    space();
    if (i < length) fail();
    return undefined;
  } catch (error) {
    // Deep nesting can overflow the stack: the position is then unknown.
    return error instanceof SyntaxStop ? error.at : undefined;
  }
}

function toParseError(error: unknown, text: string): JsonParseError {
  const message = error instanceof Error ? error.message : String(error);
  const lineColumn = /line (\d+) column (\d+)/.exec(message);
  if (lineColumn) return new JsonParseError(message, Number(lineColumn[1]), Number(lineColumn[2]));
  const position = /position (\d+)/.exec(message);
  const at = position ? Number(position[1]) : locateJsonError(text);
  if (at !== undefined) {
    const { line, column } = positionToLineColumn(text, at);
    return new JsonParseError(message, line, column);
  }
  return new JsonParseError(message);
}

/** Parses JSON, falling back to JSON Lines / NDJSON (one JSON value per line). */
export function parseDocument(input: string): { doc: unknown; format: DocumentFormat } {
  const text = input.charCodeAt(0) === 0xfeff ? input.slice(1) : input;
  if (text.trim() === '') throw new JsonParseError('The input is empty');
  try {
    return { doc: JSON.parse(text), format: 'json' };
  } catch (error) {
    const lines = text.split(/\r?\n/).filter((line) => line.trim() !== '');
    if (lines.length > 1 && /^\s*[[{]/.test(lines[0] as string)) {
      try {
        return {
          doc: lines.map((line, index) => {
            try {
              return JSON.parse(line);
            } catch (lineError) {
              const parsed = toParseError(lineError, line);
              throw new JsonParseError(
                `Line ${index + 1}: ${parsed.message}`,
                index + 1,
                parsed.column,
              );
            }
          }),
          format: 'ndjson',
        };
      } catch (ndjsonError) {
        // NDJSON only wins when the very first line parsed: otherwise report the JSON error.
        if (ndjsonError instanceof JsonParseError && ndjsonError.line && ndjsonError.line > 1) {
          throw ndjsonError;
        }
      }
    }
    throw toParseError(error, text);
  }
}

function rootId(kind: RootKind, path: string[]): string {
  return `${kind}:${formatPath(path)}`;
}

function objectRatio(array: readonly unknown[]): number {
  const sample = array.length > 200 ? array.slice(0, 200) : array;
  if (sample.length === 0) return 0;
  return sample.filter(isPlainObject).length / sample.length;
}

function isEntriesObject(value: Record<string, unknown>): boolean {
  const values = Object.values(value);
  if (values.length < 2) return false;
  const objects = values.filter(isPlainObject).length;
  return objects / values.length >= 0.9;
}

/** Finds every place where a list of rows could live inside a document. Best candidate first. */
export function detectRoots(doc: unknown, maxDepth = 6): RootCandidate[] {
  const candidates: RootCandidate[] = [];
  const visit = (value: unknown, path: string[], depth: number) => {
    if (Array.isArray(value)) {
      if (value.length > 0) {
        candidates.push({
          path,
          id: rootId('array', path),
          kind: 'array',
          count: value.length,
          objectRatio: objectRatio(value),
        });
      }
      return;
    }
    if (!isPlainObject(value)) return;
    if (isEntriesObject(value)) {
      const count = Object.keys(value).length;
      candidates.push({
        path,
        id: rootId('entries', path),
        kind: 'entries',
        count,
        objectRatio: 1,
      });
    }
    if (depth >= maxDepth) return;
    for (const [key, child] of Object.entries(value)) visit(child, [...path, key], depth + 1);
  };
  visit(doc, [], 0);
  candidates.sort((a, b) => {
    const aGood = a.objectRatio >= 0.5 ? 1 : 0;
    const bGood = b.objectRatio >= 0.5 ? 1 : 0;
    if (aGood !== bGood) return bGood - aGood;
    if (a.kind !== b.kind && a.count === b.count) return a.kind === 'array' ? -1 : 1;
    return b.count - a.count || a.path.length - b.path.length;
  });
  const best = candidates[0];
  if (!best || (best.objectRatio < 0.5 && !Array.isArray(doc))) {
    candidates.unshift({
      path: [],
      id: rootId('single', []),
      kind: 'single',
      count: 1,
      objectRatio: 1,
    });
  }
  return candidates;
}

/** Turns the value found at a root into rows (always objects). */
export function extractRows(doc: unknown, root: Pick<RootCandidate, 'path' | 'kind'>): JsonRow[] {
  const value = root.path.length ? getAt(doc, root.path as Path) : doc;
  if (root.kind === 'array' && Array.isArray(value)) {
    return value.map((element) => (isPlainObject(element) ? element : { value: element }));
  }
  if (root.kind === 'entries' && isPlainObject(value)) {
    return Object.entries(value).map(([key, element]) =>
      isPlainObject(element) ? { $key: key, ...element } : { $key: key, value: element },
    );
  }
  if (Array.isArray(value))
    return value.map((element) => (isPlainObject(element) ? element : { value: element }));
  return [isPlainObject(value) ? value : { value }];
}

export interface LoadedDocument {
  doc: unknown;
  format: DocumentFormat;
  roots: RootCandidate[];
  root: RootCandidate;
  rows: JsonRow[];
}

/** Parse + detect roots + extract rows with the best root. */
export function loadDocument(text: string, rootId?: string): LoadedDocument {
  const { doc, format } = parseDocument(text);
  const roots = detectRoots(doc);
  const root = roots.find((candidate) => candidate.id === rootId) ?? (roots[0] as RootCandidate);
  return { doc, format, roots, root, rows: extractRows(doc, root) };
}
