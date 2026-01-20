import Link from "next/link"

const footerLinks = {
  services: [
    { label: "SEO & 마케팅 자동화", href: "/#services" },
    { label: "풀스택 개발", href: "/#services" },
    { label: "클라우드 & DevOps", href: "/#services" },
    { label: "SaaS 플랫폼 구축", href: "/#services" },
    { label: "스타트업 컨설팅", href: "/#services" },
    { label: "기업 아웃소싱", href: "/#services" },
  ],
  company: [
    { label: "회사 소개", href: "/company" },
    { label: "BKNIL", href: "/#brands" },
    { label: "LUDGI Labs", href: "/#brands" },
  ],
}

export function Footer() {
  return (
    <footer className="w-full border-t border-border bg-muted/30">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="text-xl font-bold text-foreground block mb-4">
              주식회사 럿지
            </Link>
            <p className="text-sm text-muted-foreground mb-4">
              혁신적인 기술 솔루션으로 비즈니스의 미래를 만들어갑니다
            </p>
            <p className="text-sm text-muted-foreground">LUDGI Inc.</p>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">서비스</h3>
            <ul className="space-y-2">
              {footerLinks.services.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">회사</h3>
            <ul className="space-y-2">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">연락처</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a href="mailto:milli@molluhub.com" className="hover:text-foreground transition-colors">
                  milli@molluhub.com
                </a>
              </li>
              <li>
                <a href="tel:02-931-9310" className="hover:text-foreground transition-colors">
                  02-931-9310
                </a>
              </li>
              <li>
                <a href="tel:010-3006-9310" className="hover:text-foreground transition-colors">
                  010-3006-9310
                </a>
              </li>
              <li>인천 송도 센트로드</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} 주식회사 럿지 (LUDGI Inc.). All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground">
            사업자번호 307-88-03283 | DUNS 963415644
          </p>
        </div>
      </div>
    </footer>
  )
}
