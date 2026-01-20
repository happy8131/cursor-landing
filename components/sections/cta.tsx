import { Button } from "@/components/ui/button"

export function CTA() {
  return (
    <section id="contact" className="w-full py-16 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-4xl mx-auto">
        <div className="text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            프로젝트를 시작할 준비가 되셨나요?
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            럿지의 전문가들이 귀사의 비즈니스 성장을 위한 최적의 기술 솔루션을 제안해드립니다.
            지금 바로 문의하시고 무료 컨설팅을 받아보세요.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button asChild size="lg" className="text-base sm:text-lg px-8 sm:px-10 py-6 sm:py-7">
              <a href="tel:010-3006-9310">무료 컨설팅 신청</a>
            </Button>
            <a
              href="tel:010-3006-9310"
              className="text-muted-foreground hover:text-foreground transition-colors font-medium"
            >
              010-3006-9310
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
