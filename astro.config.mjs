import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://hassan-engenharia.com',
  trailingSlash: 'never',
  build: {
    inlineStylesheets: 'auto',
  },
  vite: {
    css: {
      preprocessorOptions: {
        css: {
          charset: false,
        },
      },
    },
  },
});