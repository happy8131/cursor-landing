import Link from "next/link"
import { Button } from "@/components/ui/button"

const stats = [
  { value: "50+", label: "완료 프로젝트" },
  { value: "98%", label: "고객 만족도" },
  { value: "30+", label: "기술 스택" },
  { value: "15+", label: "팀 멤버" },
]

export function Hero() {
  return (
    <section className="relative w-full min-h-screen flex flex-col">
      {/* Background element */}
      <div
        id="unicorn-background"
        className="absolute inset-0 -z-10"
        aria-label="Interactive background"
      />

      {/* Content */}
      <div className="flex-1 flex items-end pb-8 sm:pb-12 lg:pb-16 px-4 sm:px-6 lg:px-8">
        <div className="w-full max-w-7xl mx-auto">
          <div className="max-w-2xl">
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-foreground leading-tight mb-6">
              혁신적인 기술 솔루션으로
              <br />
              비즈니스의 미래를 만들어갑니다
            </h1>
            <p className="text-lg text-muted-foreground mb-8">
              주식회사 럿지 — 스타트업부터 대기업까지, 각 비즈니스 단계에 맞는 최적의 기술 솔루션을 제공합니다
            </p>
            <div className="flex flex-wrap gap-4">
              <Button asChild size="lg" className="text-base sm:text-lg px-6 sm:px-8 py-6 sm:py-7">
                <a href="tel:010-3006-9310">비즈니스 문의</a>
              </Button>
              <Button asChild size="lg" variant="outline" className="text-base sm:text-lg px-6 sm:px-8 py-6 sm:py-7">
                <Link href="#brands">포트폴리오 보기</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Stats bar */}
      <div className="w-full border-t border-border bg-muted/30 py-6 sm:py-8 px-4 sm:px-6 lg:px-8">
        <div className="w-full max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-1">
                  {stat.value}
                </div>
                <div className="text-sm sm:text-base text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
