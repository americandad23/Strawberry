import Image from "next/image"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"

export const metadata = {
  title: "Vintage Wines | Wynland Boerdery",
  description: "Explore our collection of rare vintage wines from the 1970s and 1980s, carefully preserved in our temperature controlled underground cellar.",
}

const vintageWines = [
  {
    estate: "Meerlust Estate",
    years: "1976 - 1989",
    description: "Iconic Stellenbosch estate known for their Rubicon blend",
  },
  {
    estate: "Kanonkop",
    years: "1978 - 1988",
    description: "Legendary Pinotage and Bordeaux-style reds",
  },
  {
    estate: "Rust en Vrede",
    years: "1977 - 1987",
    description: "Historic estate producing exceptional Shiraz",
  },
  {
    estate: "Nederburg",
    years: "1974 - 1989",
    description: "Award-winning wines from Paarl",
  },
  {
    estate: "Simonsig",
    years: "1975 - 1986",
    description: "Pioneer of Cap Classique sparkling wines",
  },
  {
    estate: "Delheim",
    years: "1979 - 1988",
    description: "Family estate with classic Cape blends",
  },
  {
    estate: "Backsberg",
    years: "1976 - 1985",
    description: "Sustainable farming pioneer with premium reds",
  },
  {
    estate: "Alto Estate",
    years: "1972 - 1984",
    description: "High altitude Stellenbosch wines of distinction",
  },
]

export default function VintageWinesPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="relative pt-20 md:pt-24">
        <div className="relative h-80 md:h-96">
          <Image
            src="/images/vintage-cellar.jpg"
            alt="Underground wine cellar"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-foreground/60" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center text-background px-4">
              <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">Vintage Wines</h1>
              <p className="text-lg md:text-xl max-w-2xl mx-auto">
                A treasure trove of South African wine history
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Description Section */}
      <section className="py-16 md:py-24 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-8">
              The Cellar
            </h2>
            <div className="prose prose-lg mx-auto text-foreground/80">
              <p className="text-lg md:text-xl leading-relaxed mb-6">
                Our carefully temperature controlled underground cellar is the resting place of a large number of vintage wines dating from the 1970s through the 1980s.
              </p>
              <p className="text-lg md:text-xl leading-relaxed">
                Here we have wines - some not available anywhere else - from the following Estates waiting to be taken to a good home:
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Wine Estates Grid */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {vintageWines.map((wine, index) => (
              <div
                key={index}
                className="bg-card rounded-xl border border-border p-6 hover:shadow-lg transition-shadow"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
                  </svg>
                </div>
                <h3 className="font-serif text-xl font-semibold text-foreground mb-1">
                  {wine.estate}
                </h3>
                <p className="text-accent font-medium text-sm mb-2">{wine.years}</p>
                <p className="text-muted-foreground text-sm">
                  {wine.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 md:py-24 bg-primary/5">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-6">
              Interested in Our Vintage Collection?
            </h2>
            <p className="text-muted-foreground mb-8">
              Due to the rarity and value of these wines, we handle all vintage wine enquiries personally. Contact us to discuss availability and pricing.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild className="bg-primary hover:bg-primary/90 text-primary-foreground">
                <Link href="/#contact">Contact Us</Link>
              </Button>
              <Button asChild variant="outline">
                <Link href="/wine/specials">View Current Specials</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
