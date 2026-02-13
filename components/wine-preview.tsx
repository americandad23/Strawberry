import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function WinePreview() {
  return (
    <section className="py-16 md:py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <span className="text-accent font-medium text-sm tracking-wider uppercase">
            Wine Collection
          </span>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mt-2 mb-4">
            From Our Cellar
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Discover our selection of fine wines, from current specials to rare vintage treasures
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Wine Specials Card */}
          <Link href="/wine/specials" className="group">
            <div className="relative h-72 rounded-xl overflow-hidden">
              <Image
                src="/images/wine-specials.jpg"
                alt="Wine specials"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="font-serif text-2xl font-bold text-background mb-2">
                  Wine Specials
                </h3>
                <p className="text-background/80 text-sm mb-4">
                  Great prices on single bottles and cases
                </p>
                <span className="inline-flex items-center text-background font-medium text-sm group-hover:gap-2 transition-all">
                  View Specials <ArrowRight className="w-4 h-4 ml-1" />
                </span>
              </div>
            </div>
          </Link>

          {/* Vintage Wines Card */}
          <Link href="/wine/vintage" className="group">
            <div className="relative h-72 rounded-xl overflow-hidden">
              <Image
                src="/images/vintage-cellar.jpg"
                alt="Vintage wine cellar"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="font-serif text-2xl font-bold text-background mb-2">
                  Vintage Wines
                </h3>
                <p className="text-background/80 text-sm mb-4">
                  Rare wines from the 1970s and 1980s
                </p>
                <span className="inline-flex items-center text-background font-medium text-sm group-hover:gap-2 transition-all">
                  Explore Collection <ArrowRight className="w-4 h-4 ml-1" />
                </span>
              </div>
            </div>
          </Link>
        </div>
      </div>
    </section>
  )
}
