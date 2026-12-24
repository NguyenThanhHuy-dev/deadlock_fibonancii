import { defineConfig } from 'astro/config';
import safeMarkdown from './scripts/safe-markdown.mjs';

export default defineConfig({
  site: 'https://deadlockguide.pages.dev',
  markdown: { remarkPlugins: [safeMarkdown] },
});
