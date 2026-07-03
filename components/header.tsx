"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Menu, X, ArrowLeft } from "lucide-react"
import { LogoIcon } from "./logo"

const navLinks = [
  { name: "الرئيسية", href: "#home" },
  { name: "خدماتنا", href: "#services" },
  { name: "أعمالنا", href: "#work" },
  { name: "منهجيتنا", href: "#method" },
  { name: "تواصل معنا", href: "#contact" },
]

const WHATSAPP_LINK = "https://wa.me/message/4V63IWEKIYGPB1"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (id: string) => {
    const section = document.getElementById(id)
    if (!section) return

    const headerOffset = 90
    const sectionTop = section.getBoundingClientRect().top + window.scrollY

    window.scrollTo({
      top: sectionTop - headerOffset,
      behavior: "smooth",
    })

    setIsMenuOpen(false)
  }

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-[#0B1F24]/95 backdrop-blur-md shadow-lg" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between h-20">
          {/* Logo - Using actual logo image */}
          <Link href="/" className="flex items-center gap-3">
            <LogoIcon size={44} variant="colored" />
            <div className="flex flex-col">
              <span className="text-xl font-bold text-[#F4F1EC]">InStoryo</span>
              <span className="text-xs tracking-[0.3em] text-[#1DB7A6]">DESIGN</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => scrollToSection(link.href.replace("#", ""))}
                className="text-[#F4F1EC] hover:text-[#1DB7A6] transition-colors text-sm font-medium"
              >
                {link.name}
              </button>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden lg:block">
            <Link
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-transparent border border-[#1DB7A6] text-[#F4F1EC] px-5 py-2.5 rounded-full hover:bg-[#1DB7A6]/10 transition-all text-sm font-medium"
            >
              <span>اطلب خدمتك</span>
              <ArrowLeft className="w-4 h-4" />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-2 text-[#F4F1EC]"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden absolute top-full right-0 left-0 bg-[#0B1F24]/98 backdrop-blur-md border-t border-[#1DB7A6]/20">
          <nav className="container mx-auto px-4 py-6 flex flex-col gap-4">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => scrollToSection(link.href.replace("#", ""))}
                className="text-[#F4F1EC] hover:text-[#1DB7A6] transition-colors text-lg font-medium py-2 text-right"
              >
                {link.name}
              </button>
            ))}
            <Link
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-[#FF8A00] text-[#0B1F24] px-6 py-3 rounded-full hover:bg-[#FF8A00]/90 transition-all text-base font-bold mt-4"
            >
              <span>اطلب خدمتك</span>
              <ArrowLeft className="w-5 h-5" />
            </Link>
          </nav>
        </div>
      )}
    </header>
  )
}
