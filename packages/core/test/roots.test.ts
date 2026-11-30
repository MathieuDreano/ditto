import { describe, expect, it } from 'vitest';
import {
  JsonParseError,
  detectRoots,
  extractRows,
  loadDocument,
  locateJsonError,
  parseDocument,
} from '../src';

describe('parseDocument', () => {
  it('parses JSON and strips a BOM', () => {
    expect(parseDocument('\uFEFF[1,2]')).toEqual({ doc: [1, 2], format: 'json' });
  });

  it('falls back to NDJSON', () => {
    expect(parseDocument('{"a":1}\n{"a":2}\n')).toEqual({
      doc: [{ a: 1 }, { a: 2 }],
      format: 'ndjson',
    });
  });

  it('reports the failing NDJSON line', () => {
    expect(() => parseDocument('{"a":1}\n{"a":\n')).toThrow(/Line 2/);
  });

  it('throws a JsonParseError for invalid JSON', () => {
    expect(() => parseDocument('{"a": }')).toThrow(JsonParseError);
    expect(() => parseDocument('   ')).toThrow(/empty/);
  });

  it('always reports where the JSON breaks', () => {
    const error = (text: string) => {
      try {
        parseDocument(text);
      } catch (caught) {
        return caught as JsonParseError;
      }
      throw new Error('expected a parse error');
    };
    expect(error('[{"a":1},\n{"a":}]')).toMatchObject({ line: 2, column: 6 });
    expect(error('{"a": tru}')).toMatchObject({ line: 1, column: 7 });
    expect(error('{\n  "a": 1,\n}')).toMatchObject({ line: 3, column: 1 });
  });
});

describe('locateJsonError', () => {
  it('accepts valid JSON', () => {
    for (const text of [
      '1',
      ' "a\\u00e9\\n" ',
      '[]',
      '{}',
      '[1,-2.5e3,true,false,null,{"a":[{}]}]',
    ]) {
      expect(locateJsonError(text)).toBeUndefined();
    }
  });

  it('points at the first invalid character', () => {
    expect(locateJsonError('[1,]')).toBe(3);
    expect(locateJsonError('{"a" 1}')).toBe(5);
    expect(locateJsonError("{'a':1}")).toBe(1);
    expect(locateJsonError('[01]')).toBe(2);
    expect(locateJsonError('"\\x"')).toBe(2);
    expect(locateJsonError('[1] 2')).toBe(4);
    expect(locateJsonError('[1')).toBe(2);
  });
});

describe('detectRoots', () => {
  it('finds the list inside an API response', () => {
    const doc = { meta: { total: 2, tags: ['x'] }, data: { items: [{ id: 1 }, { id: 2 }] } };
    const roots = detectRoots(doc);
    expect(roots[0]).toMatchObject({ path: ['data', 'items'], kind: 'array', count: 2 });
  });

  it('detects an object of objects as entries', () => {
    const doc = { a: { x: 1 }, b: { x: 2 }, c: { x: 3 } };
    const [root] = detectRoots(doc);
    expect(root).toMatchObject({ kind: 'entries', count: 3 });
    expect(extractRows(doc, root!)).toEqual([
      { $key: 'a', x: 1 },
      { $key: 'b', x: 2 },
      { $key: 'c', x: 3 },
    ]);
  });

  it('falls back to the document itself', () => {
    expect(detectRoots({ a: 1 })[0]?.kind).toBe('single');
    expect(loadDocument('{"a":1}').rows).toEqual([{ a: 1 }]);
  });

  it('wraps primitives', () => {
    expect(loadDocument('[1,"x"]').rows).toEqual([{ value: 1 }, { value: 'x' }]);
  });
});
