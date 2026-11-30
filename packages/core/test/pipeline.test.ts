import { describe, expect, it } from 'vitest';
import {
  aggregate,
  addFilter,
  columnStats,
  emptyView,
  facetValues,
  filterRows,
  flattenGroups,
  groupRows,
  runPipeline,
  sortRows,
  toViewRows,
  unwindRows,
  cellValue,
  type Filter,
  type ViewState,
} from '../src';

const data = [
  {
    id: 1,
    name: 'Shirt',
    price: 20,
    tags: ['red', 'cotton'],
    variants: [
      { sku: 'S1', sizes: ['S', 'M'] },
      { sku: 'S2', sizes: [] },
    ],
  },
  { id: 2, name: 'Pants', price: 35.5, tags: ['blue'], variants: [] },
  {
    id: 3,
    name: 'Hat',
    price: null,
    tags: [],
    variants: [{ sku: 'H1', sizes: ['L'] }],
    extra: 'x',
  },
  { id: 4, name: 'shirt XL', price: 25, tags: ['red'], variants: [{ sku: 'S3', sizes: ['XL'] }] },
];
const rows = toViewRows(data);
const ids = (list: Array<{ id: string }>) => list.map((row) => row.id);

const withFilter = (filter: Omit<Filter, 'id'>, view: ViewState = emptyView()) =>
  addFilter(view, filter);
const filtered = (filter: Omit<Filter, 'id'>) => ids(filterRows(rows, withFilter(filter)));

describe('unwindRows', () => {
  it('creates one row per element and keeps empty arrays', () => {
    const out = unwindRows(rows, [['variants']]);
    expect(ids(out)).toEqual(['0.0', '0.1', '1.-', '2.0', '3.0']);
    expect(cellValue(out[1]!, ['variants', '[]', 'sku'])).toBe('S2');
    expect(cellValue(out[2]!, ['variants', '[]', 'sku'])).toBeUndefined();
    expect(cellValue(out[0]!, ['name'])).toBe('Shirt');
  });

  it('reads the split array itself as the element of each row', () => {
    const out = unwindRows(rows, [['tags']]);
    expect(out.map((row) => cellValue(row, ['tags']))).toEqual([
      'red',
      'cotton',
      'blue',
      undefined,
      'red',
    ]);
    expect(ids(filterRows(out, withFilter({ path: ['tags'], op: 'in', values: ['red'] })))).toEqual(
      ['0.0', '3.0'],
    );
    expect(groupRows(out, [['tags']]).map((group) => [group.value, group.rows.length])).toEqual([
      ['blue', 1],
      ['cotton', 1],
      ['red', 2],
      [undefined, 1],
    ]);
  });

  it('unwinds nested arrays, adding the parent automatically', () => {
    const out = unwindRows(rows, [['variants', '[]', 'sizes']]);
    expect(ids(out)).toEqual(['0.0.0', '0.0.1', '0.1.-', '1.-.-', '2.0.0', '3.0.0']);
    expect(cellValue(out[1]!, ['variants', '[]', 'sizes', '[]'])).toBe('M');
  });

  it('unwinds maps into entries', () => {
    const out = unwindRows(toViewRows([{ labels: { fr: 'a', en: 'b' } }]), [['labels']]);
    expect(out.map((row) => cellValue(row, ['labels', '{key}']))).toEqual(['fr', 'en']);
    expect(out.map((row) => cellValue(row, ['labels', '{}']))).toEqual(['a', 'b']);
  });
});

describe('filterRows', () => {
  it('supports value and text operators', () => {
    expect(filtered({ path: ['name'], op: 'in', values: ['Hat', 'Pants'] })).toEqual(['1', '2']);
    expect(filtered({ path: ['tags'], op: 'in', values: ['red'] })).toEqual(['0', '3']);
    expect(filtered({ path: ['tags'], op: 'notIn', values: ['red'] })).toEqual(['1', '2']);
    expect(filtered({ path: ['name'], op: 'contains', value: 'SHIRT' })).toEqual(['0', '3']);
    expect(
      filtered({ path: ['name'], op: 'contains', value: 'SHIRT', caseSensitive: true }),
    ).toEqual([]);
    expect(filtered({ path: ['name'], op: 'regex', value: '^s' })).toEqual(['0', '3']);
    expect(filtered({ path: ['variants', '[]', 'sku'], op: 'eq', value: 'H1' })).toEqual(['2']);
  });

  it('matches every kind of empty value with the empty facet', () => {
    const [empty] = facetValues(rows, ['price']).filter((facet) => facet.value === undefined);
    expect(empty?.count).toBe(1);
    expect(filtered({ path: ['price'], op: 'in', values: [undefined] })).toEqual(['2']);
    // a stored view serializes undefined as null
    expect(filtered({ path: ['price'], op: 'in', values: [null] })).toEqual(['2']);
    expect(filtered({ path: ['tags'], op: 'notIn', values: [undefined] })).toEqual(['0', '1', '3']);
  });

  it('supports comparisons and ranges', () => {
    expect(filtered({ path: ['price'], op: 'gt', value: 20 })).toEqual(['1', '3']);
    expect(filtered({ path: ['price'], op: 'lte', value: '25' })).toEqual(['0', '3']);
    expect(filtered({ path: ['price'], op: 'between', min: 21, max: 40 })).toEqual(['1', '3']);
  });

  it('supports presence operators', () => {
    expect(filtered({ path: ['extra'], op: 'exists' })).toEqual(['2']);
    expect(filtered({ path: ['extra'], op: 'missing' })).toEqual(['0', '1', '3']);
    expect(filtered({ path: ['tags'], op: 'empty' })).toEqual(['2']);
    expect(filtered({ path: ['price'], op: 'notEmpty' })).toEqual(['0', '1', '3']);
  });

  it('ignores disabled, incomplete or invalid filters', () => {
    expect(filtered({ path: ['id'], op: 'gt', value: 1, disabled: true })).toHaveLength(4);
    expect(filtered({ path: ['name'], op: 'contains', value: '' })).toHaveLength(4);
    expect(filtered({ path: ['name'], op: 'regex', value: '(' })).toHaveLength(4);
  });

  it('searches every value or the visible columns only', () => {
    const view = { ...emptyView(), search: 'red shirt' };
    expect(ids(filterRows(rows, view))).toEqual(['0', '3']);
    const visible: ViewState = {
      ...view,
      search: 'cotton',
      columns: [{ id: 'name', path: ['name'] }],
      options: { ...view.options, searchScope: 'visible' },
    };
    expect(ids(filterRows(rows, visible))).toEqual([]);
  });
});

describe('sort, group, aggregate', () => {
  it('sorts stably with empty values last in both directions', () => {
    expect(ids(sortRows(rows, [{ path: ['price'], dir: 'asc' }]))).toEqual(['0', '3', '1', '2']);
    expect(ids(sortRows(rows, [{ path: ['price'], dir: 'desc' }]))).toEqual(['1', '3', '0', '2']);
    expect(ids(sortRows(rows, [{ path: ['name'], dir: 'asc' }]))).toEqual(['2', '1', '0', '3']);
  });

  it('groups rows on several levels', () => {
    const unwound = unwindRows(rows, [['tags']]);
    const groups = groupRows(unwound, [['tags', '[]'], ['name']]);
    expect(groups.map((group) => [group.value, group.rows.length])).toEqual([
      ['blue', 1],
      ['cotton', 1],
      ['red', 2],
      [undefined, 1],
    ]);
    expect(groups[2]?.children?.map((group) => group.value)).toEqual(['Shirt', 'shirt XL']);
    const items = flattenGroups(groups, (group) => group.value === 'red');
    expect(items.map((item) => item.type)).toEqual([
      'group',
      'group',
      'group',
      'group',
      'group',
      'group',
    ]);
  });

  it('aggregates', () => {
    expect(aggregate(rows, ['price'], 'sum')).toBe(80.5);
    expect(aggregate(rows, ['price'], 'count')).toBe(3);
    expect(aggregate(rows, ['tags'], 'distinct')).toBe(3);
    expect(aggregate(rows, ['name'], 'min')).toBe('Hat');
    expect(aggregate(rows, ['price'], 'avg')).toBeCloseTo(26.833, 2);
  });

  it('computes column stats and facets', () => {
    expect(columnStats(rows, ['extra'])).toEqual({ empty: false, constant: false });
    expect(columnStats(rows, ['nope'])).toEqual({ empty: true, constant: true });
    expect(columnStats(rows.slice(0, 1), ['id'])).toEqual({ empty: false, constant: false });
    expect(facetValues(rows, ['tags']).map((facet) => [facet.value, facet.count])).toEqual([
      ['red', 2],
      ['blue', 1],
      ['cotton', 1],
      [undefined, 1],
    ]);
  });

  it('runs the whole pipeline with auto-hidden columns', () => {
    const view: ViewState = {
      ...emptyView(),
      columns: [
        { id: 'name', path: ['name'] },
        { id: 'extra', path: ['extra'] },
        { id: 'id', path: ['id'], pinned: true },
      ],
      filters: [{ id: 'f1', path: ['tags'], op: 'in', values: ['red'] }],
      sort: [{ path: ['id'], dir: 'desc' }],
      options: { ...emptyView().options, hideEmpty: true },
    };
    const result = runPipeline(data, view);
    expect(ids(result.rows)).toEqual(['3', '0']);
    expect(result.columns.map((column) => column.id)).toEqual(['id', 'name']);
    expect(result.autoHidden).toEqual(['extra']);
  });
});
