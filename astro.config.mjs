
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://nether-sx2.github.io',
  base: '/apk',
  integrations: [sitemap()]
});
