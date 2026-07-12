import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: './',
  plugins: [react()],
  server: {
    host: '127.0.0.1',
    port: 5202,
    strictPort: true,
  },
  preview: {
    host: '127.0.0.1',
    port: 5202,
    strictPort: true,
  },
  build: {
    target: 'es2020',
    sourcemap: false,
  },
});
