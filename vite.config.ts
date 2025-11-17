import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react-swc';
import { sentryVitePlugin } from '@sentry/vite-plugin';
import { visualizer } from 'rollup-plugin-visualizer';

export default defineConfig(({ mode }) => ({
  plugins: [
    react(),
    sentryVitePlugin({
      org: process.env.SENTRY_ORG || 'your-org',
      project: process.env.SENTRY_PROJECT || 'grid-app',
      authToken: process.env.SENTRY_AUTH_TOKEN || undefined,
      disable: !process.env.VITE_SENTRY_DSN
    }),
    mode === 'analyze'
      ? visualizer({
          filename: 'dist/bundle-analysis.html',
          template: 'treemap'
        })
      : null
  ].filter(Boolean),
  build: {
    sourcemap: true
  }
}));
