import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { fileURLToPath, URL } from 'node:url';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  server: {
    port: 5173,
    // The untouched legacy site stays readable in dev at /legacy/index.html for A/B checks.
    fs: { allow: ['.'] },
  },
  build: {
    target: 'es2020',
    assetsInlineLimit: 4096,
  },
});
