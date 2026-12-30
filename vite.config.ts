import react from '@vitejs/plugin-react';
import { type UserConfig } from 'vite';
import { defineConfig, type ConfigEnv } from 'vitest/config';
import { visualizer } from 'rollup-plugin-visualizer';
import path from 'node:path';

// https://vite.dev/config/
export default defineConfig(({ mode }: ConfigEnv): UserConfig => {
  const shouldAnalyze = process.env.ANALYZE === 'true';
  return {
    plugins: [
      react(),
      shouldAnalyze &&
        visualizer({
          filename: 'dist/stats.html',
          gzipSize: true,
          brotliSize: true,
          open: false,
        }),
    ].filter(Boolean),
    resolve: {
      alias:
        mode === 'production'
          ? {
              'react-router/dom': path.resolve(
                __dirname,
                'node_modules/react-router/dist/production/dom-export.mjs',
              ),
              'react-router': path.resolve(
                __dirname,
                'node_modules/react-router/dist/production/index.mjs',
              ),
            }
          : {},
    },

    test: {
      globals: true,
      environment: 'jsdom',
      setupFiles: './tests/setup.ts',
    },
  };
});
