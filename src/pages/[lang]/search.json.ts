import { getCollection, render } from 'astro:content';
import type { APIRoute } from 'astro';
import heroes from '../../data/heroes.json';
import items from '../../data/items.json';
import events from '../../data/event-items.json';
import { base, navFor } from '../../components/nav';
import { getPosts } from '../../components/posts';
import { langs, ui, type Lang } from '../../i18n';

export const getStaticPaths = () => langs.map((lang) => ({ params: { lang } }));

export const GET: APIRoute = async ({ params }) => {
  const lang = params.lang as Lang;
  const t = ui[lang];
  const guides = await getCollection('guides', (g) => g.id.startsWith(`${lang}/`));
  const headings = new Map(await Promise.all(guides.map(async (g) =>
    [g.id.split('/')[1], `${g.data.title} ${g.data.summary} ${(await render(g)).headings.map((h) => h.text).join(' ')}`] as const)));
  const pages = navFor(lang).flatMap((g) => g.pages)
    .map((p) => ({ n: p.label, t: t.page, u: p.href, k: headings.get(p.key) ?? p.summary }));
  const posts = await Promise.all((await getPosts(lang)).map(async (p) => ({
    n: p.data.title, t: t.post, u: `${base}/${lang}/posts/${p.slug}/`,
    k: `${p.data.summary} ${(await render(p)).headings.map((h) => h.text).join(' ')}`,
  })));
  return Response.json([
    ...heroes.map((h) => ({ n: h.name, t: t.hero, u: `${base}/${lang}/heroes/${h.slug}/`, k: h.abilities.map((a) => a.name).join(' ') })),
    ...[...items, ...events].map((i) => ({ n: i.name, t: t.item, u: `${base}/${lang}/items/#${i.slug}`, k: i.slot })),
    ...pages,
    ...posts,
  ]);
};
