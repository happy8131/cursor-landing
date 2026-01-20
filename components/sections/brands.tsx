import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"

const brands = [
  {
    initial: "B",
    name: "BKNIL",
    title: "백링크 SEO 최적화 플랫폼",
    description:
      "AI 기반 백링크 사이트 자동 생성 플랫폼으로, 간편한 콘텐츠 작성과 자동 배포를 통해 SEO 성과를 극대화합니다.",
    tags: ["AI 자동화", "SEO 최적화", "백링크 구축", "성과 분석"],
    cta: "방문하기",
    href: "#",
  },
  {
    initial: "L",
    name: "LUDGI Labs",
    title: "혁신적인 기술 연구소",
    description:
      "최신 AI 기술과 클라우드 솔루션을 연구하고, 실무에 적용 가능한 혁신적인 제품을 개발합니다.",
    tags: ["AI 연구", "오픈소스 기여", "기술 블로그", "개발자 도구"],
    cta: "방문하기",
    href: "#",
  },
]

export function Brands() {
  return (
    <section id="brands" className="w-full py-16 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="w-full max-w-7xl mx-auto">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Our Brands
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            주요 서비스 브랜드 — 럿지가 운영하는 혁신적인 서비스 플랫폼을 소개합니다
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {brands.map((brand, index) => (
            <Card key={index} className="h-full flex flex-col overflow-hidden">
              <CardHeader className="flex flex-row items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary text-xl font-bold">
                  {brand.initial}
                </div>
                <div>
                  <CardTitle className="text-xl">{brand.name}</CardTitle>
                  <CardDescription>{brand.title}</CardDescription>
                </div>
              </CardHeader>
              <CardContent className="flex-1">
                <p className="text-foreground mb-4">{brand.description}</p>
                <div className="flex flex-wrap gap-2">
                  {brand.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs font-medium bg-muted px-2 py-1 rounded"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </CardContent>
              <CardFooter>
                <Button asChild variant="outline" size="sm">
                  <a href={brand.href}>{brand.cta}</a>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
