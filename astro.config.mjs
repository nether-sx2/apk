
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://YOUR-USERNAME.github.io',
  base: '/nethersx2-website',
  integrations: [sitemap()]
});
