import {
  detectFormat,
  isPlainObject,
  isPrimitive,
  summarize,
  truncate,
  type DisplayMode,
} from '@mdreano/ditto-core';
import type { ReactNode } from 'react';

const MAX_CHIPS = 12;

/** Compact one-line preview: `key: value · key: value`, nested values summarized. */
export function preview(value: unknown, maxLength = 120): string {
  if (isPlainObject(value)) {
    const parts: string[] = [];
    let length = 0;
    for (const [key, item] of Object.entries(value)) {
      const text = `${key}: ${isPrimitive(item) ? JSON.stringify(item) : summarize(item, 30)}`;
      parts.push(text);
      length += text.length + 3;
      if (length > maxLength) break;
    }
    return truncate(parts.join(' · '), maxLength);
  }
  return summarize(value, maxLength);
}

function Chips({ values }: { values: readonly unknown[] }) {
  const shown = values.slice(0, MAX_CHIPS);
  return (
    <span className="dt-chips">
      {shown.map((value, i) => (
        <span key={i} className="dt-chip">
          {value === null ? 'null' : String(value)}
        </span>
      ))}
      {values.length > shown.length && (
        <span className="dt-chip dt-chip-more">+{values.length - shown.length}</span>
      )}
    </span>
  );
}

function Primitive({ value }: { value: string | number | boolean | null }): ReactNode {
  if (value === null) return <span className="dt-null">null</span>;
  if (typeof value === 'boolean')
    return (
      <span className={value ? 'dt-bool dt-true' : 'dt-bool dt-false'}>
        {value ? '✓ true' : '✗ false'}
      </span>
    );
  if (typeof value === 'number') return <span className="dt-number">{String(value)}</span>;
  if (value === '') return <span className="dt-null">""</span>;
  const format = detectFormat(value);
  if (format === 'url')
    return (
      <a
        className="dt-link"
        href={value}
        target="_blank"
        rel="noreferrer noopener"
        onClick={(event) => event.stopPropagation()}
      >
        {value}
      </a>
    );
  if (format === 'color')
    return (
      <span className="dt-color">
        <span className="dt-swatch" style={{ background: value }} />
        {value}
      </span>
    );
  return <span className="dt-string">{value}</span>;
}

/** Renders a JSON value in a single table cell. */
export function CellValue({
  value,
  display = 'auto',
}: {
  value: unknown;
  display?: DisplayMode;
}): ReactNode {
  if (value === undefined) return null;
  if (isPrimitive(value)) return <Primitive value={value} />;
  if (Array.isArray(value)) {
    if (value.length === 0) return <span className="dt-null">[]</span>;
    if (display === 'json') return <span className="dt-json">{summarize(value, 200)}</span>;
    if (display === 'count') return <span className="dt-count">{value.length} items</span>;
    if (value.every(isPrimitive)) return <Chips values={value} />;
    if (display === 'chips') return <Chips values={value.map((item) => preview(item, 40))} />;
    return (
      <span className="dt-collection">
        <span className="dt-count">{value.length} ×</span>{' '}
        <span className="dt-json">{preview(value[0], 160)}</span>
      </span>
    );
  }
  if (isPlainObject(value)) {
    const keys = Object.keys(value);
    if (keys.length === 0) return <span className="dt-null">{'{}'}</span>;
    if (display === 'count') return <span className="dt-count">{keys.length} keys</span>;
    if (display === 'chips') return <Chips values={keys} />;
    return <span className="dt-json">{preview(value, 200)}</span>;
  }
  return <span>{String(value)}</span>;
}

/** Plain text of a value, for tooltips and the clipboard. */
export function valueTitle(value: unknown): string | undefined {
  if (value === undefined) return undefined;
  if (typeof value === 'string') return value.length > 40 ? value : undefined;
  if (isPrimitive(value)) return undefined;
  return summarize(value, 600);
}
