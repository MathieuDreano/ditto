import { describe, expect, it } from 'vitest';
import { column, exportRows, headerLayout, toViewRows, unwindRows } from '../src';

const cols = (...paths: string[][]) => paths.map((path) => column(path));

describe('headerLayout', () => {
  it('groups adjacent columns sharing a prefix', () => {
    const layout = headerLayout(
      cols(['id'], ['price', 'amount'], ['price', 'currency'], ['meta', 'a', 'b']),
    );
    expect(layout.levels).toBe(2);
    expect(
      layout.cells.map((cell) =>
        cell.kind === 'group'
          ? `G ${cell.label} ${cell.start}+${cell.span}@${cell.level}`
          : `L ${cell.label}@${cell.level}/${cell.levelSpan}`,
      ),
    ).toEqual([
      'L id@0/2',
      'G price 1+2@0',
      'L amount@1/1',
      'L currency@1/1',
      'L meta › a › b@0/2',
    ]);
  });

  it('compresses single-child chains and marks arrays', () => {
    const layout = headerLayout(
      cols(['variants', '[]', 'sku'], ['variants', '[]', 'stock'], ['tags', '[]']),
    );
    expect(layout.cells.filter((cell) => cell.kind === 'group').map((cell) => cell.label)).toEqual([
      'variants[]',
    ]);
    expect(layout.cells.at(-1)?.label).toBe('tags[]');
  });

  it('never groups pinned with unpinned columns', () => {
    const columns = [{ ...column(['a', 'x']), pinned: true }, column(['a', 'y'])];
    expect(headerLayout(columns).cells.every((cell) => cell.kind === 'leaf')).toBe(true);
  });
});

describe('exportRows', () => {
  const rows = toViewRows([
    { name: 'a, "quoted"', tags: ['x', 'y'], nested: { n: 1 } },
    { name: 'multi\nline|pipe', tags: [] },
  ]);
  const columns = cols(['name'], ['tags'], ['nested', 'n']);

  it('exports CSV with escaping', () => {
    expect(exportRows(rows, columns, 'csv')).toBe(
      'name,tags,nested › n\r\n"a, ""quoted""","x, y",1\r\n"multi\nline|pipe",,\r\n',
    );
  });

  it('exports TSV, markdown and JSON', () => {
    expect(exportRows(rows, columns, 'tsv', { header: 'path' }).split('\r\n')[2]).toBe(
      'multi line|pipe\t\t',
    );
    expect(exportRows(rows, columns, 'markdown').split('\n')[3]).toBe(
      '| multi<br>line\\|pipe |  |  |',
    );
    expect(JSON.parse(exportRows(rows, columns, 'json'))).toEqual([
      { name: 'a, "quoted"', tags: ['x', 'y'], 'nested.n': 1 },
      { name: 'multi\nline|pipe', tags: [] },
    ]);
  });

  it('exports unique source records', () => {
    const unwound = unwindRows(rows, [['tags']]);
    expect(exportRows(unwound, columns, 'ndjson', { mode: 'records' }).split('\n')).toHaveLength(2);
  });
});
