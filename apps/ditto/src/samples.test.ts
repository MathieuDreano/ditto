import { detectRoots, extractRows, inferSchema } from '@mdreano/ditto-core';
import { describe, expect, it } from 'vitest';
import { SAMPLES, generateSample, isSampleId } from './samples';

describe('samples', () => {
  it('are deterministic', () => {
    expect(JSON.stringify(generateSample('api'))).toBe(JSON.stringify(generateSample('api')));
    const a = generateSample('products').doc as unknown[];
    const b = generateSample('products').doc as unknown[];
    expect(a[1234]).toEqual(b[1234]);
  });

  it('have the advertised sizes and formats', () => {
    expect((generateSample('products').doc as unknown[]).length).toBe(2000);
    expect(generateSample('orders')).toMatchObject({ format: 'ndjson' });
    expect((generateSample('orders').doc as unknown[]).length).toBe(5000);
    expect((generateSample('events').doc as unknown[]).length).toBe(100_000);
  });

  it('nest the API rows so that the root picker is needed', () => {
    const { doc } = generateSample('api');
    const roots = detectRoots(doc);
    expect(roots[0]?.path).toEqual(['data', 'users']);
    expect(roots.map((root) => root.path.join('.'))).toContain('data.teams');
    expect(extractRows(doc, roots[0]!)).toHaveLength(300);
  });

  it('detect product dictionaries as maps and keep sparse fields', () => {
    const rows = generateSample('products').doc as Record<string, unknown>[];
    const schema = inferSchema(rows);
    const field = (key: string) => schema.root.children.find((child) => child.key === key);
    expect(field('stockByStore')?.kind).toBe('map');
    expect(field('variants')?.kind).toBe('array');
    expect(field('discontinuedAt')?.rowsPresent).toBeLessThan(rows.length / 5);
  });

  it('validates sample ids', () => {
    expect(SAMPLES.every((sample) => isSampleId(sample.id))).toBe(true);
    expect(isSampleId('nope')).toBe(false);
    expect(isSampleId(null)).toBe(false);
  });
});
