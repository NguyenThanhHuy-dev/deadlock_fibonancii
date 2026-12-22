import type { Lang } from '../i18n';

/** Labels for the hero and item pages. */
export const heroUi = {
  en: {
    heroSearch: 'Hero, ability', itemSearch: 'Find items', anyLevel: 'Any level', anyPrice: 'Any price', clear: 'Clear filters', remove: 'Remove filter',
    emptyTitle: 'No results', emptyHint: 'Change or remove the filters above.', jumpAbilities: 'Jump to ability',
    jumpSections: 'On this page', noDescription: 'The source has no description.', brawl: 'Street Brawl only',
  },
  vi: {
    heroSearch: 'Tìm tướng', itemSearch: 'Tìm trang bị', anyLevel: 'Mọi độ khó', anyPrice: 'Mọi giá', clear: 'Xóa lọc', remove: 'Bỏ lọc',
    emptyTitle: 'Không tìm thấy kết quả', emptyHint: 'Đổi hoặc bỏ bớt điều kiện lọc ở trên.', jumpAbilities: 'Đến kỹ năng',
    jumpSections: 'Trong trang này', noDescription: 'Chưa có mô tả từ nguồn.', brawl: 'Chỉ có ở Street Brawl',
  },
} satisfies Record<Lang, Record<string, string>>;
