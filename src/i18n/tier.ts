import type { Lang } from '../i18n';

export const tierUi = {
  en: { jump: 'Jump to tier', tooFew: 'Not enough matches', toFilters: 'Change filters' },
  vi: { jump: 'Tới bậc', tooFew: 'Chưa đủ mẫu', toFilters: 'Đổi bộ lọc' },
} satisfies Record<Lang, Record<string, string>>;
