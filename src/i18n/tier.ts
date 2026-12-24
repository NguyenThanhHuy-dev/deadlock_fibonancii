import type { Lang } from '../i18n';

export const tierUi = {
  en: { tooFew: 'Not enough matches', how: 'How heroes are ranked' },
  vi: { tooFew: 'Không đủ số trận', how: 'Cách xếp bậc' },
} satisfies Record<Lang, Record<string, string>>;
