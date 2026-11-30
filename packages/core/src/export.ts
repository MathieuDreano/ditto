import { cellValue, type ViewRow } from './pipeline';
import { segmentsLabel } from './layout';
import { toText } from './value';
import type { ColumnSpec } from './view';

export type ExportFormat = 'csv' | 'tsv' | 'json' | 'ndjson' | 'markdown';

export interface ExportOptions {
  /**
   * `columns` (default) exports the visible columns only, keyed by column id;
   * `records` exports the full source records (deduplicated when unwound).
   */
  mode?: 'columns' | 'records';
  /** Header text for tabular formats. Defaults to the column label or path. */
  header?: 'label' | 'path';
}

function headerOf(column: ColumnSpec, header: ExportOptions['header']): string {
  if (header === 'path') return column.id;
  return column.label ?? segmentsLabel(column.path);
}

function csvCell(text: string, separator: string): string {
  if (separator === '\t') return text.replace(/[\t\r\n]+/g, ' ');
  return /[",\r\n]/.test(text) || text.startsWith(' ') || text.endsWith(' ')
    ? `"${text.replace(/"/g, '""')}"`
    : text;
}

function markdownCell(text: string): string {
  return text.replace(/\|/g, '\\|').replace(/\r?\n/g, '<br>');
}

/** Returns the rows as a file content in the requested format. */
export function exportRows(
  rows: readonly ViewRow[],
  columns: readonly ColumnSpec[],
  format: ExportFormat,
  options: ExportOptions = {},
): string {
  if (options.mode === 'records' && (format === 'json' || format === 'ndjson')) {
    const seen = new Set<number>();
    const records = rows
      .filter((row) => !seen.has(row.index) && seen.add(row.index))
      .map((row) => row.data);
    return format === 'json'
      ? `${JSON.stringify(records, null, 2)}\n`
      : records.map((r) => JSON.stringify(r)).join('\n');
  }
  switch (format) {
    case 'json':
    case 'ndjson': {
      const objects = rows.map((row) => {
        const out: Record<string, unknown> = {};
        for (const column of columns) {
          const value = cellValue(row, column.path);
          if (value !== undefined) out[column.label ?? column.id] = value;
        }
        return out;
      });
      return format === 'json'
        ? `${JSON.stringify(objects, null, 2)}\n`
        : objects.map((object) => JSON.stringify(object)).join('\n');
    }
    case 'csv':
    case 'tsv': {
      const separator = format === 'csv' ? ',' : '\t';
      const lines = [
        columns
          .map((column) => csvCell(headerOf(column, options.header), separator))
          .join(separator),
      ];
      for (const row of rows) {
        lines.push(
          columns
            .map((column) => csvCell(toText(cellValue(row, column.path)), separator))
            .join(separator),
        );
      }
      return `${lines.join('\r\n')}\r\n`;
    }
    case 'markdown': {
      const head = columns.map((column) => markdownCell(headerOf(column, options.header)));
      const lines = [`| ${head.join(' | ')} |`, `| ${head.map(() => '---').join(' | ')} |`];
      for (const row of rows) {
        lines.push(
          `| ${columns.map((column) => markdownCell(toText(cellValue(row, column.path)))).join(' | ')} |`,
        );
      }
      return `${lines.join('\n')}\n`;
    }
    default:
      throw new Error(`Unknown export format: ${String(format)}`);
  }
}

export const EXPORT_MIME: Record<ExportFormat, string> = {
  csv: 'text/csv',
  tsv: 'text/tab-separated-values',
  json: 'application/json',
  ndjson: 'application/x-ndjson',
  markdown: 'text/markdown',
};

export const EXPORT_EXTENSION: Record<ExportFormat, string> = {
  csv: 'csv',
  tsv: 'tsv',
  json: 'json',
  ndjson: 'ndjson',
  markdown: 'md',
};
