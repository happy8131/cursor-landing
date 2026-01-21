import { Metadata } from 'next';
import { BlogPost } from '@/types/blog';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.heudy.shop';
const siteName = '주식회사 럿지';

export interface SEOOptions {
  title: string;
  description: string;
  keywords?: string[];
  ogImage?: string;
  canonicalUrl?: string;
  type?: 'website' | 'article';
  publishedTime?: string;
  modifiedTime?: string;
  author?: string;
}

export function generateSEO(options: SEOOptions): Metadata {
  const {
    title,
    description,
    keywords = [],
    ogImage,
    canonicalUrl,
    type = 'website',
    publishedTime,
    modifiedTime,
    author,
  } = options;

  const fullTitle = `${title} | ${siteName}`;
  const ogImageUrl = ogImage || `${siteUrl}/og-default.jpg`;

  return {
    title: fullTitle,
    description,
    keywords: keywords.length > 0 ? keywords.join(', ') : undefined,
    openGraph: {
      title: fullTitle,
      description,
      url: canonicalUrl || siteUrl,
      siteName,
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
      type,
      ...(publishedTime && { publishedTime }),
      ...(modifiedTime && { modifiedTime }),
      ...(author && { authors: [author] }),
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [ogImageUrl],
    },
    alternates: {
      canonical: canonicalUrl || siteUrl,
    },
  };
}

export function generatePostSEO(post: BlogPost): Metadata {
  return generateSEO({
    title: post.seo.title || post.title,
    description: post.seo.description || post.excerpt,
    keywords: post.seo.keywords || post.tags,
    ogImage: post.seo.ogImage,
    canonicalUrl: `${siteUrl}/blog/${post.category}/${post.slug}`,
    type: 'article',
    publishedTime: post.publishDate,
    author: post.author,
  });
}

export function generateBlogStructuredData(post: BlogPost) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    image: post.seo.ogImage || `${siteUrl}/og-default.jpg`,
    datePublished: post.publishDate,
    dateModified: post.publishDate,
    author: {
      '@type': 'Organization',
      name: post.author,
    },
    publisher: {
      '@type': 'Organization',
      name: siteName,
      logo: {
        '@type': 'ImageObject',
        url: `${siteUrl}/logo.png`,
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${siteUrl}/blog/${post.category}/${post.slug}`,
    },
  };
}

export function generateBreadcrumbStructuredData(category: string, title: string, slug: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: '홈',
        item: siteUrl,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: '블로그',
        item: `${siteUrl}/blog`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: category,
        item: `${siteUrl}/blog/${category}`,
      },
      {
        '@type': 'ListItem',
        position: 4,
        name: title,
        item: `${siteUrl}/blog/${category}/${slug}`,
      },
    ],
  };
}
