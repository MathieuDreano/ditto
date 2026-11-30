import { fileURLToPath } from 'node:url';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';
import { defineConfig } from 'vitest/config';

const source = (path: string) => fileURLToPath(new URL(path, import.meta.url));

// The app compiles the packages from source: no need to build them first.
const alias = [
  {
    find: /^@mdreano\/ditto-react\/styles\.css$/,
    replacement: source('../../packages/react/src/styles.css'),
  },
  { find: /^@mdreano\/ditto-react$/, replacement: source('../../packages/react/src/index.ts') },
  { find: /^@mdreano\/ditto-core$/, replacement: source('../../packages/core/src/index.ts') },
];

export default defineConfig({
  // GitHub Pages serves the app from /ditto/. Override with DITTO_BASE=/ for other hosts.
  base: process.env.DITTO_BASE ?? '/ditto/',
  resolve: { alias },
  worker: { format: 'es' },
  build: { target: 'es2022', sourcemap: true },
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      injectRegister: 'auto',
      includeAssets: ['favicon.png', 'icons/icon.svg'],
      manifest: {
        name: 'Ditto — JSON table explorer',
        short_name: 'Ditto',
        description:
          'Explore any list of JSON objects as a table: pick fields, split arrays, group, filter and compare. Data stays on your device.',
        theme_color: '#2f6feb',
        background_color: '#ffffff',
        display: 'standalone',
        start_url: '.',
        scope: '.',
        icons: [
          { src: 'icons/64x64.png', sizes: '64x64', type: 'image/png' },
          { src: 'icons/128x128.png', sizes: '128x128', type: 'image/png' },
          { src: 'icons/256x256.png', sizes: '256x256', type: 'image/png' },
          { src: 'icons/512x512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
          { src: 'icons/icon.svg', sizes: 'any', type: 'image/svg+xml' },
        ],
        file_handlers: [
          {
            action: '.',
            accept: {
              'application/json': ['.json'],
              'application/x-ndjson': ['.ndjson', '.jsonl'],
            },
          },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,woff2}'],
        maximumFileSizeToCacheInBytes: 5 * 1024 * 1024,
      },
    }),
  ],
  test: {
    name: 'app',
    environment: 'node',
    include: ['src/**/*.test.ts'],
  },
});
