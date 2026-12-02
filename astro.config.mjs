// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import yaml from '@rollup/plugin-yaml';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  // The live address. Used for the sitemap.
  site: 'https://yuzutofu.vercel.app',
  integrations: [sitemap()],
  // Static output — builds to /dist for Cloudflare Pages. No adapter needed yet.
  // Old routes, kept so existing links still land on the current page.
  // Static output has no adapter, so each entry becomes an HTML redirect page.
  // The artist page moved from /producer to /yuzu. /artist is the older alias.
  redirects: {
    '/music': '/teacher',
    '/artist': '/yuzu',
    '/producer': '/yuzu',
  },
  vite: {
    // yaml(): lets modules import the editable files in /content.
    plugins: [tailwindcss(), yaml()],
  },
});
