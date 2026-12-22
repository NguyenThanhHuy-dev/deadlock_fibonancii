import { getCollection } from 'astro:content';
import type { Lang } from '../i18n';

export const repo = 'https://github.com/NguyenThanhHuy-dev/deadlock_fibonancii';
export const day = (d: Date) => d.toISOString().slice(0, 10);

/** Posts of one language, newest first. */
export async function getPosts(lang: Lang) {
  return (await getCollection('posts', (p) => p.id.startsWith(`${lang}/`)))
    .map((p) => ({ ...p, slug: p.id.slice(lang.length + 1) }))
    .sort((a, b) => +b.data.date - +a.data.date);
}
