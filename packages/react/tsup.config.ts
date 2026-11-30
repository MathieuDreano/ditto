import { copyFile } from 'node:fs/promises';
import { defineConfig } from 'tsup';

export default defineConfig({
  entry: ['src/index.ts'],
  format: ['esm', 'cjs'],
  dts: true,
  sourcemap: true,
  clean: true,
  target: 'es2022',
  tsconfig: 'tsconfig.build.json',
  external: [
    'react',
    'react-dom',
    'react/jsx-runtime',
    '@mdreano/ditto-core',
    '@tanstack/react-virtual',
  ],
  async onSuccess() {
    await copyFile('src/styles.css', 'dist/styles.css');
  },
});
