import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const faqs = [
  {
    question: "How does StatsAI analyze website data?",
    answer:
      "StatsAI uses advanced machine learning algorithms to analyze your website traffic, user behavior, and conversion patterns. Our AI understands context and provides actionable insights tailored to your business goals.",
  },
  {
    question: "Can I integrate StatsAI with my existing tools?",
    answer:
      "Yes! StatsAI integrates with popular tools like Google Analytics, Shopify, Stripe, and many more. We also offer a robust API for custom integrations.",
  },
  {
    question: "Is my data secure?",
    answer:
      "Absolutely. We use bank-level encryption, comply with GDPR and SOC 2 standards, and never share your data with third parties. Your privacy and security are our top priorities.",
  },
  {
    question: "What happens during the free trial?",
    answer:
      "During the 14-day free trial, you get full access to all features of your chosen plan. No credit card required. Cancel anytime during the trial with no charges.",
  },
  {
    question: "Can I change plans later?",
    answer:
      "Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately, and we'll prorate any charges or credits.",
  },
  {
    question: "Do you offer support?",
    answer:
      "Yes! All plans include email support. Professional and Enterprise plans include priority support, and Enterprise includes 24/7 phone support and a dedicated account manager.",
  },
]

export function FAQ() {
  return (
    <section id="faq" className="w-full py-16 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="w-full max-w-3xl mx-auto">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-muted-foreground">
            Everything you need to know about StatsAI
          </p>
        </div>

        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`}>
              <AccordionTrigger className="text-left">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
