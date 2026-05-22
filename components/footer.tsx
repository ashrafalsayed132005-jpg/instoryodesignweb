"use client"

import Link from "next/link"
import { LogoIcon } from "./logo"

const footerLinks = {
  company: [
    { name: "من نحن", href: "#" },
    { name: "منهجيتنا", href: "#method" },
  ],
  services: [
    { name: "الهوية البصرية", href: "#services" },
    { name: "السوشيال ميديا", href: "#services" },
    { name: "التغليف والمطبوعات", href: "#services" },
  ],
  contact: [
    { name: "instoryodesign@gmail.com", href: "mailto:instoryodesign@gmail.com" },
    { name: "01014354521", href: "tel:+2001014354521" },
  ],
}

export function Footer() {
  return (
    <footer className="py-16 md:py-20 border-t border-[#1DB7A6]/10">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-12 mb-12">
          {/* Logo & Description - Using white version */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-4">
              <LogoIcon size={36} />
              <div className="flex flex-col">
                <span className="text-lg font-bold text-[#F4F1EC]">InStoryo</span>
                <span className="text-[10px] tracking-[0.25em] text-[#1DB7A6]">DESIGN</span>
              </div>
            </Link>
            <p className="text-[#A7E6C9]/60 text-sm leading-relaxed">
              نصنع هويات بصرية، سوشيال ميديا، وأنظمة تغليف للمشاريع الطموحة.
            </p>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="text-[#F4F1EC] font-bold mb-4">الشركة</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-[#A7E6C9]/60 hover:text-[#1DB7A6] transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div>
            <h4 className="text-[#F4F1EC] font-bold mb-4">الخدمات</h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-[#A7E6C9]/60 hover:text-[#1DB7A6] transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Links */}
          <div>
            <h4 className="text-[#F4F1EC] font-bold mb-4">تواصل معنا</h4>
            <ul className="space-y-3">
              {footerLinks.contact.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-[#A7E6C9]/60 hover:text-[#1DB7A6] transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
            
            {/* Social Icons */}
            <div className="flex gap-3 mt-6">
              <a
                href="#"
                className="w-9 h-9 rounded-full bg-[#0F3B43] flex items-center justify-center text-[#A7E6C9]/60 hover:text-[#1DB7A6] hover:bg-[#0F3B43]/80 transition-all"
                aria-label="LinkedIn"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-full bg-[#0F3B43] flex items-center justify-center text-[#A7E6C9]/60 hover:text-[#1DB7A6] hover:bg-[#0F3B43]/80 transition-all"
                aria-label="Behance"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M22 7h-7v-2h7v2zm1.726 10c-.442 1.297-2.029 3-5.101 3-3.074 0-5.564-1.729-5.564-5.675 0-3.91 2.325-5.92 5.466-5.92 3.082 0 4.964 1.782 5.375 4.426.078.506.109 1.188.095 2.14h-8.027c.13 3.211 3.483 3.312 4.588 2.029h3.168zm-7.686-4h4.965c-.105-1.547-1.136-2.219-2.477-2.219-1.466 0-2.277.768-2.488 2.219zm-9.574 6.988h-6.466v-14.967h6.953c5.476.081 5.58 5.444 2.72 6.906 3.461 1.26 3.577 8.061-3.207 8.061zm-3.466-8.988h3.584c2.508 0 2.906-3-.312-3h-3.272v3zm3.391 3h-3.391v3.016h3.341c3.055 0 2.868-3.016.05-3.016z"/>
                </svg>
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-full bg-[#0F3B43] flex items-center justify-center text-[#A7E6C9]/60 hover:text-[#1DB7A6] hover:bg-[#0F3B43]/80 transition-all"
                aria-label="Dribbble"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0c-6.628 0-12 5.373-12 12s5.372 12 12 12 12-5.373 12-12-5.372-12-12-12zm9.885 11.441c-2.575-.422-4.943-.445-7.103-.073-.244-.563-.497-1.125-.767-1.68 2.31-1 4.165-2.358 5.548-4.082 1.35 1.594 2.197 3.619 2.322 5.835zm-3.842-7.282c-1.205 1.554-2.868 2.783-4.986 3.68-1.016-1.861-2.178-3.676-3.488-5.438.779-.197 1.591-.314 2.431-.314 2.275 0 4.368.779 6.043 2.072zm-10.516-.993c1.331 1.742 2.511 3.538 3.537 5.381-2.43.715-5.331 1.082-8.684 1.105.692-2.835 2.601-5.193 5.147-6.486zm-5.44 8.834l.013-.256c3.849-.005 7.169-.448 9.95-1.322.233.475.456.952.67 1.432-3.38 1.057-6.165 3.222-8.337 6.48-1.432-1.719-2.296-3.927-2.296-6.334zm3.829 7.81c1.969-3.088 4.482-5.098 7.598-6.027.928 2.42 1.609 4.91 2.043 7.46-3.349 1.291-6.953.666-9.641-1.433zm11.586.43c-.438-2.353-1.08-4.653-1.92-6.897 1.876-.265 3.94-.196 6.199.196-.437 2.786-2.028 5.192-4.279 6.701z"/>
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-8 border-t border-[#1DB7A6]/10">
          <p className="text-[#A7E6C9]/40 text-sm text-center">
            © 2024 InStoryo Design. جميع الحقوق محفوظة.
          </p>
        </div>
      </div>
    </footer>
  )
}
