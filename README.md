# Deadlock Guide

Small bilingual (en/vi) Deadlock guide, built with Astro and deployed to Cloudflare Pages (https://deadlockguide.pages.dev).

```bash
npm install
npm run dev            # local preview
npm run build && npm test
```

Guides live in `src/content/{en,vi}/`. Both languages need the same file names.
Posts live in `src/content/posts/{en,vi}/`. How to add, edit or delete one (Vietnamese): [docs/WRITING.md](docs/WRITING.md).

Deploy: push to `main`. In the repository settings, set Pages > Source to "GitHub Actions" once.

Content is adapted mainly from the [Deadlock Wiki](https://deadlock.wiki) and shared under CC BY-NC-SA 4.0.
Unofficial fan project, not affiliated with Valve.
