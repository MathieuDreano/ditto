import {
  segmentsLabel,
  summarize,
  type ColumnSpec,
  type Filter,
  type Path,
} from '@mdreano/ditto-core';

export function pathLabel(path: Path): string {
  return segmentsLabel(path) || '(root)';
}

export function columnLabel(column: Pick<ColumnSpec, 'label' | 'path'>): string {
  return column.label || pathLabel(column.path);
}

export function valueLabel(value: unknown): string {
  if (value === undefined) return '(empty)';
  if (typeof value === 'string') return value === '' ? '""' : value;
  return summarize(value, 60);
}

function list(values: readonly unknown[] = []): string {
  const shown = values.slice(0, 3).map(valueLabel).join(', ');
  return values.length > 3 ? `${shown} +${values.length - 3}` : shown;
}

const RANGE_SYMBOL = { gt: '>', gte: '≥', lt: '<', lte: '≤' } as const;

/** Short human description of a filter, e.g. `status is active, pending`. */
export function describeFilter(filter: Filter): string {
  const field = pathLabel(filter.path);
  switch (filter.op) {
    case 'in':
      return `${field} is ${list(filter.values)}`;
    case 'notIn':
      return `${field} is not ${list(filter.values)}`;
    case 'eq':
      return `${field} = ${valueLabel(filter.value)}`;
    case 'neq':
      return `${field} ≠ ${valueLabel(filter.value)}`;
    case 'contains':
      return `${field} contains "${String(filter.value ?? '')}"`;
    case 'notContains':
      return `${field} excludes "${String(filter.value ?? '')}"`;
    case 'regex':
      return `${field} ~ /${String(filter.value ?? '')}/`;
    case 'gt':
    case 'gte':
    case 'lt':
    case 'lte':
      return `${field} ${RANGE_SYMBOL[filter.op]} ${String(filter.value ?? '')}`;
    case 'between': {
      const hasMin = filter.min !== undefined && filter.min !== '';
      const hasMax = filter.max !== undefined && filter.max !== '';
      if (hasMin && hasMax) return `${field} ${String(filter.min)} – ${String(filter.max)}`;
      if (hasMin) return `${field} ≥ ${String(filter.min)}`;
      if (hasMax) return `${field} ≤ ${String(filter.max)}`;
      return `${field} (any)`;
    }
    case 'exists':
      return `${field} exists`;
    case 'missing':
      return `${field} is missing`;
    case 'empty':
      return `${field} is empty`;
    case 'notEmpty':
      return `${field} has a value`;
    case 'rows':
      return `${filter.values?.length ?? 0} selected rows`;
    default:
      return field;
  }
}
