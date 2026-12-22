import type { Lang } from '../i18n';

export const postUi = {
  en: {
    topic: 'Topic', anyTopic: 'All topics', searchPosts: 'Search posts', counter: 'Counter', guide: 'Guide', 'fact-check': 'Fact check',
    all: 'All posts', none: 'No posts yet.', write: 'Write a post', edit: 'Edit this post', updated: 'Updated',
    relatedItems: 'Related items', relatedHeroes: 'Related heroes',
  },
  vi: {
    topic: 'Chủ đề', anyTopic: 'Mọi chủ đề', searchPosts: 'Tìm bài viết', counter: 'Khắc chế', guide: 'Hướng dẫn', 'fact-check': 'Kiểm chứng',
    all: 'Tất cả bài viết', none: 'Chưa có bài viết nào.', write: 'Viết bài mới', edit: 'Sửa bài này', updated: 'Cập nhật ngày',
    relatedItems: 'Trang bị liên quan', relatedHeroes: 'Tướng liên quan',
  },
} satisfies Record<Lang, Record<string, string>>;
