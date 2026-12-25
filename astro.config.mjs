import { defineConfig } from 'astro/config';
import { writeFile } from 'node:fs/promises';
import safeMarkdown from './scripts/safe-markdown.mjs';
import { localImages, localImagesPlugin } from './scripts/local-images.mjs';

const site = 'https://deadlock.nguyenthanhhuy.online';
const sitemap = {
  name: 'sitemap',
  hooks: {
    'astro:build:done': async ({ dir, pages }) => {
      // Only language pages: the root only redirects, 404 must not be listed and items/details/ is a fragment.
      const urls = pages.map((p) => p.pathname).filter((p) => /^(en|vi)\//.test(p) && !p.endsWith('/details/')).sort();
      await writeFile(new URL('sitemap.xml', dir), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((p) => `<url><loc>${site}/${p}</loc></url>`).join('\n')}\n</urlset>\n`);
    },
  },
};

export default defineConfig({
  site,
  integrations: [sitemap, localImages],
  vite: { plugins: [localImagesPlugin] },
  markdown: { remarkPlugins: [safeMarkdown] },
});
