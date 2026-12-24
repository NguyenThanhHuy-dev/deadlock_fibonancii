import type { Lang } from '../i18n';

/** Labels for the community builds on the hero page. */
export const buildsUi = {
  en: {
    title: 'Community builds', sourceNote: 'How these builds were picked', source: 'Source: in-game build browser, via',
    caveat: 'Favorites show what players saved, not proof that a build is strong. Favorites are all-time totals.',
    gap: 'The source often has no favorite counts for newly updated builds, so newer builds can be missing here.',
    age: 'Builds below were last updated between {from} and {to}.',
    picked: 'Most favorited builds updated in the last {days} days, English first.',
    common: 'Core items in most of these builds (up to 12, optional groups not counted)', by: 'by', favorites: 'Favorites', weekly: 'This week', updated: 'Updated', id: 'Build ID',
    stale: 'Older than the latest patch', otherLang: 'Not in English', optional: 'optional', sell: 'sell later',
    early: 'Early game', mid: 'Mid game', late: 'Late game', unnamed: 'Other items', none: 'No build data for this hero yet.',
  },
  vi: {
    title: 'Build cộng đồng', sourceNote: 'Cách chọn các build này', source: 'Nguồn: danh sách build trong game, thông qua',
    caveat: 'Lượt yêu thích phản ánh build người chơi đã lưu, không chứng minh build mạnh. Số lượt được tính từ trước đến nay.',
    gap: 'Nguồn thường không có số yêu thích cho build mới cập nhật, nên có thể thiếu các build mới hơn.',
    age: 'Các build bên dưới được cập nhật lần cuối từ {from} đến {to}.',
    picked: 'Các build có nhiều lượt yêu thích nhất, được cập nhật trong {days} ngày qua; ưu tiên build tiếng Anh.',
    common: 'Trang bị chủ chốt xuất hiện trong phần lớn build này (tối đa 12 trang bị, không tính nhóm tùy chọn)', by: 'của', favorites: 'Yêu thích', weekly: 'Tuần này', updated: 'Cập nhật', id: 'Mã build',
    stale: 'Cũ hơn bản cập nhật mới nhất', otherLang: 'Build không bằng tiếng Anh', optional: 'tùy chọn', sell: 'bán sau',
    early: 'Đầu trận', mid: 'Giữa trận', late: 'Cuối trận', unnamed: 'Trang bị khác', none: 'Chưa có dữ liệu build cho tướng này.',
  },
} satisfies Record<Lang, Record<string, string>>;
