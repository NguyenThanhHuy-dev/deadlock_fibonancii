import { defineConfig } from 'astro/config';
import safeMarkdown from './scripts/safe-markdown.mjs';

export default defineConfig({
  site: 'https://nguyenthanhhuy-dev.github.io',
  base: '/deadlock_fibonancii',
  markdown: { remarkPlugins: [safeMarkdown] },
});
