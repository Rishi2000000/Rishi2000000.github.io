import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://Rishi2000000.github.io',
  output: 'static',
  build: {
    format: 'file',
    assets: '_astro',
  },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/demos/'),
      serialize(item) {
        if (item.url === 'https://Rishi2000000.github.io/links') {
          item.url = 'https://Rishi2000000.github.io/links.html';
        }
        return item;
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
