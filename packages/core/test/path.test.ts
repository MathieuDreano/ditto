import fc from 'fast-check';
import { describe, expect, it } from 'vitest';
import { EACH, compilePath, formatPath, generalizePath, getAt, parsePath } from '../src';

describe('formatPath / parsePath', () => {
  it('formats dotted paths with reserved segments and quoted keys', () => {
    expect(formatPath(['a', 'b'])).toBe('a.b');
    expect(formatPath(['variants', '[]', 'sku'])).toBe('variants[].sku');
    expect(formatPath(['labels', '{}', 'title'])).toBe('labels{}.title');
    expect(formatPath(['labels', '{key}'])).toBe('labels{key}');
    expect(formatPath(['a.b', 'c d'])).toBe('["a.b"]["c d"]');
  });

  it('round-trips any key', () => {
    const key = fc.string().filter((s) => !['[]', '{}', '{key}'].includes(s));
    const segment = fc.oneof(key, fc.constantFrom('[]', '{}', '{key}'));
    fc.assert(
      fc.property(fc.array(segment, { maxLength: 6 }), (path) => {
        expect(parsePath(formatPath(path))).toEqual(path);
      }),
    );
  });

  it('rejects malformed quoted keys', () => {
    expect(() => parsePath('a["b')).toThrow(SyntaxError);
  });
});

describe('getAt', () => {
  const row = {
    name: 'shirt',
    variants: [
      { sku: 'A', sizes: [{ size: 'S' }, { size: 'M' }] },
      { sku: 'B', sizes: [] },
    ],
    labels: { fr: { title: 'Chemise' }, en: { title: 'Shirt' } },
  };

  it('reads plain and indexed paths', () => {
    expect(getAt(row, ['name'])).toBe('shirt');
    expect(getAt(row, ['variants', '1', 'sku'])).toBe('B');
    expect(getAt(row, ['missing', 'x'])).toBeUndefined();
  });

  it('collects every value across arrays and maps', () => {
    expect(getAt(row, ['variants', EACH, 'sku'])).toEqual(['A', 'B']);
    expect(getAt(row, ['variants', EACH, 'sizes', EACH, 'size'])).toEqual(['S', 'M']);
    expect(getAt(row, ['labels', '{}', 'title'])).toEqual(['Chemise', 'Shirt']);
    expect(getAt(row, ['labels', '{key}'])).toEqual(['fr', 'en']);
  });

  it('uses bindings to read a single unwound element', () => {
    const bindings = { variants: { value: row.variants[1], index: 1 } };
    expect(getAt(row, ['variants', EACH, 'sku'], bindings)).toBe('B');
    expect(compilePath(['variants', EACH, 'sku'])(row, bindings).multi).toBe(false);
  });

  it('generalizes concrete array indexes', () => {
    expect(generalizePath(row, ['variants', '0', 'sizes', '1', 'size'])).toEqual([
      'variants',
      EACH,
      'sizes',
      EACH,
      'size',
    ]);
    expect(generalizePath(row, ['labels', 'fr', 'title'])).toEqual(['labels', 'fr', 'title']);
  });
});
