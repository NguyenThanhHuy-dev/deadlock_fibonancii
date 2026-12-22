import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const guides = defineCollection({
  // id = "<lang>/<slug>"
  loader: glob({ pattern: '{en,vi}/*.md', base: './src/content' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    order: z.number(),
    checked: z.coerce.date(),
    sources: z.array(z.object({ name: z.string(), url: z.url() })).min(1),
  }),
});

const posts = defineCollection({
  // id = "<lang>/<slug>". Format: docs/DATA_CONTRACT.md "Phase 3", editing guide: docs/WRITING.md.
  loader: glob({ pattern: '{en,vi}/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    topic: z.enum(['counter', 'guide', 'fact-check']),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    author: z.string(),
    items: z.array(z.string()).default([]),
    heroes: z.array(z.string()).default([]),
    sources: z.array(z.object({ name: z.string(), url: z.url() })).default([]),
  }),
});

export const collections = { guides, posts };
