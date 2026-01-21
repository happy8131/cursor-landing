import { notFound } from 'next/navigation';
import Link from 'next/link';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeRaw from 'rehype-raw';
import { getPostBySlug, getRelatedPosts } from '@/lib/posts-loader';
import { getCategory, getAllCategories } from '@/data/categories';
import { generatePostSEO, generateBlogStructuredData, generateBreadcrumbStructuredData } from '@/lib/seo';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Metadata } from 'next';
import { CategoryType } from '@/types/blog';
import Image from 'next/image';

interface PostPageProps {
  params: Promise<{ category: string; slug: string }>;
}

export async function generateStaticParams() {
  const { getAllPublishedPosts } = await import('@/lib/posts-loader');
  const posts = getAllPublishedPosts();
  
  return posts.map((post) => ({
    category: post.category,
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: PostPageProps): Promise<Metadata> {
  const { category, slug } = await params;
  const post = getPostBySlug(category as CategoryType, slug);

  if (!post) {
    return {
      title: '포스트를 찾을 수 없습니다',
    };
  }

  return generatePostSEO(post);
}

export default async function PostPage({ params }: PostPageProps) {
  const { category, slug } = await params;
  const post = getPostBySlug(category as CategoryType, slug);
  const categoryData = getCategory(category as CategoryType);
  const allCategories = getAllCategories();

  if (!post || !categoryData) {
    notFound();
  }

  const relatedPosts = getRelatedPosts(post, 3);

  // 구조화된 데이터
  const blogStructuredData = generateBlogStructuredData(post);
  const breadcrumbStructuredData = generateBreadcrumbStructuredData(
    categoryData.name,
    post.title,
    post.slug
  );

  return (
    <>
      {/* 구조화된 데이터 */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogStructuredData) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbStructuredData) }}
      />

      <div className="min-h-screen w-full">
        <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-24">
          {/* Breadcrumb */}
          <nav className="mb-8 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Link href="/" className="hover:text-foreground transition-colors">
                홈
              </Link>
              <span>/</span>
              <Link href="/blog" className="hover:text-foreground transition-colors">
                블로그
              </Link>
              <span>/</span>
              <Link
                href={`/blog/${category}`}
                className="hover:text-foreground transition-colors"
              >
                {categoryData.name}
              </Link>
              <span>/</span>
              <span className="text-foreground">{post.title}</span>
            </div>
          </nav>

          {/* 포스트 헤더 */}
          <header className="mb-8">
            <div className="mb-4">
              <Link href={`/blog/${category}`}>
                <Button variant="outline" size="sm">
                  {categoryData.name}
                </Button>
              </Link>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
              {post.title}
            </h1>
            <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-6">
              <span>{post.author}</span>
              <span>·</span>
              <time dateTime={post.publishDate}>
                {new Date(post.publishDate).toLocaleDateString('ko-KR', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </time>
              <span>·</span>
              <span>{post.readingTime}분 읽기</span>
            </div>
            {post.tags.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs px-3 py-1 bg-muted rounded-full text-muted-foreground"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </header>

          {/* 포스트 이미지 (첫 번째 이미지가 있으면) */}
          {post.images && post.images.length > 0 && (
            <div className="mb-8">
              <Image
                src={post.images[0].url}
                alt={post.images[0].alt}
                width={1200}
                height={630}
                className="w-full h-auto rounded-lg shadow-lg"
                priority
              />
              {post.images[0].caption && (
                <p className="text-sm text-muted-foreground text-center mt-2">
                  {post.images[0].caption}
                </p>
              )}
            </div>
          )}

          {/* 포스트 본문 */}
          <article className="prose prose-lg dark:prose-invert max-w-none mb-12">
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              rehypePlugins={[rehypeRaw]}
              components={{
                img: ({ src, alt }) => (
                  <img
                    src={src || ''}
                    alt={alt || ''}
                    className="w-full rounded-lg shadow-lg my-8"
                    loading="lazy"
                  />
                ),
                h1: ({ children }) => (
                  <h1 className="text-3xl font-bold mt-8 mb-4">{children}</h1>
                ),
                h2: ({ children }) => (
                  <h2 className="text-2xl font-bold mt-6 mb-3">{children}</h2>
                ),
                h3: ({ children }) => (
                  <h3 className="text-xl font-bold mt-4 mb-2">{children}</h3>
                ),
                p: ({ children }) => (
                  <p className="mb-4 leading-7">{children}</p>
                ),
                ul: ({ children }) => (
                  <ul className="list-disc list-inside mb-4 space-y-2">{children}</ul>
                ),
                ol: ({ children }) => (
                  <ol className="list-decimal list-inside mb-4 space-y-2">{children}</ol>
                ),
                blockquote: ({ children }) => (
                  <blockquote className="border-l-4 border-primary pl-4 italic my-4 text-muted-foreground">
                    {children}
                  </blockquote>
                ),
                a: ({ href, children }) => (
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:underline"
                  >
                    {children}
                  </a>
                ),
                code: ({ children, className }) => {
                  const isInline = !className;
                  return isInline ? (
                    <code className="bg-muted px-1.5 py-0.5 rounded text-sm">{children}</code>
                  ) : (
                    <code className={className}>{children}</code>
                  );
                },
                pre: ({ children }) => (
                  <pre className="bg-muted p-4 rounded-lg overflow-x-auto mb-4">
                    {children}
                  </pre>
                ),
              }}
            >
              {post.content}
            </ReactMarkdown>
          </article>

          {/* 참고 링크 */}
          {post.referenceLinks && post.referenceLinks.length > 0 && (
            <section className="mb-12 p-6 bg-muted/50 rounded-lg">
              <h2 className="text-xl font-bold mb-4">참고 링크</h2>
              <ul className="space-y-2">
                {post.referenceLinks.map((link, index) => (
                  <li key={index}>
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:underline"
                    >
                      {link.title}
                    </a>
                    {link.description && (
                      <p className="text-sm text-muted-foreground ml-4">{link.description}</p>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* 관련 포스트 */}
          {relatedPosts.length > 0 && (
            <section className="mt-16 pt-8 border-t border-border">
              <h2 className="text-2xl font-bold mb-6">관련 포스트</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {relatedPosts.map((relatedPost) => (
                  <Link key={relatedPost.id} href={`/blog/${relatedPost.category}/${relatedPost.slug}`}>
                    <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer">
                      <CardHeader>
                        <div className="text-sm text-muted-foreground mb-2">
                          {allCategories.find((c) => c.id === relatedPost.category)?.name}
                        </div>
                        <CardTitle className="line-clamp-2 text-base">
                          {relatedPost.title}
                        </CardTitle>
                        <CardDescription className="line-clamp-2 text-sm">
                          {relatedPost.excerpt}
                        </CardDescription>
                      </CardHeader>
                    </Card>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {/* 카테고리로 돌아가기 */}
          <div className="mt-12 text-center">
            <Link href={`/blog/${category}`}>
              <Button variant="outline">
                {categoryData.name} 카테고리로 돌아가기
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
