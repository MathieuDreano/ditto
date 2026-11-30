import { defineProject } from 'vitest/config';

const bench = process.env.DITTO_BENCH === '1';

export default defineProject({
  test: {
    name: 'core',
    environment: 'node',
    include: bench ? ['test/**/*.bench.ts'] : ['test/**/*.test.ts'],
    testTimeout: bench ? 120_000 : 5_000,
  },
});
