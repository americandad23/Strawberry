import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-16 md:pt-20">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-strawberry-field.jpg"
          alt="Strawberry fields at Wynland Boerdery"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-foreground/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <div className="max-w-4xl mx-auto">
          <p className="text-sm md:text-base uppercase tracking-[0.3em] text-background/90 mb-4 font-medium">
            Mooiberge Strawberry Farm
          </p>
          <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl font-bold text-background mb-6 text-balance leading-tight">
            Wynland Boerdery
          </h1>
          <p className="text-lg md:text-xl text-background/90 mb-10 max-w-2xl mx-auto text-pretty leading-relaxed">
            Fresh Strawberries, Farmstall Goods & Fine Wines in the Stellenbosch Winelands
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              asChild
              size="lg"
              className="bg-background text-foreground hover:bg-background/90 px-8 font-medium"
            >
              <Link href="#products">Browse Produce</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-background text-background hover:bg-background/10 px-8 font-medium bg-transparent"
            >
              <Link href="#products">View Wines</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-background text-background hover:bg-background/10 px-8 font-medium bg-transparent"
            >
              <Link href="#farmstall">Visit the Farmstall</Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce">
        <div className="w-6 h-10 border-2 border-background/60 rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-2 bg-background/60 rounded-full" />
        </div>
      </div>
    </section>
  )
}
