import { MapPin, Phone, Mail, Clock } from "lucide-react"

const contactInfo = [
  {
    icon: MapPin,
    title: "Location",
    details: ["R44 Baden Powell Drive", "Mooiberge, Stellenbosch", "Western Cape, South Africa"],
  },
  {
    icon: Phone,
    title: "Phone",
    details: ["+27 21 842 2020"],
  },
  {
    icon: Mail,
    title: "Email",
    details: ["info@wynlandboerdery.co.za"],
  },
  {
    icon: Clock,
    title: "Opening Hours",
    details: ["Monday - Friday: 8:00 - 17:00", "Saturday - Sunday: 8:00 - 16:00", "Public Holidays: 9:00 - 15:00"],
  },
]

export function Contact() {
  return (
    <section id="contact" className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-sm uppercase tracking-[0.2em] text-accent font-medium mb-4">
            Visit Us
          </p>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6 text-balance">
            Plan Your Visit
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            We look forward to welcoming you to Wynland Boerdery. Come experience 
            the warmth of our farm and the beauty of the Stellenbosch Winelands.
          </p>
        </div>

        {/* Contact Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {contactInfo.map((info) => (
            <div key={info.title} className="text-center">
              <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <info.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground mb-3">{info.title}</h3>
              <div className="space-y-1">
                {info.details.map((detail) => (
                  <p key={detail} className="text-sm text-muted-foreground">
                    {detail}
                  </p>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Map Placeholder */}
        <div className="relative aspect-[21/9] rounded-lg overflow-hidden bg-muted">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d52954.52477289661!2d18.807999!3d-34.0833!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1dcc5d1e35f7e17d%3A0x1a8df9b0e3f1e8d0!2sStellenbosch%2C%20South%20Africa!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Wynland Boerdery Location"
            className="absolute inset-0"
          />
        </div>
      </div>
    </section>
  )
}
