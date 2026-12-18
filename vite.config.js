import { defineConfig } from 'vite';

export default defineConfig({
  root: './',
  publicDir: 'public',
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    sourcemap: false,
    rollupOptions: {
      input: {
        main: './index.html',
        cv: './cv.html',
      },
    },
  },
  server: {
    port: 5180,
    host: true,
    allowedHosts: true,
  },
  preview: {
    allowedHosts: true,
  },
});
