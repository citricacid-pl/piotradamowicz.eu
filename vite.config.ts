/// <reference types="vitest/config" />
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import contact from './vite-plugins/contact.ts';
import markdown from './vite-plugins/markdown.ts';

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [markdown(), contact(), react()],
  server: {
    port: 3000,
  },
  build: isSsrBuild
    // Used only by scripts/prerender.mjs, never uploaded.
    ? { outDir: 'node_modules/.prerender', emptyOutDir: true, copyPublicDir: false }
    // Keep CRA's output folder, so deployment (SFTP upload, server/heroku.cjs) stays the same.
    : { outDir: 'build', manifest: 'manifest.vite.json' },
  // Node loads styled-components as CommonJS, without a working default export.
  ssr: { noExternal: ['styled-components'] },
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/setupTests.ts'],
  },
}));
