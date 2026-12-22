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
