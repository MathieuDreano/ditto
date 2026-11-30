import { describe, expect, it } from 'vitest';
import { fieldChildren, findField, flattenFields, inferSchema } from '../src';

const locales = ['fr', 'en', 'de', 'es', 'it'];

const products = Array.from({ length: 30 }, (_, i) => ({
  id: i,
  name: `Product ${i}`,
  price: { amount: 10 + i, currency: 'EUR' },
  tags: i % 2 ? ['a', 'b'] : [],
  labels: Object.fromEntries(locales.slice(0, 2 + (i % 4)).map((l) => [l, { title: `${l}-${i}` }])),
  variants: [{ sku: `S${i}`, stock: i }],
  ...(i < 3 ? { legacy: 'x' } : {}),
}));

describe('inferSchema', () => {
  const schema = inferSchema(products);

  it('builds the union of all rows', () => {
    expect(schema.rowCount).toBe(30);
    expect(schema.root.children.map((field) => field.key)).toEqual([
      'id',
      'name',
      'price',
      'tags',
      'labels',
      'variants',
      'legacy',
    ]);
    const legacy = findField(schema, ['legacy']);
    expect(legacy?.rowsPresent).toBe(3);
  });

  it('collects statistics', () => {
    const id = findField(schema, ['id']);
    expect(id).toMatchObject({
      kind: 'primitive',
      primaryType: 'number',
      min: 0,
      max: 29,
      distinct: 30,
    });
    expect(findField(schema, ['price', 'currency'])?.constant).toBe(true);
    expect(findField(schema, ['tags'])?.rowsNonEmpty).toBe(15);
  });

  it('detects maps with dynamic keys (locales)', () => {
    const labels = findField(schema, ['labels']);
    expect(labels?.kind).toBe('map');
    expect(labels?.keyCount).toBe(5);
    expect(findField(schema, ['labels', '{}', 'title'])?.primaryType).toBe('string');
    // a concrete key resolves to the map item, rebased
    expect(findField(schema, ['labels', 'fr', 'title'])?.id).toBe('labels.fr.title');
  });

  it('keeps regular objects as objects and accepts hints', () => {
    expect(findField(schema, ['price'])?.kind).toBe('object');
    const hinted = inferSchema(products, { hints: { labels: 'object' } });
    expect(findField(hinted, ['labels'])?.kind).toBe('object');
  });

  it('detects maps keyed by ids', () => {
    const rows = [{ stock: { '1001': 3, '1002': 4 } }, { stock: { '1003': 1 } }];
    expect(findField(inferSchema(rows), ['stock'])?.kind).toBe('map');
  });

  it('expands objects, array items and map keys', () => {
    const price = findField(schema, ['price']);
    expect(price && fieldChildren(price).map((f) => f.id)).toEqual([
      'price.amount',
      'price.currency',
    ]);
    const variants = findField(schema, ['variants']);
    expect(variants && fieldChildren(variants).map((f) => f.id)).toEqual([
      'variants[].sku',
      'variants[].stock',
    ]);
    const labels = findField(schema, ['labels']);
    expect(
      labels &&
        fieldChildren(labels)
          .map((f) => f.id)
          .slice(0, 2),
    ).toEqual(['labels.fr', 'labels.en']);
  });

  it('flattens every field', () => {
    const ids = flattenFields(schema).map((field) => field.id);
    expect(ids).toContain('variants[].sku');
    expect(ids).toContain('labels{}.title');
  });

  it('handles empty input and mixed types', () => {
    expect(inferSchema([]).root.children).toEqual([]);
    const mixed = inferSchema([{ a: 1 }, { a: 'x' }, { a: null }]);
    expect(findField(mixed, ['a'])?.types).toMatchObject({ number: 1, string: 1, null: 1 });
  });
});
