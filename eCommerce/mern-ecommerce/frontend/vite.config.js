import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    // Any request the dev server can't resolve itself (i.e. starts with
    // /api) gets forwarded to the Express server. This means your React
    // code can call fetch('/api/products') without hardcoding a host,
    // and there's no CORS issue in dev since the browser only ever
    // talks to port 3000.
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
      },
    },
  },
});
