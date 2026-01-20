import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

const features = [
  {
    title: "AI-Powered Analytics",
    description:
      "Get instant insights from your website data with our advanced AI algorithms that understand your business context.",
  },
  {
    title: "Real-Time Monitoring",
    description:
      "Track your website performance in real-time with live dashboards and instant alerts for critical metrics.",
  },
  {
    title: "Sales Intelligence",
    description:
      "Uncover hidden opportunities and optimize your sales funnel with intelligent data analysis and recommendations.",
  },
  {
    title: "Custom Reports",
    description:
      "Create beautiful, shareable reports tailored to your needs with our flexible reporting engine.",
  },
  {
    title: "Team Collaboration",
    description:
      "Work together seamlessly with your team using shared dashboards, annotations, and collaborative features.",
  },
  {
    title: "Enterprise Security",
    description:
      "Bank-level encryption and compliance with industry standards to keep your data safe and secure.",
  },
]

export function Features() {
  return (
    <section id="features" className="w-full py-16 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-7xl mx-auto">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Powerful Features
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Everything you need to understand your data and grow your business
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="h-full">
              <CardHeader>
                <CardTitle className="text-xl">{feature.title}</CardTitle>
                <CardDescription>{feature.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
