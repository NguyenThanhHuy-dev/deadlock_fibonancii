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

export const collections = { guides };
