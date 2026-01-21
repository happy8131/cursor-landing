import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getPostsByCategory } from '@/lib/posts-loader';
import { getCategory, getAllCategories } from '@/data/categories';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Metadata } from 'next';
import { CategoryType } from '@/types/blog';

interface CategoryPageProps {
  params: Promise<{ category: string }>;
}

export async function generateStaticParams() {
  const categories = getAllCategories();
  return categories.map((category) => ({
    category: category.id,
  }));
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { category } = await params;
  const categoryData = getCategory(category as CategoryType);

  if (!categoryData) {
    return {
      title: '카테고리를 찾을 수 없습니다',
    };
  }

  return {
    title: `${categoryData.name} | 블로그 | 주식회사 럿지`,
    description: categoryData.description,
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { category } = await params;
  const categoryData = getCategory(category as CategoryType);
  const posts = getPostsByCategory(category as CategoryType);
  const allCategories = getAllCategories();

  if (!categoryData) {
    notFound();
  }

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
            {categoryData.name}
          </h1>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto">
            {categoryData.description}
          </p>
        </div>

        {/* 카테고리 네비게이션 */}
        <div className="mb-12">
          <div className="flex flex-wrap gap-3 justify-center">
            {allCategories.map((cat) => (
              <Link key={cat.id} href={`/blog/${cat.id}`}>
                <Button
                  variant={cat.id === category ? 'default' : 'outline'}
                  size="sm"
                >
                  {cat.name}
                </Button>
              </Link>
            ))}
          </div>
        </div>

        {/* 포스트 목록 */}
        {posts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post) => (
              <Link key={post.id} href={`/blog/${post.category}/${post.slug}`}>
                <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer">
                  <CardHeader>
                    <div className="text-sm text-muted-foreground mb-2">
                      {post.readingTime}분 읽기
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
        ) : (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg">
              아직 포스트가 없습니다.
            </p>
            <Link href="/blog">
              <Button variant="outline" className="mt-4">
                블로그 메인으로 돌아가기
              </Button>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
