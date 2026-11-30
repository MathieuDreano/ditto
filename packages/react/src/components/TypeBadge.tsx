import type { FieldNode } from '@mdreano/ditto-core';
import { cx } from '../utils';

const LABELS: Record<string, { text: string; title: string }> = {
  string: { text: 'Aa', title: 'Text' },
  number: { text: '#', title: 'Number' },
  boolean: { text: '✓', title: 'Boolean' },
  null: { text: '∅', title: 'Always null' },
  object: { text: '{}', title: 'Object' },
  array: { text: '[]', title: 'List' },
  map: { text: 'K:V', title: 'Map (dynamic keys)' },
  mixed: { text: '±', title: 'Mixed types' },
  date: { text: '◷', title: 'Date' },
  url: { text: '↗', title: 'Link' },
  undefined: { text: '·', title: 'Unknown' },
};

export function fieldType(field: FieldNode | undefined): string {
  if (!field) return 'undefined';
  if (field.kind === 'map') return 'map';
  if (field.kind === 'mixed') return 'mixed';
  if (field.kind === 'object') return 'object';
  if (field.kind === 'array') return 'array';
  if (field.format === 'date' || field.format === 'datetime') return 'date';
  if (field.format === 'url') return 'url';
  return field.primaryType;
}

export function TypeBadge({
  field,
  className,
}: {
  field: FieldNode | undefined;
  className?: string;
}) {
  const type = fieldType(field);
  const info = LABELS[type] ?? LABELS.undefined!;
  return (
    <span
      className={cx('dt-type', `dt-type-${type}`, className)}
      title={info.title}
      aria-label={info.title}
    >
      {info.text}
    </span>
  );
}
