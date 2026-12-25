import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { fileURLToPath, URL } from 'node:url';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      // `@` maps onto src/, matching jsconfig.json.
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  server: {
    // Pinned and strict: with several dev servers started over a session, Vite
    // silently increments (5173 -> 5174 -> …), so the browser tab and the server
    // end up on different numbers. strictPort makes it fail loudly instead.
    port: 5178,
    strictPort: true,
  },
  build: {
    target: 'es2020',
    assetsInlineLimit: 4096,
  },
});
