import {
  JsonParseError,
  detectRoots,
  extractRows,
  formatPath,
  inferSchema,
  parseDocument,
  schemaFingerprint,
  type DocumentFormat,
  type JsonRow,
  type RootCandidate,
  type Schema,
} from '@mdreano/ditto-core';

/** Everything the app needs to show a document. Produced in the worker. */
export interface Dataset {
  format: DocumentFormat;
  roots: RootCandidate[];
  root: RootCandidate;
  rows: JsonRow[];
  schema: Schema;
  fingerprint: string;
}

export interface LoadError {
  message: string;
  line?: number;
  column?: number;
}

/** Detects roots, extracts rows of the chosen (or best) root and infers their schema. */
export function processDocument(doc: unknown, format: DocumentFormat, rootId?: string): Dataset {
  const roots = detectRoots(doc);
  const root = roots.find((candidate) => candidate.id === rootId) ?? roots[0];
  if (!root) throw new Error('This document is empty.');
  const rows = extractRows(doc, root);
  const schema = inferSchema(rows);
  return {
    format,
    roots,
    root,
    rows,
    schema,
    fingerprint: `${root.id}|${schemaFingerprint(schema)}`,
  };
}

export function processText(text: string, rootId?: string): { doc: unknown; dataset: Dataset } {
  if (!text.trim()) throw new Error('This file is empty.');
  const { doc, format } = parseDocument(text);
  return { doc, dataset: processDocument(doc, format, rootId) };
}

export function toLoadError(error: unknown): LoadError {
  if (error instanceof JsonParseError) {
    return { message: error.message, line: error.line, column: error.column };
  }
  return { message: error instanceof Error ? error.message : String(error) };
}

/** Human label of a root candidate, e.g. `data.users · 300 rows`. */
export function rootLabel(root: RootCandidate): string {
  const where = root.path.length ? formatPath(root.path) : 'document';
  const count = `${root.count.toLocaleString('en')} ${root.count === 1 ? 'row' : 'rows'}`;
  if (root.kind === 'single') return `${where} (single object)`;
  if (root.kind === 'entries') return `${where} entries · ${count}`;
  return `${where} · ${count}`;
}

/** Roots offered in the picker: lists of objects first (as detected), then the rest, capped. */
export function pickerRoots(roots: readonly RootCandidate[], limit = 40): RootCandidate[] {
  const objects = roots.filter((root) => root.objectRatio >= 0.5);
  const others = roots.filter((root) => root.objectRatio < 0.5);
  return [...objects, ...others].slice(0, limit);
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  const units = ['KB', 'MB', 'GB'];
  let value = bytes / 1024;
  let unit = 0;
  while (value >= 1024 && unit < units.length - 1) {
    value /= 1024;
    unit += 1;
  }
  return `${value.toFixed(value < 10 ? 1 : 0)} ${units[unit]}`;
}

/** File name without extension, for exports. */
export function baseName(name: string): string {
  return name.replace(/\.(json|ndjson|jsonl)(\.gz)?$/i, '').replace(/[^\w.-]+/g, '-') || 'ditto';
}

/** Friendly name of a URL source, e.g. `users.json` or `api.example.com`. */
export function nameFromUrl(url: string): string {
  try {
    const parsed = new URL(url);
    const last = parsed.pathname.split('/').filter(Boolean).at(-1);
    return last ? decodeURIComponent(last) : parsed.hostname;
  } catch {
    return url;
  }
}
