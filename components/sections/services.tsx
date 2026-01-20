import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

const services = [
  {
    title: "SEO & 마케팅 자동화",
    description: "AI 기반 백링크 생성, 콘텐츠 최적화, 검색 노출 극대화",
    items: ["백링크 자동 생성", "SEO 진단 & 최적화", "키워드 분석", "경쟁사 모니터링"],
  },
  {
    title: "풀스택 개발",
    description: "웹/앱 개발부터 시스템 아키텍처 설계까지 End-to-End 솔루션",
    items: ["React/Next.js 개발", "Node.js 백엔드", "모바일 앱 개발", "API 설계"],
  },
  {
    title: "클라우드 & DevOps",
    description: "AWS, GCP 기반 확장 가능한 인프라 구축 및 자동화",
    items: ["클라우드 마이그레이션", "CI/CD 파이프라인", "모니터링 시스템", "비용 최적화"],
  },
  {
    title: "SaaS 플랫폼 구축",
    description: "구독 기반 비즈니스 모델 설계부터 결제 시스템까지",
    items: ["멀티테넌시 구조", "결제 시스템 연동", "사용자 관리", "분석 대시보드"],
  },
  {
    title: "스타트업 컨설팅",
    description: "MVP 개발부터 스케일업까지 기술 전략 수립",
    items: ["기술 스택 선정", "MVP 빠른 구축", "개발팀 구성", "투자 유치 지원"],
  },
  {
    title: "기업 아웃소싱",
    description: "검증된 개발팀과 체계적인 프로젝트 관리",
    items: ["전담팀 구성", "애자일 방법론", "품질 보증", "유지보수 지원"],
  },
]

export function Services() {
  return (
    <section id="services" className="w-full py-16 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-7xl mx-auto">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Our Services
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            비즈니스 성장을 위한 토탈 솔루션
          </p>
          <p className="text-muted-foreground max-w-2xl mx-auto mt-2">
            스타트업부터 대기업까지, 각 비즈니스 단계에 맞는 최적의 기술 솔루션을 제공합니다
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {services.map((service, index) => (
            <Card key={index} className="h-full flex flex-col">
              <CardHeader>
                <CardTitle className="text-xl">{service.title}</CardTitle>
                <CardDescription>{service.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-1">
                <ul className="space-y-2">
                  {service.items.map((item, i) => (
                    <li key={i} className="flex items-center text-sm text-foreground">
                      <span className="text-primary mr-2">•</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
