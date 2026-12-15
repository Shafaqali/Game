import { defineConfig } from 'vite';

export default defineConfig({
  // GitHub Pages serves this project from /Game/, not the domain root.
  base: './',
  build: {
    assetsDir: 'assets',
    sourcemap: false,
  },
});
