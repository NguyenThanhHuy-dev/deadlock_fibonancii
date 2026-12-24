import { ui, type Lang } from '../i18n';

export const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Site sections, in menu order. `key` is both the URL segment and the ui label. */
export const groups = [
  { key: 'learn', pages: [['basics', 'book'], ['macro', 'article'], ['timings', 'clock'], ['map', 'map']] },
  { key: 'reference', pages: [['heroes', 'heroes'], ['items', 'items'], ['tiers', 'tiers'], ['tracker', 'search']] },
  { key: 'updates', pages: [['patches', 'patch'], ['posts', 'article']] },
] as const;

export function navFor(lang: Lang) {
  const t = ui[lang];
  return groups.map((g) => ({
    key: g.key,
    label: t[g.key],
    pages: g.pages.map(([key, icon]) => ({
      key, icon, label: t[key], summary: t[`${key}Summary`], href: `${base}/${lang}/${key}/`,
    })),
  }));
}

/** Top bar order: what players look up mid-match comes first. The first four are also the phone's bottom bar. */
export function topNav(lang: Lang) {
  const t = ui[lang];
  const all = new Map<string, ReturnType<typeof navFor>[number]['pages'][number]>(navFor(lang).flatMap((g) => g.pages).map((p) => [p.key, p]));
  const link = (key: string, label = all.get(key)!.label) => ({ ...all.get(key)!, label, pages: undefined });
  return [
    link('heroes'), link('items'), link('tiers'), link('map'), link('timings'),
    { key: 'guides', label: t.guides, href: '', icon: 'book', pages: ['basics', 'macro', 'posts'].map((k) => all.get(k)!) },
    link('patches'), link('tracker', t.players),
  ];
}
