import type { Lang } from '../i18n';

export const metaUi = {
  en: {
    tiers: 'Tier list', patches: 'Patch notes', mode: 'Mode', rank: 'Rank',
    standard: 'Standard', ranked: 'Ranked', street_brawl: 'Street Brawl',
    all: 'All ranks', low: 'Low rank', mid: 'Mid rank', high: 'High rank',
    source: 'Data source:', window: 'Matches from', to: 'to', minMatches: 'Minimum matches per hero:',
    thresholds: 'Tiers by win rate:', below: 'below',
    winRate: 'Win rate', pickRate: 'Pick rate', matches: 'Matches', totalMatches: 'Matches in this bracket:',
    tier: 'Tier', noData: 'No data for this selection yet.',
    englishOnly: 'Patch notes are in English only.', official: 'Official post',
    originalEn: 'Original English text', choosePatch: 'Choose a patch',
    popularItems: 'Popular items', early: 'Early game', mid_: 'Mid game', late: 'Late game',
    counters: 'Hard matchups', synergies: 'Good partners',
    metaNote: 'Standard and Ranked together. Win rates are this hero’s.',
  },
  vi: {
    tiers: 'Xếp hạng tướng', patches: 'Bản cập nhật', mode: 'Chế độ', rank: 'Bậc xếp hạng',
    standard: 'Tiêu chuẩn', ranked: 'Xếp hạng', street_brawl: 'Street Brawl',
    all: 'Mọi bậc xếp hạng', low: 'Rank thấp', mid: 'Rank trung bình', high: 'Rank cao',
    source: 'Nguồn dữ liệu:', window: 'Trận đấu từ', to: 'đến', minMatches: 'Số trận tối thiểu mỗi tướng:',
    thresholds: 'Xếp bậc theo tỉ lệ thắng:', below: 'dưới',
    winRate: 'Tỉ lệ thắng', pickRate: 'Tỉ lệ chọn', matches: 'Số trận', totalMatches: 'Số trận trong nhóm này:',
    tier: 'Bậc', noData: 'Chưa có dữ liệu cho lựa chọn này.',
    englishOnly: 'Ghi chú cập nhật chỉ có tiếng Anh.', official: 'Bài đăng chính thức',
    originalEn: 'Nội dung gốc tiếng Anh', choosePatch: 'Chọn bản cập nhật',
    popularItems: 'Trang bị phổ biến', early: 'Đầu trận', mid_: 'Giữa trận', late: 'Cuối trận',
    counters: 'Kèo khó', synergies: 'Đồng đội phối hợp tốt',
    metaNote: 'Gộp chế độ Thường và Xếp hạng. Tỉ lệ thắng là của tướng này.',
  },
} satisfies Record<Lang, Record<string, string>>;

export const percent = (lang: Lang, value: number) =>
  new Intl.NumberFormat(lang, { style: 'percent', maximumFractionDigits: 1 }).format(value);
export const count = (lang: Lang, value: number) => new Intl.NumberFormat(lang).format(value);
