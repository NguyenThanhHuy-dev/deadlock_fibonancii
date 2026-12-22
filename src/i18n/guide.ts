import type { Lang } from '../i18n';

export const guideUi = {
  en: { toc: 'On this page', timeline: 'Match timeline' },
  vi: { toc: 'Nội dung trang', timeline: 'Diễn biến theo thời gian' },
} satisfies Record<Lang, Record<string, string>>;
