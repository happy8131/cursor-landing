import Link from 'next/link';
import { getAllPublishedPosts, getFeaturedPosts, getRecentPosts } from '@/lib/posts-loader';
import { getAllCategories } from '@/data/categories';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: '블로그 | 주식회사 럿지',
  description: 'AI, 비즈니스, 기술 트렌드 등 다양한 주제의 블로그 포스트를 확인하세요.',
};

export default function BlogPage() {
  const featuredPosts = getFeaturedPosts(3);
  const recentPosts = getRecentPosts(6);
  const categories = getAllCategories();

  return (
    <div className="min-h-screen w-full">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-24">
        {/* 홈으로 가기 버튼 */}
        <div className="mb-8">
          <Link href="/">
            <Button variant="ghost" size="sm">
              ← 홈으로
            </Button>
          </Link>
        </div>

        {/* 헤더 */}
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-4">
            블로그
          </h1>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto">
            AI, 비즈니스, 기술 트렌드 등 다양한 주제의 인사이트를 공유합니다
          </p>
        </div>

        {/* 카테고리 네비게이션 */}
        <div className="mb-12">
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map((category) => (
              <Link key={category.id} href={`/blog/${category.id}`}>
                <Button variant="outline" size="sm">
                  {category.name}
                </Button>
              </Link>
            ))}
          </div>
        </div>

        {/* Featured 포스트 */}
        {featuredPosts.length > 0 && (
          <section className="mb-16">
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-6">주요 포스트</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredPosts.map((post) => (
                <Link key={post.id} href={`/blog/${post.category}/${post.slug}`}>
                  <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer">
                    <CardHeader>
                      <div className="text-sm text-muted-foreground mb-2">
                        {categories.find((c) => c.id === post.category)?.name} · {post.readingTime}분 읽기
                      </div>
                      <CardTitle className="line-clamp-2">{post.title}</CardTitle>
                      <CardDescription className="line-clamp-2">{post.excerpt}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="flex flex-wrap gap-2 mb-4">
                        {post.tags.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className="text-xs px-2 py-1 bg-muted rounded-md text-muted-foreground"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {new Date(post.publishDate).toLocaleDateString('ko-KR')}
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* 최근 포스트 */}
        <section>
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-6">최근 포스트</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recentPosts.map((post) => (
              <Link key={post.id} href={`/blog/${post.category}/${post.slug}`}>
                <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer">
                  <CardHeader>
                    <div className="text-sm text-muted-foreground mb-2">
                      {categories.find((c) => c.id === post.category)?.name} · {post.readingTime}분 읽기
                    </div>
                    <CardTitle className="line-clamp-2">{post.title}</CardTitle>
                    <CardDescription className="line-clamp-2">{post.excerpt}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {post.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="text-xs px-2 py-1 bg-muted rounded-md text-muted-foreground"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {new Date(post.publishDate).toLocaleDateString('ko-KR')}
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
