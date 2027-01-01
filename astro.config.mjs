import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://www.sharjeelshaikh.dev',
  integrations: [react(), sitemap()],
  server: { port: 5173 },
  markdown: { shikiConfig: { theme: 'github-dark' } },
});
