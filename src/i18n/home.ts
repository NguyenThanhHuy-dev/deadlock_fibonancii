import type { Lang } from '../i18n';

/** Match clock on the home page. `t` and `p` are the map's own URL parameters; the map also has the exact respawn times. */
export const clock: { t: number; p: string; en: string; vi: string }[] = [
  { t: 0, p: 'midboss', en: 'Mid-Boss is already in its pit.', vi: 'Mid-Boss đã có trong hang.' },
  { t: 2, p: 'easyCamp', en: 'Easy camps', vi: 'Bãi quái dễ' },
  { t: 5, p: 'bridgeBuff', en: 'Bridge buffs, medium camps', vi: 'Bridge buff, bãi quái vừa' },
  { t: 8, p: 'sinner', en: 'Hard camps, Sinner’s Sacrifice', vi: 'Bãi quái khó, Sinner’s Sacrifice' },
  { t: 10, p: 'soulUrn', en: 'First Soul Urn, on York. Unstable Rift around 11:00.', vi: 'Soul Urn đầu tiên ở York. Unstable Rift khoảng 11:00.' },
];

export const homeUi = {
  en: {
    clock: 'Match clock', clockNote: 'Pick a time to open the map at that moment.',
    best: 'Highest win rate in Standard', others: 'Other S-tier heroes', allTiers: 'Full tier list', window: 'Win rate in Standard,',
  },
  vi: {
    clock: 'Mốc trong trận', clockNote: 'Chọn một mốc để mở bản đồ đúng thời điểm đó.',
    best: 'Tỉ lệ thắng cao nhất, chế độ Thường', others: 'Các tướng bậc S khác', allTiers: 'Xem đủ tier list', window: 'Tỉ lệ thắng chế độ Thường,',
  },
} satisfies Record<Lang, Record<string, string>>;
