import { Category, CategoryType } from '@/types/blog';

export const categories: Record<CategoryType, Category> = {
  tech: {
    id: 'tech',
    name: '기술',
    description: 'AI, 인공지능, 머신러닝, 클라우드 등 최신 기술 트렌드',
    priority: 0.9,
    changeFrequency: 'weekly',
  },
  business: {
    id: 'business',
    name: '비즈니스',
    description: '스타트업, 경영 전략, 시장 분석, 비즈니스 인사이트',
    priority: 0.8,
    changeFrequency: 'weekly',
  },
  news: {
    id: 'news',
    name: '뉴스',
    description: '럿지 소식, 업데이트, 이벤트, 세미나',
    priority: 0.7,
    changeFrequency: 'daily',
  },
  tutorial: {
    id: 'tutorial',
    name: '튜토리얼',
    description: '가이드, 사용법, 강좌, how-to, 실습',
    priority: 0.8,
    changeFrequency: 'monthly',
  },
  review: {
    id: 'review',
    name: '리뷰',
    description: '리뷰, 후기, 평가, 비교 분석',
    priority: 0.7,
    changeFrequency: 'weekly',
  },
  lifestyle: {
    id: 'lifestyle',
    name: '라이프스타일',
    description: '일상, 취미, 문화, 트렌드',
    priority: 0.6,
    changeFrequency: 'monthly',
  },
  daily: {
    id: 'daily',
    name: '일상',
    description: '일상 이야기, 에세이, 생각',
    priority: 0.5,
    changeFrequency: 'monthly',
  },
};

export function getCategory(categoryId: CategoryType): Category | undefined {
  return categories[categoryId];
}

export function getAllCategories(): Category[] {
  return Object.values(categories);
}
