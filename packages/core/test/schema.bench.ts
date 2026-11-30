import { describe, expect, it } from 'vitest';
import { emptyView, inferSchema, runPipeline, type ViewState } from '../src';

const locales = ['fr', 'en', 'de', 'es', 'it', 'nl', 'pt'];
const rows = Array.from({ length: 100_000 }, (_, i) => ({
  id: i,
  name: `Product ${i}`,
  category: `cat-${i % 50}`,
  price: { amount: (i % 997) / 10, currency: i % 3 ? 'EUR' : 'USD' },
  tags: i % 2 ? ['a', 'b', `t${i % 13}`] : [],
  labels: Object.fromEntries(locales.slice(0, 2 + (i % 5)).map((l) => [l, { title: `${l}-${i}` }])),
  variants: Array.from({ length: i % 4 }, (_, v) => ({ sku: `S${i}-${v}`, stock: v })),
}));

const view: ViewState = {
  ...emptyView(),
  columns: [
    { id: 'name', path: ['name'] },
    { id: 'category', path: ['category'] },
  ],
  filters: [{ id: 'f1', path: ['tags'], op: 'in', values: ['a'] }],
  sort: [{ path: ['price', 'amount'], dir: 'desc' }],
  groupBy: [['category']],
  search: 'product 9',
  unwind: [['variants']],
};

function time(label: string, run: () => unknown, iterations = 3): number {
  run();
  const durations: number[] = [];
  for (let i = 0; i < iterations; i += 1) {
    const start = performance.now();
    run();
    durations.push(performance.now() - start);
  }
  const best = Math.min(...durations);
  console.log(`${label}: ${best.toFixed(0)} ms (best of ${iterations})`);
  return best;
}

describe('100k rows', () => {
  it('inferSchema', () => {
    expect(time('inferSchema', () => inferSchema(rows))).toBeLessThan(5_000);
  });
  it('runPipeline', () => {
    expect(
      time('runPipeline (unwind + filter + search + sort + group)', () => runPipeline(rows, view)),
    ).toBeLessThan(5_000);
  });
});
