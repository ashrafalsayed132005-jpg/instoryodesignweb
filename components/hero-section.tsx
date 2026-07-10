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

          {/* Founders Section */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative h-[500px] md:h-[600px] lg:h-[700px] flex flex-col items-center justify-center"
          >
            {/* Orbit Container */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 flex items-center justify-center"
            >
              {/* Orbit SVG */}
              <svg className="absolute w-full h-full" viewBox="0 0 400 400" fill="none">
                {/* Outer orbit line */}
                <circle cx="200" cy="200" r="140" stroke="#1DB7A6" strokeWidth="1" opacity="0.3" strokeDasharray="5,5" />
                {/* Inner orbit line */}
                <circle cx="200" cy="200" r="100" stroke="#FF8A00" strokeWidth="1" opacity="0.3" strokeDasharray="5,5" />
              </svg>

              {/* Floating Glow Dots - Outer orbit */}
              <motion.div
                className="absolute w-2 h-2 bg-[#1DB7A6] rounded-full shadow-lg shadow-[#1DB7A6]/60"
                style={{
                  top: "30px",
                  left: "200px",
                  transform: "translate(-50%, -50%)",
                }}
                animate={{ scale: [1, 1.3, 1] }}
                transition={{ duration: 3, repeat: Infinity }}
              />
              <motion.div
                className="absolute w-2 h-2 bg-[#FF8A00] rounded-full shadow-lg shadow-[#FF8A00]/60"
                style={{
                  bottom: "30px",
                  left: "200px",
                  transform: "translate(-50%, 50%)",
                }}
                animate={{ scale: [1, 1.3, 1] }}
                transition={{ duration: 3, repeat: Infinity, delay: 1.5 }}
              />
            </motion.div>

            {/* Founders Container */}
            <div className="absolute inset-0 flex items-center justify-center px-4">
              <div className="relative w-full max-w-xs md:max-w-md lg:max-w-lg h-full flex items-center justify-center">
                {/* Ashraf - Left */}
                <motion.div
                  animate={{ y: [-8, 8, -8] }}
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute left-4 md:left-0 w-28 md:w-32 lg:w-40 flex flex-col items-center"
                >
                  {/* Ashraf Profile */}
                  <motion.div
                    className="relative w-28 md:w-32 lg:w-40 aspect-square rounded-full overflow-hidden border-2 border-[#1DB7A6] shadow-2xl shadow-[#1DB7A6]/40 mb-3"
                    whileHover={{ scale: 1.05 }}
                  >
                    <Image
                      src="/founders/ashraf.jpg"
                      alt="Ashraf Alsayed - Co-Founder"
                      fill
                      className="object-cover object-center"
                      sizes="(max-width: 768px) 112px, (max-width: 1024px) 128px, 160px"
                      priority
                    />
                  </motion.div>

                  {/* Ashraf Glass Card */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.6 }}
                    className="bg-[#0B1F24]/60 backdrop-blur-md border border-white/10 rounded-lg p-2 md:p-3 text-center w-full shadow-lg"
                  >
                    <h3 className="text-white font-bold text-sm md:text-base">Ashraf Alsayed</h3>
                    <p className="text-[#1DB7A6] text-xs md:text-sm font-semibold">Co-Founder</p>
                    <p className="text-[#A7E6C9]/60 text-xs md:text-xs">Brand Identity</p>
                  </motion.div>
                </motion.div>

                {/* Youssif - Right */}
                <motion.div
                  animate={{ y: [8, -8, 8] }}
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
                  className="absolute right-4 md:right-0 w-28 md:w-32 lg:w-40 flex flex-col items-center"
                >
                  {/* Youssif Profile */}
                  <motion.div
                    className="relative w-28 md:w-32 lg:w-40 aspect-square rounded-full overflow-hidden border-2 border-[#FF8A00] shadow-2xl shadow-[#FF8A00]/40 mb-3"
                    whileHover={{ scale: 1.05 }}
                  >
                    <Image
                      src="/founders/youssif.jpg"
                      alt="Youssif Badawy - Co-Founder"
                      fill
                      className="object-cover object-center"
                      sizes="(max-width: 768px) 112px, (max-width: 1024px) 128px, 160px"
                      priority
                    />
                  </motion.div>

                  {/* Youssif Glass Card */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.8 }}
                    className="bg-[#0B1F24]/60 backdrop-blur-md border border-white/10 rounded-lg p-2 md:p-3 text-center w-full shadow-lg"
                  >
                    <h3 className="text-white font-bold text-sm md:text-base">Youssif Badawy</h3>
                    <p className="text-[#FF8A00] text-xs md:text-sm font-semibold">Co-Founder</p>
                    <p className="text-[#A7E6C9]/60 text-xs md:text-xs">Visual Identity</p>
                  </motion.div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
