import { defineConfig } from 'vite';

// Relativa sökvägar gör att bygget fungerar på GitHub Pages under /repo-namn/.
export default defineConfig({
  base: './',
});
