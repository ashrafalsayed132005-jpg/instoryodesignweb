"use client"

import Link from "next/link"
import Image from "next/image"
import { ArrowLeft } from "lucide-react"
import { motion } from "framer-motion"

const WHATSAPP_LINK = "https://wa.me/message/4V63IWEKIYGPB1"

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden pt-20"
    >
      {/* Background Wave Decorations */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Subtle grid pattern */}
        <div 
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(#1DB7A6 1px, transparent 1px), linear-gradient(90deg, #1DB7A6 1px, transparent 1px)`,
            backgroundSize: '60px 60px'
          }}
        />
        
        {/* Large wave shape - right side */}
        <svg
          className="absolute -left-20 top-0 w-[800px] h-full animate-wave"
          viewBox="0 0 400 800"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="waveGradient1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#1DB7A6" stopOpacity="0.3" />
              <stop offset="50%" stopColor="#A7E6C9" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#1DB7A6" stopOpacity="0.1" />
            </linearGradient>
            <linearGradient id="waveGradient2" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FF8A00" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#FF8A00" stopOpacity="0.1" />
            </linearGradient>
          </defs>
          <path
            d="M0 0 C100 100 200 50 300 150 C400 250 350 400 250 500 C150 600 200 700 100 800 L0 800 Z"
            fill="url(#waveGradient1)"
          />
          <path
            d="M50 200 C150 250 200 350 150 450 C100 550 150 650 50 750 L0 750 L0 250 Z"
            fill="url(#waveGradient2)"
          />
        </svg>

        {/* Floating elements */}
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-[#1DB7A6]/5 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/4 left-1/3 w-48 h-48 bg-[#FF8A00]/5 rounded-full blur-3xl animate-float delay-300" />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Content */}
          <motion.div className="max-w-2xl">
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-[#F4F1EC] mb-6"
            >
              نصنع حضورًا بصريًا يجعل مشروعك{" "}
              <span className="text-[#FF8A00]">يبدو بمستواه الحقيقي</span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-lg md:text-xl text-[#A7E6C9]/80 mb-8 leading-relaxed"
            >
              نساعد البراندات الناشئة على بناء هوية واضحة، محتوى متناسق، وتغليف احترافي يعكس جودة المنتج أو الخدمة.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-[#FF8A00] text-[#0B1F24] px-8 py-4 rounded-full hover:bg-[#FF8A00]/90 transition-all text-lg font-bold shadow-lg shadow-[#FF8A00]/20 hover:shadow-[#FF8A00]/40"
                >
                  <span>ابدأ مشروعك الآن</span>
                  <ArrowLeft className="w-5 h-5" />
                </Link>
              </motion.div>
              
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <button
                  onClick={() => {
                    const servicesSection = document.getElementById("services")
                    if (servicesSection) {
                      const headerOffset = 90
                      const sectionTop = servicesSection.getBoundingClientRect().top + window.scrollY
                      window.scrollTo({
                        top: sectionTop - headerOffset,
                        behavior: "smooth",
                      })
                    }
                  }}
                  className="inline-flex items-center justify-center gap-2 bg-transparent border-2 border-[#1DB7A6]/50 text-[#F4F1EC] px-8 py-4 rounded-full hover:bg-[#1DB7A6]/10 hover:border-[#1DB7A6] transition-all text-lg font-medium w-full sm:w-auto"
                >
                  <span>شاهد الخدمات</span>
                </button>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Visual Collage */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative h-[400px] md:h-[500px] lg:h-[600px]"
          >
            {/* Main Logo Element - Using actual logo image */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 md:w-80 md:h-80 animate-float">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_4861-sM8aWgaj3JtPuKk1Euml9epgXvYsYt.jpeg"
                alt="InStoryo Logo"
                width={320}
                height={320}
                className="w-full h-full object-contain"
                priority
              />
            </div>

            {/* Floating Mockup Cards */}
            <div className="absolute top-10 right-10 w-32 h-20 md:w-40 md:h-24 bg-[#0F3B43] rounded-lg shadow-xl border border-[#1DB7A6]/20 flex items-center justify-center animate-float delay-100">
              <div className="text-center">
                <div className="w-8 h-8 mx-auto mb-1 rounded bg-gradient-to-br from-[#1DB7A6] to-[#A7E6C9]" />
                <span className="text-xs text-[#A7E6C9]">Brand Card</span>
              </div>
            </div>

            <div className="absolute bottom-20 right-5 w-28 h-36 md:w-36 md:h-44 bg-[#F4F1EC] rounded-lg shadow-xl flex items-center justify-center animate-float delay-300">
              <div className="text-center p-3">
                <div className="w-10 h-10 mx-auto mb-2 rounded-full bg-gradient-to-br from-[#FF8A00] to-[#1DB7A6]" />
                <div className="h-2 w-16 bg-[#0F3B43]/20 rounded mb-1" />
                <div className="h-2 w-12 bg-[#0F3B43]/10 rounded mx-auto" />
              </div>
            </div>

            <div className="absolute top-20 left-5 w-24 h-32 md:w-28 md:h-40 bg-[#0F3B43] rounded-lg shadow-xl border border-[#FF8A00]/30 flex items-center justify-center animate-float delay-500">
              <div className="text-center p-2">
                <div className="w-full h-16 rounded bg-gradient-to-b from-[#FF8A00]/30 to-transparent mb-2" />
                <div className="h-1.5 w-12 bg-[#F4F1EC]/30 rounded mb-1" />
                <div className="h-1.5 w-8 bg-[#F4F1EC]/20 rounded mx-auto" />
              </div>
            </div>

            <div className="absolute bottom-10 left-10 w-20 h-20 md:w-24 md:h-24 bg-[#FF8A00] rounded-xl shadow-xl flex items-center justify-center animate-float delay-200">
              <svg
                viewBox="0 0 40 40"
                className="w-10 h-10 md:w-12 md:h-12"
                fill="none"
              >
                <path
                  d="M20 8 L32 20 L20 32 L8 20 Z"
                  fill="#0B1F24"
                  opacity="0.8"
                />
              </svg>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
