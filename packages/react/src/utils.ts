import {
  EACH,
  EACH_VALUE,
  findField,
  isPlainObject,
  type FieldNode,
  type JsonRow,
  type Schema,
} from '@mdreano/ditto-core';
import type { ColumnSpec } from '@mdreano/ditto-core';

export function cx(...names: Array<string | false | null | undefined>): string {
  return names.filter(Boolean).join(' ');
}

/** Rows must be objects: anything else is wrapped as `{ value }`. */
export function normalizeRecords(data: readonly unknown[]): JsonRow[] {
  let allObjects = true;
  for (const item of data) {
    if (!isPlainObject(item)) {
      allObjects = false;
      break;
    }
  }
  if (allObjects) return data as JsonRow[];
  return data.map((item) => (isPlainObject(item) ? item : { value: item }));
}

const CHAR = 7.2;

/** A reasonable initial width for a column, from its statistics. */
export function defaultWidth(field: FieldNode | undefined, label: string): number {
  // Label plus the type badge, menu button and padding.
  const header = Math.min(label.length * 8 + 76, 260);
  if (!field) return Math.max(120, header);
  let content: number;
  if (field.kind === 'object' || field.kind === 'map') content = 200;
  else if (field.kind === 'array') content = field.item?.kind === 'primitive' ? 200 : 140;
  else if (field.primaryType === 'number')
    content = Math.max(60, String(field.max ?? 0).length * CHAR + 24);
  else if (field.primaryType === 'boolean') content = 70;
  else if (field.format === 'datetime') content = 190;
  else if (field.format === 'date') content = 110;
  else if (field.format === 'uuid') content = 280;
  else content = Math.min(Math.max((field.avgLength ?? 8) * CHAR * 1.15 + 24, 80), 340);
  return Math.round(Math.min(Math.max(content, header, 64), 420));
}

export function columnWidth(spec: ColumnSpec, schema: Schema, label: string): number {
  return spec.width ?? defaultWidth(findField(schema, spec.path), label);
}

/** Arrays / maps crossed by a path that can be unwound (`a[].b[].c` → `a`, `a[].b`). */
export function unwindTargets(path: readonly string[], schema: Schema): string[][] {
  const out: string[][] = [];
  path.forEach((segment, i) => {
    if ((segment === EACH || segment === EACH_VALUE) && i > 0) out.push(path.slice(0, i));
  });
  const field = findField(schema, path);
  if (field && (field.kind === 'array' || field.kind === 'map')) out.push([...path]);
  return out;
}

/** Subsequence fuzzy match; higher is better, -1 means no match. */
export function fuzzyScore(query: string, text: string): number {
  if (!query) return 0;
  const q = query.toLowerCase();
  const t = text.toLowerCase();
  const direct = t.indexOf(q);
  if (direct >= 0) return 1000 - direct - t.length * 0.01;
  let score = 0;
  let ti = 0;
  let streak = 0;
  for (const char of q) {
    if (char === ' ') continue;
    const found = t.indexOf(char, ti);
    if (found < 0) return -1;
    streak = found === ti ? streak + 1 : 0;
    score += 10 + streak * 5 - (found - ti);
    ti = found + 1;
  }
  return score;
}

export function downloadText(text: string, filename: string, mime: string) {
  const blob = new Blob([text], { type: `${mime};charset=utf-8` });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

export const formatCount = (n: number) => n.toLocaleString('en-US');

export function percent(part: number, total: number): string {
  if (total === 0) return '0%';
  const value = (part / total) * 100;
  if (value > 0 && value < 1) return '<1%';
  if (value < 100 && value > 99) return '>99%';
  return `${Math.round(value)}%`;
}

/** A zero-size rectangle at a pointer position, used to anchor context menus. */
export function pointRect(x: number, y: number): DOMRect {
  return {
    left: x,
    right: x,
    top: y,
    bottom: y,
    x,
    y,
    width: 0,
    height: 0,
    toJSON: () => ({}),
  } as DOMRect;
}

export function isTextInput(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  if (target.isContentEditable) return true;
  const tag = target.tagName;
  if (tag === 'TEXTAREA' || tag === 'SELECT') return true;
  if (tag !== 'INPUT') return false;
  const type = (target as HTMLInputElement).type;
  return !['checkbox', 'radio', 'button', 'range', 'color', 'submit'].includes(type);
}

export function formatNumber(value: number): string {
  if (Number.isInteger(value)) return String(value);
  return Math.abs(value) >= 100 ? value.toFixed(1) : String(Number(value.toPrecision(4)));
}
