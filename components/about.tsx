import Image from "next/image"

export function About() {
  return (
    <section id="about" className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <div className="relative aspect-[4/3] rounded-lg overflow-hidden">
            <Image
              src="/images/farm-landscape.jpg"
              alt="Historic Wynland Boerdery farm landscape"
              fill
              className="object-cover"
            />
          </div>

          {/* Content */}
          <div className="space-y-6">
            <p className="text-sm uppercase tracking-[0.2em] text-accent font-medium">
              Our Heritage
            </p>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground text-balance leading-tight">
              A Historic Family Farm in the Heart of Stellenbosch
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Wynland Boerdery is a historic Zetler family farm nestled in the breathtaking 
                Stellenbosch Winelands. For generations, our family has cultivated this land 
                with love and dedication, producing some of the finest seasonal strawberries 
                in the Western Cape.
              </p>
              <p>
                More than just a farm, Wynland Boerdery offers a relaxed, family-friendly 
                experience where visitors can connect with the land, taste fresh produce 
                straight from the fields, and discover the simple pleasures of farm life.
              </p>
              <p>
                Our commitment to quality extends from our strawberry fields to our farmstall, 
                where we showcase an array of artisanal products, estate wines, and locally 
                crafted goods that reflect the rich agricultural heritage of our region.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-border">
              <div>
                <p className="font-serif text-3xl md:text-4xl font-bold text-primary">50+</p>
                <p className="text-sm text-muted-foreground mt-1">Years of Farming</p>
              </div>
              <div>
                <p className="font-serif text-3xl md:text-4xl font-bold text-primary">1000+</p>
                <p className="text-sm text-muted-foreground mt-1">Happy Visitors Daily</p>
              </div>
              <div>
                <p className="font-serif text-3xl md:text-4xl font-bold text-primary">100%</p>
                <p className="text-sm text-muted-foreground mt-1">Fresh & Local</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
