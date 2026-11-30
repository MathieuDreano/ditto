import { EACH, EACH_VALUE, KEYS, type Path } from './path';
import type { ColumnSpec } from './view';

export interface HeaderGroupCell {
  kind: 'group';
  key: string;
  /** Common path of the columns below. */
  prefix: string[];
  label: string;
  /** Index of the first column (in the given column order). */
  start: number;
  span: number;
  level: number;
  pinned: boolean;
}

export interface HeaderLeafCell {
  kind: 'leaf';
  key: string;
  column: ColumnSpec;
  label: string;
  start: number;
  level: number;
  /** Number of header levels covered, down to the bottom. */
  levelSpan: number;
  pinned: boolean;
}

export type HeaderCell = HeaderGroupCell | HeaderLeafCell;

export interface HeaderLayout {
  levels: number;
  cells: HeaderCell[];
}

/** Label of a path segment run, e.g. `variants[]`, `names{}`, `a › b`. */
export function segmentsLabel(segments: Path): string {
  let out = '';
  for (const segment of segments) {
    if (segment === EACH || segment === EACH_VALUE) out += segment;
    else if (segment === KEYS) out += out ? ' keys' : 'keys';
    else out += out ? ` › ${segment}` : segment;
  }
  return out;
}

interface TreeGroup {
  kind: 'group';
  segments: string[];
  prefix: string[];
  children: TreeNode[];
}
interface TreeLeaf {
  kind: 'leaf';
  segments: string[];
  column: ColumnSpec;
  index: number;
}
type TreeNode = TreeGroup | TreeLeaf;

function build(
  columns: ReadonlyArray<{ column: ColumnSpec; index: number }>,
  depth: number,
): TreeNode[] {
  const out: TreeNode[] = [];
  let i = 0;
  while (i < columns.length) {
    const entry = columns[i] as { column: ColumnSpec; index: number };
    const path = entry.column.path;
    if (path.length <= depth + 1) {
      out.push({
        kind: 'leaf',
        segments: path.slice(depth),
        column: entry.column,
        index: entry.index,
      });
      i += 1;
      continue;
    }
    const segment = path[depth] as string;
    let j = i + 1;
    while (j < columns.length) {
      const other = (columns[j] as { column: ColumnSpec }).column.path;
      if (other.length <= depth + 1 || other[depth] !== segment) break;
      j += 1;
    }
    const children = build(columns.slice(i, j), depth + 1);
    out.push({ kind: 'group', segments: [segment], prefix: path.slice(0, depth + 1), children });
    i = j;
  }
  return out.map(compress);
}

/** `a > b > (c, d)` becomes `a › b > (c, d)`, a group with a single column becomes that column. */
function compress(node: TreeNode): TreeNode {
  if (node.kind === 'leaf') return node;
  let current: TreeNode = node;
  while (current.kind === 'group' && current.children.length === 1) {
    const child = current.children[0] as TreeNode;
    const segments: string[] = [...current.segments, ...child.segments];
    current = child.kind === 'leaf' ? { ...child, segments } : { ...child, segments };
  }
  return current;
}

function depthOf(nodes: readonly TreeNode[]): number {
  let max = 1;
  for (const node of nodes)
    if (node.kind === 'group') max = Math.max(max, 1 + depthOf(node.children));
  return max;
}

/**
 * Computes multi-level headers: adjacent columns sharing a path prefix get a common group header.
 * Columns must be given in display order; pinned and unpinned columns never share a group.
 */
export function headerLayout(columns: readonly ColumnSpec[]): HeaderLayout {
  const indexed = columns.map((column, index) => ({ column, index }));
  const parts = [
    indexed.filter((entry) => entry.column.pinned),
    indexed.filter((entry) => !entry.column.pinned),
  ];
  const trees = parts.map((part) => {
    // pinned columns must be contiguous for grouping: split into runs of consecutive indexes
    const runs: Array<typeof part> = [];
    for (const entry of part) {
      const run = runs.at(-1);
      if (run && (run.at(-1) as (typeof part)[number]).index === entry.index - 1) run.push(entry);
      else runs.push([entry]);
    }
    return runs.flatMap((run) => build(run, 0));
  });
  const all = trees.flat();
  const levels = depthOf(all);
  const cells: HeaderCell[] = [];
  const emit = (node: TreeNode, level: number): { start: number; span: number } => {
    if (node.kind === 'leaf') {
      cells.push({
        kind: 'leaf',
        key: `leaf:${node.column.id}`,
        column: node.column,
        label: node.column.label ?? segmentsLabel(node.segments),
        start: node.index,
        level,
        levelSpan: levels - level,
        pinned: !!node.column.pinned,
      });
      return { start: node.index, span: 1 };
    }
    const cell: HeaderGroupCell = {
      kind: 'group',
      key: `group:${node.prefix.join('\u0000')}:${level}`,
      prefix: node.prefix,
      label: segmentsLabel(node.segments),
      start: 0,
      span: 0,
      level,
      pinned: false,
    };
    cells.push(cell);
    let start = Infinity;
    let span = 0;
    for (const child of node.children) {
      const range = emit(child, level + 1);
      start = Math.min(start, range.start);
      span += range.span;
    }
    cell.start = start;
    cell.span = span;
    cell.pinned = !!columns[start]?.pinned;
    return { start, span };
  };
  for (const node of all) emit(node, 0);
  return { levels, cells };
}
