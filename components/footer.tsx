import Link from "next/link"
import { Facebook, Instagram } from "lucide-react"

const navLinks = [
  { href: "/#about", label: "About" },
  { href: "/wine/specials", label: "Wine Specials" },
  { href: "/wine/vintage", label: "Vintage Wines" },
  { href: "/farmstall/mooiberge", label: "Mooiberge Farmstall" },
  { href: "/farmstall/oak-vats", label: "Oak Products" },
  { href: "/#contact", label: "Contact" },
]

const socialLinks = [
  { href: "https://facebook.com", icon: Facebook, label: "Facebook" },
  { href: "https://instagram.com", icon: Instagram, label: "Instagram" },
]

export function Footer() {
  return (
    <footer className="bg-foreground text-background">
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid md:grid-cols-3 gap-10 md:gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="inline-block">
              <span className="font-serif text-2xl font-bold tracking-tight">
                Wynland Boerdery
              </span>
            </Link>
            <p className="text-background/70 text-sm leading-relaxed">
              Fresh strawberries, farmstall goods & fine wines in the Stellenbosch Winelands. 
              A historic Zetler family farm experience.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <nav className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-background/70 hover:text-background transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Social & Contact */}
          <div className="space-y-4">
            <h3 className="font-semibold">Connect With Us</h3>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-background/10 rounded-full flex items-center justify-center hover:bg-background/20 transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
            <div className="text-sm text-background/70 space-y-1">
              <p>+27 21 842 2020</p>
              <p>info@wynlandboerdery.co.za</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-background/10 mt-10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-background/60">
            &copy; {new Date().getFullYear()} Wynland Boerdery. All rights reserved.
          </p>
          <p className="text-sm text-background/60">
            Mooiberge Strawberry Farm, Stellenbosch
          </p>
        </div>
      </div>
    </footer>
  )
}
