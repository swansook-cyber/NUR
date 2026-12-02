import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://nur.velalab.net',
  output: 'static',
  integrations: [sitemap()],
  build: { format: 'directory' },
  vite: { build: { sourcemap: false } },
});
