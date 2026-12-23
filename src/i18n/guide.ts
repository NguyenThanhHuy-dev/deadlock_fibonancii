import type { Lang } from '../i18n';

export const guideUi = {
  en: { toc: 'On this page', timeline: 'Match timeline' },
  vi: { toc: 'Mục lục', timeline: 'Mốc thời gian trong trận' },
} satisfies Record<Lang, Record<string, string>>;
