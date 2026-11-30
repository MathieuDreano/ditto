# @mdreano/ditto-core

The engine behind [Ditto](https://mathieudreano.github.io/ditto/). It has no dependencies and no UI, so you can use it in the browser, in a worker or in Node.

It turns **any list of JSON objects** into a table you can shape, without knowing the structure in advance:

- **Parse** JSON or NDJSON, with precise error positions.
- **Find the rows** inside API responses, such as `data.items`, a map of id → object, or a single object.
- **Infer a schema** that lists every field, its types, its fill rate, its distinct values, and whether it is an array or a map.
- **Describe a view** as a plain, serializable object: columns, filters, sort, group-by, split arrays, aggregates and search.
- **Run the pipeline** in this order: split arrays into rows, filter, sort, group, then hide empty or constant columns.
- **Export** to CSV, TSV, JSON, NDJSON or Markdown, and **share** views as compact URL-safe strings.

```bash
npm install @mdreano/ditto-core
```

## Quick start

```ts
import {
  loadDocument,
  inferSchema,
  createView,
  showOnly,
  toggleUnwind,
  addFilter,
  toggleGroupBy,
  runPipeline,
  cellValue,
  exportRows,
} from '@mdreano/ditto-core';

const text = await (await fetch('/api/orders')).text();

// 1. Parse and pick the rows ({ data: { orders: [...] } } → the orders)
const { rows, roots, root } = loadDocument(text);
// roots: every candidate, e.g. [{ id: 'array:data.orders', count: 3, … }]

// 2. Learn the shape of the data
const schema = inferSchema(rows);

// 3. Describe what to show. Every helper returns a new view.
let view = createView(schema); // top-level fields
view = showOnly(view, [
  ['id'],
  ['customer', 'name'],
  ['items', '[]', 'sku'],
  ['items', '[]', 'qty'],
]);
view = toggleUnwind(view, ['items']); // one row per item
view = addFilter(view, { path: ['status'], op: 'eq', value: 'paid' });
view = toggleGroupBy(view, ['customer', 'name']);

// 4. Compute
const result = runPipeline(rows, view);
for (const row of result.rows) {
  console.log(result.columns.map((column) => cellValue(row, column.path)));
}
// [1, 'Ada', 'A', 2]
// [1, 'Ada', 'B', 1]
// [3, 'Grace', undefined, undefined]

// 5. Export what you see
const csv = exportRows(result.rows, result.columns, 'csv');
```

## Concepts

### Paths

A path is an array of segments. Three segments are reserved:

| Segment             | Meaning                                | Formatted        |
| ------------------- | -------------------------------------- | ---------------- |
| `[]` (`EACH`)       | every element of an array              | `items[].sku`    |
| `{}` (`EACH_VALUE`) | every value of an object used as a map | `labels{}.title` |
| `{key}` (`KEYS`)    | the keys of such an object             | `labels{key}`    |

Every other segment is an object key. A numeric segment also indexes arrays, as in `images.0.url`.

Use `formatPath` (alias `pathId`) and `parsePath` to convert between both forms. `getAt(record, path)` reads a value; a path that goes through `[]` returns an array.

### Rows and roots

`parseDocument(text)` returns `{ doc, format }`. If the text is invalid, it throws a `JsonParseError` with `line` and `column`, even on engines whose messages give no position.

`detectRoots(doc)` ranks every place where rows could live. There are three kinds:

- `array`: an array of objects, at any depth.
- `entries`: an object whose values look alike, such as `{ "u1": {…}, "u2": {…} }`. Each entry becomes `{ $key, …value }`.
- `single`: the document itself.

`extractRows(doc, root)` returns the rows of a root. `loadDocument(text, rootId?)` runs all three steps.

### Schema

`inferSchema(rows, { maxRows?, hints?, … })` returns a tree of `FieldNode`s. Each node records:

- its `kind`: primitive, object, array, map or mixed;
- its JSON types;
- `rowsPresent` and `rowsNonEmpty`;
- `distinct`, `constant` and the `top` values;
- `min` and `max` for numbers.

When an object has many keys that hold the same shape, it is detected as a map (`{}`). Use `setHint(view, fieldId, 'object' | 'map' | null)` to override the detection, and pass `view.hints` to `inferSchema`.

Use `flattenFields`, `findField` and `fieldChildren` to walk the tree. `schemaFingerprint(schema)` identifies a data shape, so an app can restore the last view used for that shape. `schemaSimilarity(a, b)` compares two shapes.

### Views

A `ViewState` is plain JSON. Store it, send it, or put it in a URL:

```ts
interface ViewState {
  version: 1;
  columns: ColumnSpec[]; // { id, path, label?, width?, pinned?, display? }
  filters: Filter[]; // { id, path, op, value?, values?, min?, max?, caseSensitive?, disabled? }
  sort: SortSpec[]; // { path, dir: 'asc' | 'desc' }
  groupBy: string[][];
  aggregates: Record<string, AggregateFn>; // count | distinct | sum | avg | min | max
  unwind: string[][]; // arrays or maps split into one row per element
  search: string;
  hints: Record<string, SchemaHint>;
  options: ViewOptions; // dittoMarks, hideEmpty, hideConstant, density, searchScope
}
```

Every helper is a pure function `(view, …) => view`.

| Area    | Helpers                                                                                                                                                                                                           |
| ------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Columns | `showColumn`, `hideColumn`, `toggleColumn`, `showOnly`, `moveColumn`, `moveGroup`, `resizeColumn`, `pinColumn`, `renameColumn`, `setColumnDisplay`, `expandColumn` / `collapseGroup` (show sub-fields as columns) |
| Filters | `addFilter`, `updateFilter`, `removeFilter`, `clearFilters`, `setValuesFilter`                                                                                                                                    |
| Sort    | `setSort`, `toggleSort(view, path, multi?)`                                                                                                                                                                       |
| Groups  | `setGroupBy`, `toggleGroupBy`, `setAggregate`                                                                                                                                                                     |
| Split   | `toggleUnwind`, `isUnwound`                                                                                                                                                                                       |
| Other   | `setSearch`, `setOption`, `setHint`                                                                                                                                                                               |

Filter operators:

- `in`, `notIn`
- `eq`, `neq`
- `contains`, `notContains`, `regex`
- `gt`, `gte`, `lt`, `lte`, `between`
- `exists`, `missing`, `empty`, `notEmpty`
- `rows`: keep the rows whose ids are in `values`, such as a selection

`normalizeView(input)` repairs any untrusted value, such as an old or hand-edited view, into a valid `ViewState`.

### Pipeline

`runPipeline(records, view)` returns:

- `unwound`: the rows after splitting arrays.
- `rows`: the rows after filters, search and sort.
- `groups`: a `GroupNode` tree.
- `columns`: the displayed columns, pinned columns first.
- `autoHidden`: the columns hidden because they are empty or constant.

Each step is also exported on its own: `toViewRows`, `unwindRows`, `filterRows`, `sortRows`, `groupRows`, `visibleColumns`.

Other helpers:

- `flattenGroups(groups, isExpanded)` turns the tree into display lines for a virtualized list.
- `aggregate(rows, path, fn)` computes a group summary.
- `columnStats(rows, path)` and `facetValues(rows, path)` power filter pickers.

### Export and share

```ts
exportRows(rows, columns, 'csv' | 'tsv' | 'json' | 'ndjson' | 'markdown', {
  mode: 'columns', // or 'records' to export the original objects (JSON / NDJSON)
  header: 'label', // or 'path'
});

const hash = encodeView(view); // compact, URL-safe
const same = decodeView(hash); // normalized ViewState
```

## License

MIT
