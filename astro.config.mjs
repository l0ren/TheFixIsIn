// @ts-check
import { defineConfig } from 'astro/config';

// On GitHub Pages the workflow sets SITE_URL and BASE_PATH automatically
// (e.g. https://yourname.github.io and /repo-name). Locally both default to root.
export default defineConfig({
  site: process.env.SITE_URL || 'https://www.thefixisin.tech',
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'always',
});
