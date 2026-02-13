import Image from "next/image"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"

export const metadata = {
  title: "Oak Vats & Casks | Wynland Boerdery",
  description: "Handcrafted oak bowls, utensils and kitchenware made from repurposed wine barrels.",
}

const oakProducts = [
  {
    name: "Oak Serving Bowl - Large",
    description: "Beautiful hand-turned bowl perfect for salads or fruit display",
    size: "35cm diameter",
  },
  {
    name: "Oak Serving Bowl - Medium",
    description: "Versatile medium bowl for everyday use",
    size: "25cm diameter",
  },
  {
    name: "Oak Serving Bowl - Small",
    description: "Ideal for nuts, olives or dips",
    size: "15cm diameter",
  },
  {
    name: "Oak Cutting Board",
    description: "Solid oak chopping board with natural grain patterns",
    size: "40cm x 30cm",
  },
  {
    name: "Oak Cheese Board",
    description: "Elegant serving board for cheese and charcuterie",
    size: "35cm x 20cm",
  },
  {
    name: "Oak Salad Servers",
    description: "Hand-carved spoon and fork set",
    size: "30cm length",
  },
  {
    name: "Oak Serving Spoons",
    description: "Set of 3 cooking and serving spoons",
    size: "Various sizes",
  },
  {
    name: "Oak Salt & Pepper Set",
    description: "Miniature bowls with small spoons",
    size: "8cm diameter each",
  },
  {
    name: "Oak Wine Bottle Holder",
    description: "Rustic holder made from barrel staves",
    size: "Holds 1 bottle",
  },
  {
    name: "Oak Coaster Set",
    description: "Set of 6 barrel-end coasters",
    size: "10cm diameter",
  },
  {
    name: "Oak Napkin Rings",
    description: "Set of 6 hand-turned rings",
    size: "5cm diameter",
  },
  {
    name: "Oak Mortar & Pestle",
    description: "Traditional grinding set for spices",
    size: "12cm diameter",
  },
]

export default function OakVatsPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="relative pt-20 md:pt-24">
        <div className="relative h-80 md:h-96">
          <Image
            src="/images/oak-products.jpg"
            alt="Oak bowls and utensils"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-foreground/50" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center text-background px-4">
              <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">Oak Vats & Casks</h1>
              <p className="text-lg md:text-xl max-w-2xl mx-auto">
                Handcrafted oak products from the Winelands
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-6">
              From Wine Barrel to Kitchen
            </h2>
            <p className="text-lg text-foreground/80 leading-relaxed mb-6">
              Our collection of oak bowls and utensils are lovingly crafted from repurposed wine barrels that once held some of the finest wines of the Cape Winelands.
            </p>
            <p className="text-lg text-foreground/80 leading-relaxed">
              Each piece carries the character and history of the oak, with beautiful grain patterns and the subtle warmth that only aged wood can provide. These handcrafted items make perfect gifts or functional additions to any kitchen.
            </p>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-16 md:py-24 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
              Our Oak Collection
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Each piece is unique, handcrafted with care from genuine wine barrel oak
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {oakProducts.map((product, index) => (
              <div
                key={index}
                className="bg-card rounded-xl border border-border p-6 hover:shadow-lg transition-shadow"
              >
                <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                  </svg>
                </div>
                <h3 className="font-serif text-lg font-semibold text-foreground mb-2">
                  {product.name}
                </h3>
                <p className="text-muted-foreground text-sm mb-3">
                  {product.description}
                </p>
                <p className="text-xs text-accent font-medium">
                  {product.size}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Image Gallery */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="relative h-80 rounded-xl overflow-hidden">
              <Image
                src="/images/oak-products.jpg"
                alt="Oak serving bowls"
                fill
                className="object-cover"
              />
            </div>
            <div className="relative h-80 rounded-xl overflow-hidden">
              <Image
                src="/images/farmstall.jpg"
                alt="Oak products display"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24 bg-primary/5">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-6">
              Visit Our Farmstall
            </h2>
            <p className="text-muted-foreground mb-8">
              All oak products are available at the Mooiberge Farmstall. Come see them in person and find the perfect piece for your home.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild className="bg-primary hover:bg-primary/90 text-primary-foreground">
                <Link href="/#contact">Get Directions</Link>
              </Button>
              <Button asChild variant="outline">
                <Link href="/farmstall/mooiberge">Back to Mooiberge</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
