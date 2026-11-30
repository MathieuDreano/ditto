# @mdreano/ditto-react

A React component that shows **any list of JSON objects** as a table you can shape. You don't need to know the structure in advance. It is the UI of [Ditto](https://mathieudreano.github.io/ditto/).

- **Fields panel**: shows every field found in the data, with its type and fill rate. Search it, tick fields to show them as columns, and drag them into the table.
- **Hide, reorder, resize, pin and rename** columns. Use **Show sub-fields as columns** to turn an object into one column per field.
- **Split rows** on an array or a map, so each element gets its own row (`items[]`).
- **Group** by one or more fields. Groups are collapsible and show counts and aggregates (sum, avg, min, max, distinct).
- **Filter** with value pickers, ranges and text, and **search** all fields or only the visible ones.
- **Ditto marks** (〃) replace a value repeated from the row above, so changes stand out.
- **Inspector**: shows the full record as a JSON tree. Pick a field there to add it as a column. Select rows to compare them side by side.
- **Export** what you see to CSV, TSV, JSON, NDJSON or Markdown, or copy it.
- **Undo and redo** every change. Open the **command palette** with <kbd>⌘K</kbd>. Navigate the grid with the keyboard.
- Handles 100k rows thanks to virtualization. Supports light and dark themes, and adapts to narrow containers.

```bash
npm install @mdreano/ditto-react @mdreano/ditto-core
```

React 18 or 19 is required as a peer dependency.

## Quick start

```tsx
import { DittoTable } from '@mdreano/ditto-react';
import '@mdreano/ditto-react/styles.css';

export function Orders({ orders }: { orders: unknown[] }) {
  return <DittoTable data={orders} height={600} />;
}
```

By default the component fills the height of its container (`height="100%"`). Give the container a height, or pass `height`.

## Props

| Prop                                            | Type                                             | Description                                                                                                                   |
| ----------------------------------------------- | ------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------- |
| `data`                                          | `unknown[]`                                      | **Required.** The records. Values that are not objects are wrapped as `{ value }`.                                            |
| `schema`                                        | `Schema`                                         | A precomputed schema, for example one inferred in a worker. Inferred from `data` when omitted.                                |
| `defaultView`                                   | `ViewState \| (schema) => ViewState`             | The initial view (uncontrolled). Defaults to the top-level fields.                                                            |
| `view` / `onViewChange`                         | `ViewState` / `(view) => void`                   | Controlled view. `onViewChange` also works in uncontrolled mode.                                                              |
| `storageKey`                                    | `string`                                         | Saves the view in `localStorage` under this key.                                                                              |
| `maxColumns`                                    | `number`                                         | Maximum number of columns in the default view.                                                                                |
| `height`                                        | CSS height                                       | Defaults to `100%`.                                                                                                           |
| `theme`                                         | `'auto' \| 'light' \| 'dark'`                    | `auto` (the default) follows the operating system.                                                                            |
| `toolbarStart` / `toolbarEnd`                   | `ReactNode`                                      | Your own buttons in the toolbar. Use the `dt-btn` class to match the style.                                                   |
| `exportName`                                    | `string`                                         | Base name of exported files.                                                                                                  |
| `globalShortcuts`                               | `boolean`                                        | Listen to shortcuts on the whole page instead of only when focus is inside the table. Use this for full-page apps.            |
| `hideToolbar`, `hideFilterBar`, `hideStatusBar` | `boolean`                                        | Hide parts of the UI.                                                                                                         |
| `onRowClick`                                    | `(record, row) => void`                          | Called when a row is clicked.                                                                                                 |
| `renderCell`                                    | `(value, column, row) => ReactNode \| undefined` | Custom cell content. Return `undefined` to use the default rendering. Cells that show a ditto mark (〃) are not passed to it. |
| `className`, `style`                            |                                                  | Applied to the root element.                                                                                                  |

### Custom cells

```tsx
import { pathId } from '@mdreano/ditto-core';

<DittoTable
  data={issues}
  renderCell={(value, column) =>
    pathId(column.path) === 'state' ? <StatusPill state={String(value)} /> : undefined
  }
/>;
```

### Saving and sharing views

A view is plain JSON. It records the columns, filters, sort, groups, splits and options. Use `storageKey` to keep it in `localStorage`, or store it yourself:

```tsx
import { encodeView, decodeView, type ViewState } from '@mdreano/ditto-core';

const [view, setView] = useState<ViewState>();

<DittoTable data={rows} view={view} onViewChange={setView} />;

// put it in a link
const link = `${location.origin}${location.pathname}#view=${encodeView(view!)}`;
// and read it back
const shared = decodeView(new URLSearchParams(location.hash.slice(1)).get('view')!);
```

Use `normalizeView` and `decodeView` to turn untrusted input into a valid view. Columns that do not exist in the data show up empty, so a view made for one dataset can safely be applied to another.

## Building your own layout

`DittoTable` is the same as `useDitto` + `DittoProvider` + `DittoLayout`. Split them apart to read the table state from your own components, such as a chart of the filtered rows or a row count in your page header:

```tsx
import { DittoLayout, DittoProvider, useDitto, useDittoContext } from '@mdreano/ditto-react';

function Summary() {
  const ditto = useDittoContext();
  return (
    <p>
      {ditto.rows.length} rows, {ditto.selection.size} selected
    </p>
  );
}

function Page({ data }: { data: unknown[] }) {
  const controller = useDitto({ data, storageKey: 'orders' });
  return (
    <DittoProvider controller={controller}>
      <Summary />
      <DittoLayout height="70vh" />
    </DittoProvider>
  );
}
```

The controller exposes the following:

- **State**:
  - `records`, `schema` and `view`.
  - `rows`: the rows after filters, search and sort.
  - `groups` and `items`: the lines to display.
  - `columns`.
- **Updates**: `setView(next)` (accepts a function, and every call can be undone), `undo`, `redo`, `resetView`.
- **UI**:
  - `inspect(row)`.
  - Selection: `selection`, `toggleSelection`, `setSelection`.
  - Groups: `toggleGroup`, `setAllGroups`.
  - `setPanels({ fields, inspector })`, `setPaletteOpen`.

Combine `setView` with the view helpers from `@mdreano/ditto-core`:

```tsx
import { toggleGroupBy, toggleUnwind } from '@mdreano/ditto-core';

controller.setView((view) => toggleGroupBy(view, ['customer', 'country']));
controller.setView((view) => toggleUnwind(view, ['items']));
```

The building blocks are exported too: `Grid`, `Toolbar`, `FilterBar`, `FieldPanel`, `Inspector`, `StatusBar`, `FilterEditor`, `CommandPalette`, `JsonTree`, `CellValue` and `TypeBadge`.

They must be rendered inside a `DittoProvider` and inside an element with the `ditto` class, because every style is scoped to it. `JsonTree` and `CellValue` are the exceptions: they need no provider and can be used on their own.

## Theming

Every rule is scoped under `.ditto`, so the styles never leak into your page. Override the `--dt-*` custom properties to theme it:

```css
.ditto {
  --dt-font: 'Inter', system-ui, sans-serif;
  --dt-font-size: 14px;
  --dt-radius: 4px;
  --dt-accent: #7c3aed;
  --dt-accent-soft: #ede9fe;
}
.ditto[data-theme='dark'] {
  --dt-bg: #0b0b0f;
}
```

The main variables are:

- **Typography and sizes**: `--dt-font`, `--dt-mono`, `--dt-font-size`, `--dt-radius`, `--dt-row-height`, `--dt-header-height`.
- **Surfaces**: `--dt-bg`, `--dt-bg-alt`, `--dt-bg-subtle`, `--dt-bg-raised`, `--dt-hover`, `--dt-group-bg`.
- **Borders**: `--dt-border`, `--dt-border-faint`, `--dt-border-strong`.
- **Text**: `--dt-fg`, `--dt-fg-muted`, `--dt-fg-subtle`.
- **Colors**: `--dt-accent`, `--dt-accent-fg`, `--dt-accent-soft`, `--dt-danger`, `--dt-success`.
- **Value colors**: `--dt-number`, `--dt-null`, and more.

The component uses container queries. Below 820px wide, the side panels become drawers over the grid.

## Keyboard

| Keys                                                                      | Action                                                                 |
| ------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| <kbd>⌘K</kbd> / <kbd>Ctrl K</kbd>                                         | Command palette: every action, field and column                        |
| <kbd>/</kbd> (or <kbd>⌘F</kbd> when focus is inside the table)            | Search rows                                                            |
| <kbd>⌘Z</kbd>, <kbd>⌘⇧Z</kbd> / <kbd>Ctrl Y</kbd>                         | Undo, redo                                                             |
| Arrows, <kbd>Home</kbd>, <kbd>End</kbd>, <kbd>PgUp</kbd>, <kbd>PgDn</kbd> | Move between cells                                                     |
| <kbd>Enter</kbd>                                                          | Inspect the row, or expand or collapse a group                         |
| <kbd>Space</kbd> (with <kbd>Shift</kbd> for a range)                      | Select rows                                                            |
| <kbd>⌘C</kbd>                                                             | Copy the cell                                                          |
| <kbd>Esc</kbd>                                                            | Clear the selection or close a popover                                 |
| Right-click or <kbd>⋯</kbd> on a header                                   | Column menu: sort, filter, group, split, sub-fields, pin, rename, hide |
| Double-click a cell                                                       | Inspect the row                                                        |

## License

MIT
