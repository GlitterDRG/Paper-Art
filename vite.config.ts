import { defineConfig } from 'vite';

// Relative base path ensures assets work on GitHub Pages subpaths (/paper-art/)
// as well as offline local copies for the defense presentation.
export default defineConfig({
  base: './',
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
  },
});
