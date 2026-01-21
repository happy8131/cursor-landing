import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { BlogPost, CategoryType, PostStatus } from '@/types/blog';

const postsDirectory = path.join(process.cwd(), 'content/posts');

// 읽기 시간 계산 (분당 200단어 기준)
function calculateReadingTime(content: string): number {
  const wordsPerMinute = 200;
  const words = content.trim().split(/\s+/).length;
  return Math.ceil(words / wordsPerMinute);
}

// 파일명에서 slug 추출
function getSlugFromFilename(filename: string): string {
  return filename.replace(/\.md$/, '');
}

// Front Matter 데이터를 BlogPost로 변환
function parsePostFile(
  data: any,
  content: string,
  category: CategoryType,
  slug: string
): BlogPost {
  const readingTime = calculateReadingTime(content);

  return {
    id: data.id || slug,
    title: data.title || '',
    content,
    excerpt: data.excerpt || content.substring(0, 160).replace(/\n/g, ' '),
    author: data.author || '럿지 AI 팀',
    publishDate: data.publishDate || new Date().toISOString().split('T')[0],
    tags: data.tags || [],
    category,
    slug: data.slug || slug,
    featured: data.featured || false,
    seo: {
      title: data.seo?.title || data.title,
      description: data.seo?.description || data.excerpt || content.substring(0, 160),
      keywords: data.seo?.keywords || [],
      ogImage: data.seo?.ogImage,
    },
    referenceLinks: data.referenceLinks || [],
    readingTime,
    status: (data.status as PostStatus) || 'published',
    relatedPosts: data.relatedPosts || [],
    images: data.images || [],
  };
}

// 모든 포스트 가져오기
export function getAllPosts(): BlogPost[] {
  const categories: CategoryType[] = ['tech', 'business', 'news', 'tutorial', 'review', 'lifestyle', 'daily'];
  const allPosts: BlogPost[] = [];

  categories.forEach((category) => {
    const categoryPath = path.join(postsDirectory, category);
    
    // 카테고리 폴더가 존재하는지 확인
    if (!fs.existsSync(categoryPath)) {
      return;
    }

    try {
      const files = fs.readdirSync(categoryPath);

      files.forEach((file) => {
        if (file.endsWith('.md')) {
          const filePath = path.join(categoryPath, file);
          const fileContents = fs.readFileSync(filePath, 'utf8');
          const { data, content } = matter(fileContents);
          const slug = getSlugFromFilename(file);

          const post = parsePostFile(data, content, category, slug);
          allPosts.push(post);
        }
      });
    } catch (error) {
      console.error(`Error reading category ${category}:`, error);
    }
  });

  return allPosts;
}

// 발행된 포스트만 가져오기
export function getAllPublishedPosts(): BlogPost[] {
  return getAllPosts().filter((post) => post.status === 'published');
}

// 카테고리별 포스트 가져오기
export function getPostsByCategory(category: CategoryType): BlogPost[] {
  return getAllPublishedPosts().filter((post) => post.category === category);
}

// slug로 포스트 가져오기
export function getPostBySlug(category: CategoryType, slug: string): BlogPost | null {
  const posts = getAllPublishedPosts();
  return posts.find((post) => post.category === category && post.slug === slug) || null;
}

// Featured 포스트 가져오기
export function getFeaturedPosts(limit: number = 3): BlogPost[] {
  return getAllPublishedPosts()
    .filter((post) => post.featured)
    .sort((a, b) => new Date(b.publishDate).getTime() - new Date(a.publishDate).getTime())
    .slice(0, limit);
}

// 최근 포스트 가져오기
export function getRecentPosts(limit: number = 10): BlogPost[] {
  return getAllPublishedPosts()
    .sort((a, b) => new Date(b.publishDate).getTime() - new Date(a.publishDate).getTime())
    .slice(0, limit);
}

// 관련 포스트 가져오기
export function getRelatedPosts(post: BlogPost, limit: number = 3): BlogPost[] {
  const allPosts = getAllPublishedPosts();
  
  // 같은 카테고리나 태그가 겹치는 포스트 찾기
  const related = allPosts
    .filter((p) => {
      if (p.id === post.id) return false;
      
      // 같은 카테고리
      if (p.category === post.category) return true;
      
      // 태그가 겹치는 경우
      const commonTags = p.tags.filter((tag) => post.tags.includes(tag));
      return commonTags.length > 0;
    })
    .slice(0, limit);

  return related;
}
