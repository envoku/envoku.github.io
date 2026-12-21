import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://envoku.github.io',
  output: 'static',
  build: {
    inlineStylesheets: 'always',
  },
});
