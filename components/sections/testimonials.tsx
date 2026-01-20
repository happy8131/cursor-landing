import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
} from "@/components/ui/card"

const testimonials = [
  {
    quote:
      "StatsAI transformed how we understand our website performance. The AI insights are incredibly accurate and actionable.",
    author: "Sarah Chen",
    role: "CEO, TechStart Inc.",
    company: "TechStart Inc.",
  },
  {
    quote:
      "The real-time monitoring saved us from a major outage. This tool is essential for our operations.",
    author: "Michael Rodriguez",
    role: "CTO, Digital Solutions",
    company: "Digital Solutions",
  },
  {
    quote:
      "Best analytics platform we've used. The custom reports make it easy to share insights with stakeholders.",
    author: "Emily Johnson",
    role: "Marketing Director, Growth Co.",
    company: "Growth Co.",
  },
]

export function Testimonials() {
  return (
    <section className="w-full py-16 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-7xl mx-auto">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Loved by Teams Worldwide
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            See what our customers have to say about StatsAI
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="h-full">
              <CardHeader>
                <CardDescription className="text-base leading-relaxed">
                  "{testimonial.quote}"
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="mt-4">
                  <p className="font-semibold text-foreground">
                    {testimonial.author}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {testimonial.role}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
