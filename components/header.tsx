"use client"

import React from "react"

import { useState, useRef, useEffect } from "react"
import Link from "next/link"
import { useRouter, usePathname } from "next/navigation"
import { Menu, X, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"

const wineLinks = [
  { href: "/wine/specials", label: "Specials" },
  { href: "/wine/vintage", label: "Vintage Wines" },
]

const farmstallLinks = [
  { href: "/farmstall/mooiberge", label: "Mooiberge" },
  { href: "/farmstall/oak-vats", label: "Oak Vats & Casks" },
]

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [wineDropdownOpen, setWineDropdownOpen] = useState(false)
  const [farmstallDropdownOpen, setFarmstallDropdownOpen] = useState(false)
  const [mobileWineOpen, setMobileWineOpen] = useState(false)
  const [mobileFarmstallOpen, setMobileFarmstallOpen] = useState(false)
  const [logoClickCount, setLogoClickCount] = useState(0)
  const logoClickTimeoutRef = useRef<NodeJS.Timeout | null>(null)
  
  const wineDropdownRef = useRef<HTMLDivElement>(null)
  const farmstallDropdownRef = useRef<HTMLDivElement>(null)
  
  const router = useRouter()
  const pathname = usePathname()

  const handleLogoClick = (e: React.MouseEvent) => {
    e.preventDefault()
    
    if (logoClickTimeoutRef.current) {
      clearTimeout(logoClickTimeoutRef.current)
    }
    
    const newCount = logoClickCount + 1
    setLogoClickCount(newCount)
    
    if (newCount >= 3) {
      setLogoClickCount(0)
      router.push("/admin/dashboard")
    } else {
      logoClickTimeoutRef.current = setTimeout(() => {
        setLogoClickCount(0)
        router.push("/")
      }, 500)
    }
  }

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (wineDropdownRef.current && !wineDropdownRef.current.contains(event.target as Node)) {
        setWineDropdownOpen(false)
      }
      if (farmstallDropdownRef.current && !farmstallDropdownRef.current.contains(event.target as Node)) {
        setFarmstallDropdownOpen(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith("/#")) {
      e.preventDefault()
      const hash = href.substring(2)
      
      if (pathname === "/") {
        const element = document.getElementById(hash)
        if (element) {
          element.scrollIntoView({ behavior: "smooth" })
        }
      } else {
        router.push("/")
        setTimeout(() => {
          const element = document.getElementById(hash)
          if (element) {
            element.scrollIntoView({ behavior: "smooth" })
          }
        }, 100)
      }
      setIsMenuOpen(false)
    }
  }

  const closeAllDropdowns = () => {
    setWineDropdownOpen(false)
    setFarmstallDropdownOpen(false)
    setIsMenuOpen(false)
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 md:h-20">
          <button onClick={handleLogoClick} className="flex items-center gap-2 cursor-pointer">
            <span className="font-serif text-xl md:text-2xl font-bold text-primary tracking-tight">
              Wynland Boerdery
            </span>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link
              href="/#about"
              onClick={(e) => handleNavClick(e, "/#about")}
              className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors"
            >
              About
            </Link>

            {/* Wine Dropdown */}
            <div className="relative" ref={wineDropdownRef}>
              <button
                onClick={() => {
                  setWineDropdownOpen(!wineDropdownOpen)
                  setFarmstallDropdownOpen(false)
                }}
                className="flex items-center gap-1 text-sm font-medium text-foreground/80 hover:text-primary transition-colors"
              >
                Wine
                <ChevronDown className={`h-4 w-4 transition-transform ${wineDropdownOpen ? "rotate-180" : ""}`} />
              </button>
              {wineDropdownOpen && (
                <div className="absolute top-full left-0 mt-2 w-48 bg-card rounded-lg shadow-lg border border-border py-2">
                  {wineLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={closeAllDropdowns}
                      className="block px-4 py-2 text-sm text-foreground/80 hover:bg-secondary hover:text-primary transition-colors"
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Farmstall Dropdown */}
            <div className="relative" ref={farmstallDropdownRef}>
              <button
                onClick={() => {
                  setFarmstallDropdownOpen(!farmstallDropdownOpen)
                  setWineDropdownOpen(false)
                }}
                className="flex items-center gap-1 text-sm font-medium text-foreground/80 hover:text-primary transition-colors"
              >
                Farmstalls
                <ChevronDown className={`h-4 w-4 transition-transform ${farmstallDropdownOpen ? "rotate-180" : ""}`} />
              </button>
              {farmstallDropdownOpen && (
                <div className="absolute top-full left-0 mt-2 w-48 bg-card rounded-lg shadow-lg border border-border py-2">
                  {farmstallLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={closeAllDropdowns}
                      className="block px-4 py-2 text-sm text-foreground/80 hover:bg-secondary hover:text-primary transition-colors"
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              href="/#contact"
              onClick={(e) => handleNavClick(e, "/#contact")}
              className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors"
            >
              Contact
            </Link>

            <Button asChild className="bg-primary hover:bg-primary/90 text-primary-foreground">
              <Link href="/#contact" onClick={(e) => handleNavClick(e, "/#contact")}>Visit Us</Link>
            </Button>
          </nav>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden py-4 border-t border-border">
            <div className="flex flex-col gap-2">
              <Link
                href="/#about"
                onClick={(e) => handleNavClick(e, "/#about")}
                className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors py-2"
              >
                About
              </Link>

              {/* Mobile Wine Dropdown */}
              <div>
                <button
                  onClick={() => setMobileWineOpen(!mobileWineOpen)}
                  className="flex items-center justify-between w-full text-sm font-medium text-foreground/80 hover:text-primary transition-colors py-2"
                >
                  Wine
                  <ChevronDown className={`h-4 w-4 transition-transform ${mobileWineOpen ? "rotate-180" : ""}`} />
                </button>
                {mobileWineOpen && (
                  <div className="pl-4 flex flex-col gap-1 mt-1">
                    {wineLinks.map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={() => setIsMenuOpen(false)}
                        className="text-sm text-foreground/70 hover:text-primary transition-colors py-1.5"
                      >
                        {link.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* Mobile Farmstall Dropdown */}
              <div>
                <button
                  onClick={() => setMobileFarmstallOpen(!mobileFarmstallOpen)}
                  className="flex items-center justify-between w-full text-sm font-medium text-foreground/80 hover:text-primary transition-colors py-2"
                >
                  Farmstalls
                  <ChevronDown className={`h-4 w-4 transition-transform ${mobileFarmstallOpen ? "rotate-180" : ""}`} />
                </button>
                {mobileFarmstallOpen && (
                  <div className="pl-4 flex flex-col gap-1 mt-1">
                    {farmstallLinks.map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={() => setIsMenuOpen(false)}
                        className="text-sm text-foreground/70 hover:text-primary transition-colors py-1.5"
                      >
                        {link.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link
                href="/#contact"
                onClick={(e) => handleNavClick(e, "/#contact")}
                className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors py-2"
              >
                Contact
              </Link>

              <Button asChild className="bg-primary hover:bg-primary/90 text-primary-foreground w-full mt-2">
                <Link href="/#contact" onClick={(e) => handleNavClick(e, "/#contact")}>
                  Visit Us
                </Link>
              </Button>
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}
