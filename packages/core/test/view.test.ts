import { describe, expect, it } from 'vitest';
import {
  addFilter,
  collapseGroup,
  createView,
  decodeView,
  emptyView,
  encodeView,
  expandColumn,
  hideColumn,
  inferSchema,
  moveColumn,
  normalizeView,
  orderedColumns,
  pinColumn,
  removeFilter,
  schemaFingerprint,
  setValuesFilter,
  showColumn,
  toggleSort,
  toggleUnwind,
} from '../src';

const rows = [
  { id: 1, name: 'a', price: { amount: 1, currency: 'EUR' }, variants: [{ sku: 'x', stock: 1 }] },
  { id: 2, name: 'b', price: { amount: 2, currency: 'USD' }, variants: [] },
];
const schema = inferSchema(rows);
const ids = (view: { columns: Array<{ id: string }> }) => view.columns.map((c) => c.id);

describe('columns', () => {
  it('creates a view with the top-level fields', () => {
    expect(ids(createView(schema))).toEqual(['id', 'name', 'price', 'variants']);
    expect(ids(createView(schema, { maxColumns: 2 }))).toEqual(['id', 'name']);
  });

  it('expands and collapses nested columns', () => {
    let view = createView(schema);
    view = expandColumn(view, ['price'], schema);
    expect(ids(view)).toEqual(['id', 'name', 'price.amount', 'price.currency', 'variants']);
    view = expandColumn(view, ['variants'], schema);
    expect(ids(view)).toContain('variants[].sku');
    view = collapseGroup(view, ['variants', '[]']);
    expect(ids(view)).toEqual(['id', 'name', 'price.amount', 'price.currency', 'variants']);
    view = collapseGroup(view, ['price']);
    expect(ids(view)).toEqual(['id', 'name', 'price', 'variants']);
  });

  it('shows a column next to its relatives and hides groups', () => {
    let view = expandColumn(createView(schema), ['price'], schema);
    view = hideColumn(view, ['price', 'currency']);
    view = showColumn(view, ['price', 'currency']);
    expect(ids(view)).toEqual(['id', 'name', 'price.amount', 'price.currency', 'variants']);
    expect(ids(hideColumn(view, ['price']))).toEqual(['id', 'name', 'variants']);
    expect(showColumn(view, ['id'])).toBe(view);
  });

  it('moves and pins columns', () => {
    let view = moveColumn(createView(schema), 'variants', 0);
    expect(ids(view)[0]).toBe('variants');
    view = pinColumn(view, 'name', true);
    expect(orderedColumns(view).map((c) => c.id)[0]).toBe('name');
    expect(pinColumn(view, 'name', false).columns.find((c) => c.id === 'name')).not.toHaveProperty(
      'pinned',
    );
  });
});

describe('sort, filters, unwind', () => {
  it('cycles sort asc → desc → none', () => {
    let view = toggleSort(emptyView(), ['id']);
    expect(view.sort).toEqual([{ path: ['id'], dir: 'asc' }]);
    view = toggleSort(view, ['id']);
    expect(view.sort).toEqual([{ path: ['id'], dir: 'desc' }]);
    expect(toggleSort(view, ['id']).sort).toEqual([]);
    expect(toggleSort(view, ['name'], true).sort).toHaveLength(2);
  });

  it('gives filters deterministic ids', () => {
    let view = addFilter(emptyView(), { path: ['id'], op: 'gt', value: 1 });
    view = addFilter(view, { path: ['name'], op: 'contains', value: 'a' });
    expect(view.filters.map((f) => f.id)).toEqual(['f1', 'f2']);
    view = removeFilter(view, 'f1');
    expect(addFilter(view, { path: ['id'], op: 'exists' }).filters.at(-1)?.id).toBe('f3');
  });

  it('upserts value-list filters', () => {
    let view = setValuesFilter(emptyView(), ['name'], ['a']);
    view = setValuesFilter(view, ['name'], ['a', 'b']);
    expect(view.filters).toEqual([{ id: 'f1', path: ['name'], op: 'in', values: ['a', 'b'] }]);
    expect(setValuesFilter(view, ['name'], []).filters).toEqual([]);
  });

  it('drops nested unwinds with their parent', () => {
    let view = toggleUnwind(emptyView(), ['variants']);
    view = toggleUnwind(view, ['variants', '[]', 'sizes']);
    expect(toggleUnwind(view, ['variants']).unwind).toEqual([]);
  });
});

describe('serialization', () => {
  it('normalizes untrusted input', () => {
    const view = normalizeView({
      columns: ['a.b', { path: 'c', width: 120, pinned: true }, 'a.b', 42],
      filters: [
        { path: 'a', op: 'nope' },
        { path: ['a'], op: 'exists' },
      ],
      sort: [{ path: 'a', dir: 'desc' }],
      options: { hideEmpty: true, density: 'huge' },
    });
    expect(view.columns).toEqual([
      { id: 'a.b', path: ['a', 'b'] },
      { id: 'c', path: ['c'], width: 120, pinned: true },
    ]);
    expect(view.filters).toEqual([{ id: 'f2', path: ['a'], op: 'exists' }]);
    expect(view.sort).toEqual([{ path: ['a'], dir: 'desc' }]);
    expect(view.options).toMatchObject({ hideEmpty: true, density: 'normal' });
    expect(normalizeView('garbage')).toEqual(emptyView());
  });

  it('round-trips through a share link', () => {
    let view = expandColumn(createView(schema), ['price'], schema);
    view = pinColumn(toggleSort(view, ['id']), 'name', true);
    view = { ...addFilter(view, { path: ['name'], op: 'in', values: ['é', '😀'] }), search: 'x' };
    view = { ...view, options: { ...view.options, hideConstant: true } };
    expect(decodeView(encodeView(view))).toEqual(view);
    expect(decodeView('%%%')).toEqual(emptyView());
  });

  it('fingerprints the shape, not the order or values', () => {
    const other = inferSchema([...rows].reverse().map((row) => ({ ...row, name: 'zzz' })));
    expect(schemaFingerprint(other)).toBe(schemaFingerprint(schema));
    expect(schemaFingerprint(inferSchema([{ other: 1 }]))).not.toBe(schemaFingerprint(schema));
  });
});
