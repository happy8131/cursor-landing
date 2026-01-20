import Link from "next/link"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"

const companyInfo = {
  basic: [
    { label: "법인명", value: "주식회사 럿지" },
    { label: "영문명", value: "LUDGI Inc." },
    { label: "대표자", value: "노상우" },
    { label: "설립연도", value: "2024년" },
  ],
  business: [
    { label: "사업자번호", value: "307-88-03283" },
    { label: "DUNS Number", value: "963415644" },
    { label: "주요 서비스", value: "기술 컨설팅 & SaaS 플랫폼" },
    { label: "사업 분야", value: "SEO, AI, 클라우드, 개발" },
  ],
  contact: [
    { label: "이메일", value: "milli@molluhub.com", href: "mailto:milli@molluhub.com" },
    { label: "대표번호", value: "02-931-9310", href: "tel:02-931-9310" },
    { label: "휴대폰", value: "010-3006-9310", href: "tel:010-3006-9310" },
    { label: "주소", value: "인천 송도 센트로드" },
  ],
}

export default function CompanyPage() {
  return (
    <div className="min-h-screen w-full flex flex-col">
      <Navbar />
      <main className="flex-1">
        {/* Hero */}
        <section className="w-full py-16 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-8 border-b border-border">
          <div className="w-full max-w-4xl mx-auto text-center">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Company Information
            </h1>
            <p className="text-lg text-muted-foreground mb-8">
              신뢰할 수 있는 기술 파트너 — 주식회사 럿지
            </p>
            <Button asChild size="lg">
              <a href="tel:010-3006-9310">비즈니스 문의</a>
            </Button>
          </div>
        </section>

        {/* Info Cards */}
        <section className="w-full py-16 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-8">
          <div className="w-full max-w-5xl mx-auto space-y-8">
            <Card>
              <CardHeader>
                <CardTitle>기본 정보</CardTitle>
                <CardDescription>법인 및 대표 정보</CardDescription>
              </CardHeader>
              <CardContent>
                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {companyInfo.basic.map((item) => (
                    <div key={item.label} className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 py-2 border-b border-border last:border-0">
                      <dt className="text-sm font-medium text-muted-foreground shrink-0 w-24">{item.label}</dt>
                      <dd className="text-foreground">{item.value}</dd>
                    </div>
                  ))}
                </dl>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>사업자 정보</CardTitle>
                <CardDescription>사업자등록 및 사업 분야</CardDescription>
              </CardHeader>
              <CardContent>
                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {companyInfo.business.map((item) => (
                    <div key={item.label} className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 py-2 border-b border-border last:border-0">
                      <dt className="text-sm font-medium text-muted-foreground shrink-0 w-32">{item.label}</dt>
                      <dd className="text-foreground">{item.value}</dd>
                    </div>
                  ))}
                </dl>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>연락처 정보</CardTitle>
                <CardDescription>문의 및 오시는 길</CardDescription>
              </CardHeader>
              <CardContent>
                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {companyInfo.contact.map((item) => (
                    <div key={item.label} className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 py-2 border-b border-border last:border-0">
                      <dt className="text-sm font-medium text-muted-foreground shrink-0 w-24">{item.label}</dt>
                      <dd className="text-foreground">
                        {item.href ? (
                          <a href={item.href} className="hover:text-primary transition-colors">
                            {item.value}
                          </a>
                        ) : (
                          item.value
                        )}
                      </dd>
                    </div>
                  ))}
                </dl>
              </CardContent>
            </Card>

            <div className="text-center pt-4">
              <Button asChild variant="outline" size="lg">
                <Link href="/">홈으로 돌아가기</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
