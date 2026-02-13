import Image from "next/image"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { WineOrderForm } from "@/components/wine-order-form"

export const metadata = {
  title: "Wine Specials | Wynland Boerdery",
  description: "Browse our current wine specials with great prices on single bottles and cases.",
}

const wineSpecials = [
  {
    id: 1,
    name: "Stellenbosch Cabernet Sauvignon 2019",
    description: "Rich and full-bodied with notes of blackcurrant and cedar.",
    image: "/images/wine-collection.jpg",
    singlePrice: 145,
    casePrice: 1450,
  },
  {
    id: 2,
    name: "Chenin Blanc Reserve 2021",
    description: "Crisp and refreshing with tropical fruit and honey undertones.",
    image: "/images/wine-specials.jpg",
    singlePrice: 98,
    casePrice: 980,
  },
  {
    id: 3,
    name: "Pinotage 2020",
    description: "South Africa's signature grape with smoky, plum flavours.",
    image: "/images/wine-collection.jpg",
    singlePrice: 125,
    casePrice: 1250,
  },
  {
    id: 4,
    name: "Sauvignon Blanc 2022",
    description: "Zesty and aromatic with green fig and passion fruit notes.",
    image: "/images/wine-specials.jpg",
    singlePrice: 85,
    casePrice: 850,
  },
  {
    id: 5,
    name: "Merlot 2019",
    description: "Soft tannins with cherry and chocolate flavours.",
    image: "/images/wine-collection.jpg",
    singlePrice: 110,
    casePrice: 1100,
  },
  {
    id: 6,
    name: "Shiraz 2018",
    description: "Bold and spicy with dark berry and pepper notes.",
    image: "/images/wine-specials.jpg",
    singlePrice: 135,
    casePrice: 1350,
  },
]

export default function WineSpecialsPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="relative pt-20 md:pt-24">
        <div className="relative h-64 md:h-80">
          <Image
            src="/images/wine-specials.jpg"
            alt="Wine specials display"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-foreground/50" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center text-background">
              <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">Wine Specials</h1>
              <p className="text-lg md:text-xl max-w-2xl mx-auto px-4">
                Exceptional wines at special prices - available by the bottle or case
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Wine Products Grid */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
              Current Specials
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Order single bottles or save with a case of 12. All prices in South African Rand.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {wineSpecials.map((wine) => (
              <div
                key={wine.id}
                className="bg-card rounded-xl overflow-hidden border border-border shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="relative h-48">
                  <Image
                    src={wine.image || "/placeholder.svg"}
                    alt={wine.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-serif text-xl font-semibold text-foreground mb-2">
                    {wine.name}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4">
                    {wine.description}
                  </p>
                  <div className="flex justify-between items-center pt-4 border-t border-border">
                    <div>
                      <p className="text-xs text-muted-foreground">Single Bottle</p>
                      <p className="text-lg font-bold text-primary">R{wine.singlePrice}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-muted-foreground">Case (12 bottles)</p>
                      <p className="text-lg font-bold text-accent">R{wine.casePrice}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order Form Section */}
          <div className="max-w-3xl mx-auto">
            <div className="bg-card rounded-xl border border-border p-8">
              <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground mb-2 text-center">
                Place Your Order
              </h2>
              <p className="text-muted-foreground text-center mb-8">
                Select the wines you would like to order and we will contact you to confirm.
              </p>
              <WineOrderForm wines={wineSpecials} />
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
