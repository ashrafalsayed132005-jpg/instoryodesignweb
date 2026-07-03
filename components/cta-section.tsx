"use client"

import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { motion } from "framer-motion"

const WHATSAPP_LINK = "https://wa.me/message/4V63IWEKIYGPB1"

export function CTASection() {
  return (
    <section id="contact" className="py-24 md:py-32 relative overflow-hidden">
      {/* Background wave decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <svg
          className="absolute right-0 bottom-0 w-[800px] h-[600px]"
          viewBox="0 0 400 300"
          fill="none"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="ctaWave1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#1DB7A6" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#A7E6C9" stopOpacity="0.05" />
            </linearGradient>
            <linearGradient id="ctaWave2" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FF8A00" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#FF8A00" stopOpacity="0.05" />
            </linearGradient>
          </defs>
          <path
            d="M400 0 C350 50 300 100 250 100 C200 100 150 50 100 80 C50 110 0 150 0 200 L0 300 L400 300 Z"
            fill="url(#ctaWave1)"
          />
          <path
            d="M400 50 C320 80 280 150 200 180 C120 210 60 200 0 250 L0 300 L400 300 Z"
            fill="url(#ctaWave2)"
          />
        </svg>

        {/* Subtle dots pattern */}
        <div 
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `radial-gradient(#F4F1EC 1px, transparent 1px)`,
            backgroundSize: '40px 40px'
          }}
        />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Main CTA Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true, margin: "-100px" }}
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-[#F4F1EC] mb-6 leading-tight">
              جاهز تخلي مشروعك{" "}
              <span className="text-[#FF8A00]">يظهر بصورة أقوى؟</span>
            </h2>
            
            <p className="text-lg md:text-xl text-[#A7E6C9]/80 mb-10 max-w-2xl mx-auto leading-relaxed">
              راسلنا الآن، وسنساعدك في اختيار الخدمة الأنسب لمرحلة مشروعك.
            </p>
          </motion.div>

          {/* CTA Button */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true, margin: "-100px" }}
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 bg-[#FF8A00] text-[#0B1F24] px-10 py-5 rounded-full hover:bg-[#FF8A00]/90 transition-all text-lg md:text-xl font-bold shadow-xl shadow-[#FF8A00]/30 hover:shadow-[#FF8A00]/50"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="w-6 h-6"
                  fill="currentColor"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                <span>تواصل عبر واتساب</span>
                <ArrowLeft className="w-5 h-5" />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
