import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { Services } from "@/components/sections/services"
import { Brands } from "@/components/sections/brands"
import { CTA } from "@/components/sections/cta"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <div className="min-h-screen w-full flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Services />
        <Brands />
        <CTA />
      </main>
      <Footer />
    </div>
  )
}
