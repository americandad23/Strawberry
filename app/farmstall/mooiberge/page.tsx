import Image from "next/image"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"

export const metadata = {
  title: "Mooiberge Farm Stall | Wynland Boerdery",
  description: "Visit the Mooiberge Farmstall for dried fruits, nuts, fresh produce, ice creams, sweets and friendly scarecrows.",
}

const features = [
  {
    title: "Dried Fruits & Nuts",
    description: "A wonderful selection of locally sourced dried fruits and premium nuts.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
      </svg>
    ),
  },
  {
    title: "Fresh Fruits",
    description: "Seasonal fresh fruits picked from our farm and local suppliers.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
  },
  {
    title: "Cold Drinks",
    description: "Refreshing beverages to cool you down on a warm Winelands day.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    title: "Ice Creams",
    description: "Delicious ice creams in a variety of flavours - perfect for all ages.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    ),
  },
  {
    title: "Sweets & Treats",
    description: "Traditional sweets and confectionery to satisfy your sweet tooth.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 15.546c-.523 0-1.046.151-1.5.454a2.704 2.704 0 01-3 0 2.704 2.704 0 00-3 0 2.704 2.704 0 01-3 0 2.704 2.704 0 00-3 0 2.704 2.704 0 01-3 0 2.701 2.701 0 00-1.5-.454M9 6v2m3-2v2m3-2v2M9 3h.01M12 3h.01M15 3h.01M21 21v-7a2 2 0 00-2-2H5a2 2 0 00-2 2v7h18z" />
      </svg>
    ),
  },
  {
    title: "Friendly Scarecrows",
    description: "Be greeted by the friendliest scarecrows this side of anywhere!",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
]

export default function MooibergePage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="relative pt-20 md:pt-24">
        <div className="relative h-80 md:h-96">
          <Image
            src="/images/mooiberge-farmstall.jpg"
            alt="Mooiberge Farm Stall entrance"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-foreground/50" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center text-background px-4">
              <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">Mooiberge Farm Stall</h1>
              <p className="text-lg md:text-xl max-w-2xl mx-auto">
                Where friendly scarecrows welcome you to a world of farm-fresh delights
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-6">
                  Welcome to Mooiberge
                </h2>
                <div className="space-y-4 text-foreground/80">
                  <p className="text-lg leading-relaxed">
                    At the Mooiberge Farmstall the visitor will be greeted by the friendliest scarecrows this side of anywhere.
                  </p>
                  <p className="text-lg leading-relaxed">
                    Inside they will find a large selection of dried fruits and nuts, fruits and cold drinks, ice creams and sweets.
                  </p>
                  <p className="text-lg leading-relaxed">
                    Whether you are passing through the Winelands or making a special trip, Mooiberge is the perfect stop for a refreshing treat and some farm-fresh goodies to take home.
                  </p>
                </div>
              </div>
              <div className="relative h-80 lg:h-96 rounded-xl overflow-hidden">
                <Image
                  src="/images/mooiberge-interior.jpg"
                  alt="Inside Mooiberge Farm Stall"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What We Offer */}
      <section className="py-16 md:py-24 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
              What You Will Find
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Mooiberge offers a wonderful selection of treats for the whole family
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-card rounded-xl border border-border p-6 hover:shadow-lg transition-shadow"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4 text-primary">
                  {feature.icon}
                </div>
                <h3 className="font-serif text-xl font-semibold text-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
              A Glimpse Inside
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-5xl mx-auto">
            <div className="relative h-64 rounded-xl overflow-hidden">
              <Image
                src="/images/dried-fruits.jpg"
                alt="Dried fruits selection"
                fill
                className="object-cover hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="relative h-64 rounded-xl overflow-hidden">
              <Image
                src="/images/farmstall.jpg"
                alt="Farmstall products"
                fill
                className="object-cover hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="relative h-64 rounded-xl overflow-hidden">
              <Image
                src="/images/fresh-strawberries.jpg"
                alt="Fresh produce"
                fill
                className="object-cover hover:scale-105 transition-transform duration-300"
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
              Come Visit Us
            </h2>
            <p className="text-muted-foreground mb-8">
              The Mooiberge Farmstall is open daily and we would love to welcome you and your family.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild className="bg-primary hover:bg-primary/90 text-primary-foreground">
                <Link href="/#contact">Get Directions</Link>
              </Button>
              <Button asChild variant="outline">
                <Link href="/farmstall/oak-vats">View Oak Products</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
