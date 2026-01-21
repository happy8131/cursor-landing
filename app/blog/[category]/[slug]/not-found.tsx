import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-4">포스트를 찾을 수 없습니다</h1>
        <p className="text-muted-foreground mb-8">
          요청하신 포스트가 존재하지 않거나 삭제되었을 수 있습니다.
        </p>
        <div className="flex gap-4 justify-center">
          <Link href="/blog">
            <Button>블로그로 돌아가기</Button>
          </Link>
          <Link href="/">
            <Button variant="outline">홈으로 가기</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
