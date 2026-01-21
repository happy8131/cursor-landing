import { MetadataRoute } from 'next';
import { getAllPublishedPosts } from '@/lib/posts-loader';
import { getAllCategories } from '@/data/categories';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.heudy.shop';

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPublishedPosts();
  const categories = getAllCategories();

  // 정적 페이지
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: siteUrl,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1,
    },
    {
      url: `${siteUrl}/blog`,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: `${siteUrl}/company`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
  ];

  // 카테고리 페이지
  const categoryPages: MetadataRoute.Sitemap = categories.map((category) => ({
    url: `${siteUrl}/blog/${category.id}`,
    lastModified: new Date(),
    changeFrequency: category.changeFrequency,
    priority: category.priority,
  }));

  // 포스트 페이지
  const postPages: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${siteUrl}/blog/${post.category}/${post.slug}`,
    lastModified: new Date(post.publishDate),
    changeFrequency: 'monthly',
    priority: post.featured ? 0.9 : 0.7,
  }));

  return [...staticPages, ...categoryPages, ...postPages];
}
