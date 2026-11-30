<p align="center">
  <img src="./assets/icon.svg" width="72" height="72" alt="" />
</p>

<h1 align="center">Ditto</h1>

<p align="center">
  <strong>Explore any list of JSON objects as a table, and focus on the parts that matter.</strong><br />
  Pick fields, split arrays into rows, group, filter and compare, all without knowing the structure in advance.
</p>

<p align="center">
  <a href="https://mathieudreano.github.io/ditto/"><strong>Open Ditto →</strong></a>
  ·
  <a href="./packages/react">React component</a>
  ·
  <a href="./packages/core">Core engine</a>
</p>

![Ditto showing a product catalog grouped by brand and split on variants](./assets/preview.png)

## Why

API responses, logs and exports are long lists of large, nested JSON objects. A JSON viewer shows one object at a time, and flattening everything into a spreadsheet gives you hundreds of columns. Ditto sits in between. It reads the shape of your data and lets you build a small table with only the fields you care about.

The name comes from the **ditto mark (〃)**. When a value is the same as in the row above, Ditto shows 〃 instead of repeating it, so you see at a glance what changes from one row to the next.

## What you can do

- **Open anything**:
  - Drop a file, paste JSON, open a URL or try a sample.
  - Reads JSON and NDJSON.
  - Finds the rows on its own, even inside `{ "data": { "items": [...] } }` or a map of id → object. You can pick another list if there are several.
- **See the shape**: the fields panel lists every field with its type and fill rate. Search it, tick what you want to see, and hide the rest.
- **Go deeper**: show an object's sub-fields as columns (`price.amount`, `price.currency`), or pick a value in the inspector to add its field as a column.
- **Split rows** on an array or a map, so each element gets its own row. The parent's values turn into 〃.
- **Group** by one or more fields, with counts and aggregates. **Filter** by values, ranges or text, and **search** everything.
- **Compare** selected rows side by side. Use **hide empty** and **hide constant** to remove the noise.
- **Keep your work**:
  - Every change can be undone.
  - The view is saved for this kind of data and restored the next time you open similar data.
  - Share a view with a link. Recent files are kept on your device.
- **Take it with you**: export what you see to CSV, TSV, JSON, NDJSON or Markdown, or copy it.
- **Use the keyboard**: <kbd>⌘K</kbd> opens every action, <kbd>/</kbd> searches, and arrow keys move between cells.
- **Private by design**: Ditto runs entirely in your browser and your data is never uploaded. Install it as an app (PWA) to use it offline.

## Use it in your own site

The table is a React component you can drop into any app:

```bash
npm install @mdreano/ditto-react @mdreano/ditto-core
```

```tsx
import { DittoTable } from '@mdreano/ditto-react';
import '@mdreano/ditto-react/styles.css';

<DittoTable data={orders} height={600} />;
```

See [`packages/react`](./packages/react) for props, custom cells, saved views, theming and building your own layout. The engine has no UI and no dependencies, and also runs in Node or a worker. It is documented in [`packages/core`](./packages/core). [`examples/react-basic`](./examples/react-basic) is a complete example app.

## Repository

| Path                                             | Package                | What it is                                                                                      |
| ------------------------------------------------ | ---------------------- | ----------------------------------------------------------------------------------------------- |
| [`packages/core`](./packages/core)               | `@mdreano/ditto-core`  | Parsing, row detection, schema inference, views, pipeline, export. TypeScript, no dependencies. |
| [`packages/react`](./packages/react)             | `@mdreano/ditto-react` | The `DittoTable` component and its building blocks.                                             |
| [`apps/ditto`](./apps/ditto)                     | private                | The Ditto web app, deployed to GitHub Pages.                                                    |
| [`examples/react-basic`](./examples/react-basic) | private                | A minimal app that uses the library.                                                            |

### Develop

Node 20 or later is required.

```bash
npm install
npm run dev          # the app on http://localhost:5173/ditto/
npm test             # unit tests (core, react, app)
npm run test:e2e     # Playwright tests of the app
npm run lint
npm run typecheck
npm run build        # packages, then the app
npm run bench        # performance of the core on 100k rows
```

The app and the tests read the packages' sources directly, so you don't need to build the packages while developing.

To run the example:

```bash
npm run build:packages && npm run dev -w examples/react-basic
```

### Release

The packages are versioned with [Changesets](https://github.com/changesets/changesets):

1. Run `npm run changeset` in your pull request to describe the change.
2. On `main`, the release workflow opens a "Version packages" pull request.
3. Merging that pull request publishes `@mdreano/ditto-core` and `@mdreano/ditto-react` to npm. This needs an `NPM_TOKEN` repository secret.

Every push to `main` deploys the app to GitHub Pages. In the repository settings, set Pages → Source to "GitHub Actions".

## License

[MIT](./LICENSE). Maintained by [Mathieu Dreano](https://github.com/MathieuDreano).
