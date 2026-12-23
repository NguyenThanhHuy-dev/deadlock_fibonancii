import type { Lang } from '../i18n';

/** Labels for the hero and item pages. */
export const heroUi = {
  en: {
    heroSearch: 'Hero, ability', itemSearch: 'Find items', anyLevel: 'Any level', anyPrice: 'Any price', clear: 'Clear filters', remove: 'Remove filter',
    emptyTitle: 'No results', emptyHint: 'Change or remove the filters above.', jumpAbilities: 'Jump to ability',
    jumpSections: 'On this page', noDescription: 'The source has no description.', brawl: 'Street Brawl only',
    upgrades: 'Upgrades', point: 'AP', order: 'Suggested upgrade order', unlock: 'Unlock', eventItems: 'Event items', free: 'Free', eventNote: 'Temporary gifts from The Broker during the holiday event. They cost no souls and use their own slots. Names and descriptions come from the game files.', orderNote: 'Most used full order in standard and ranked. Matches:',
  },
  vi: {
    heroSearch: 'Tướng, kỹ năng', itemSearch: 'Tìm trang bị', anyLevel: 'Mọi độ khó', anyPrice: 'Mọi mức giá', clear: 'Xóa bộ lọc', remove: 'Bỏ bộ lọc',
    emptyTitle: 'Không có kết quả', emptyHint: 'Đổi hoặc bỏ bớt điều kiện lọc ở trên.', jumpAbilities: 'Đến phần kỹ năng',
    jumpSections: 'Mục lục', noDescription: 'Chưa có mô tả từ nguồn.', brawl: 'Chỉ có ở Street Brawl',
    upgrades: 'Nâng cấp', point: 'Điểm kỹ năng (AP)', order: 'Thứ tự nâng kỹ năng đề xuất', unlock: 'Mở khóa', eventItems: 'Trang bị sự kiện', free: 'Miễn phí', eventNote: 'Quà tặng từ The Broker chỉ xuất hiện trong sự kiện Giáng sinh. Không tốn Souls và sử dụng ô trang bị riêng của The Broker. Tên và mô tả trang bị lấy từ dữ liệu game.', orderNote: 'Thứ tự nâng đầy đủ được dùng nhiều nhất trong trận thường và xếp hạng. Số trận:',
  },
} satisfies Record<Lang, Record<string, string>>;
