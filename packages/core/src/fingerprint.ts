import { flattenFields, type Schema } from './schema';
import { EACH, EACH_VALUE } from './path';
import { hashString } from './value';

/**
 * Identifies the "shape" of a dataset, to restore saved views on files with the same structure.
 * Uses the fields present in at least half of the rows, up to two levels deep.
 */
export function schemaFingerprint(schema: Schema): string {
  const rows = Math.max(1, schema.scannedRows);
  const ids = flattenFields(schema)
    .filter((field) => {
      const depth = field.path.filter(
        (segment) => segment !== EACH && segment !== EACH_VALUE,
      ).length;
      return depth <= 2 && field.rowsPresent / rows >= 0.5 && !field.path.includes(EACH_VALUE);
    })
    .map((field) => field.id)
    .sort();
  return hashString(ids.join('\n')).toString(36);
}

/** Fraction of fingerprint fields shared by two schemas (0..1), to suggest views from similar files. */
export function schemaSimilarity(a: Schema, b: Schema): number {
  const keys = (schema: Schema) =>
    new Set(
      flattenFields(schema)
        .filter((field) => field.path.length <= 2)
        .map((field) => field.id),
    );
  const x = keys(a);
  const y = keys(b);
  if (x.size === 0 && y.size === 0) return 1;
  let shared = 0;
  for (const key of x) if (y.has(key)) shared += 1;
  return shared / (x.size + y.size - shared);
}
