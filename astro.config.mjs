// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://aiclinic.nz',
  integrations: [sitemap({ filter: (page) => !page.includes('/admin') })],
  devToolbar: { enabled: false },
  build: { format: 'directory' },
});
