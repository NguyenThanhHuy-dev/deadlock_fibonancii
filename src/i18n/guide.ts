import type { Lang } from '../i18n';

export const guideUi = {
  en: { toc: 'On this page', timeline: 'Match timeline' },
  vi: { toc: 'Trong bài này', timeline: 'Mốc trong trận' },
} satisfies Record<Lang, Record<string, string>>;
