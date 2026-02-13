import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

export function FarmstallPreview() {
  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <span className="text-accent font-medium text-sm tracking-wider uppercase">
            Visit Us
          </span>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mt-2 mb-4">
            Our Farmstalls
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Explore our farmstall offerings, from fresh produce to handcrafted oak products
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Mooiberge Card */}
          <Link href="/farmstall/mooiberge" className="group">
            <div className="bg-card rounded-xl overflow-hidden border border-border shadow-sm hover:shadow-lg transition-shadow">
              <div className="relative h-56">
                <Image
                  src="/images/mooiberge-farmstall.jpg"
                  alt="Mooiberge Farm Stall"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <h3 className="font-serif text-xl font-semibold text-foreground mb-2">
                  Mooiberge Farm Stall
                </h3>
                <p className="text-muted-foreground text-sm mb-4">
                  Dried fruits, nuts, fresh produce, ice creams and sweets. Where friendly scarecrows welcome you!
                </p>
                <span className="inline-flex items-center text-primary font-medium text-sm group-hover:gap-2 transition-all">
                  Visit Mooiberge <ArrowRight className="w-4 h-4 ml-1" />
                </span>
              </div>
            </div>
          </Link>

          {/* Oak Products Card */}
          <Link href="/farmstall/oak-vats" className="group">
            <div className="bg-card rounded-xl overflow-hidden border border-border shadow-sm hover:shadow-lg transition-shadow">
              <div className="relative h-56">
                <Image
                  src="/images/oak-products.jpg"
                  alt="Oak bowls and utensils"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <h3 className="font-serif text-xl font-semibold text-foreground mb-2">
                  Oak Vats & Casks
                </h3>
                <p className="text-muted-foreground text-sm mb-4">
                  Handcrafted oak bowls, utensils and kitchenware made from repurposed wine barrels.
                </p>
                <span className="inline-flex items-center text-primary font-medium text-sm group-hover:gap-2 transition-all">
                  View Products <ArrowRight className="w-4 h-4 ml-1" />
                </span>
              </div>
            </div>
          </Link>
        </div>
      </div>
    </section>
  )
}
