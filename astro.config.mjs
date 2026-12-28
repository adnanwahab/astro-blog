import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://adnanwahab.github.io',
  base: '/astro-blog',
  trailingSlash: 'always',
  build: { inlineStylesheets: 'auto' },
  devToolbar: { enabled: false },
});
