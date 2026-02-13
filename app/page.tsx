import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { About } from "@/components/about"
import { WinePreview } from "@/components/wine-preview"
import { FarmstallPreview } from "@/components/farmstall-preview"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <Hero />
      <About />
      <WinePreview />
      <FarmstallPreview />
      <Contact />
      <Footer />
    </main>
  )
}
