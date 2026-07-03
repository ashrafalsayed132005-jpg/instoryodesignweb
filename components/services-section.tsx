"use client"

import Link from "next/link"
import Image from "next/image"
import { ArrowLeft } from "lucide-react"
import { motion } from "framer-motion"
import { LogoIcon } from "./logo"

const WHATSAPP_LINK = "https://wa.me/message/4V63IWEKIYGPB1"

const services = [
  {
    id: 1,
    title: "اللوجو والهوية البصرية",
    description: "نظام بصري يساعد البراند على الظهور بشكل واضح ومنظم من أول انطباع.",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_4858-0yWNoV3tJdXgRlLBfYdHTMzJ5ngFOn.jpeg",
  },
  {
    id: 2,
    title: "تصاميم السوشيال ميديا",
    description: "باقة بوستات جاهزة للنشر تجعل الحساب متناسقًا، واضحًا، وأسهل في التفاعل معه.",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_4859-kHZXiKh4ANcilBRexrcV5psX6m7Vet.jpeg",
  },
  {
    id: 3,
    title: "تصميم التغليف والمطبوعات",
    description: "تغليف ومطبوعات تعطي المنتج مظهرًا احترافيًا يعكس قيمته الحقيقية.",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_4857-Bb4o6sw4eMwaW7DG2bX6UVTZwLjQu4.jpeg",
  },
]

export function ServicesSection() {
  return (
    <section id="services" className="py-24 md:py-32 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-96 h-96 bg-[#1DB7A6]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-[#FF8A00]/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
          <span className="text-[#1DB7A6] text-sm font-bold tracking-wider uppercase mb-4 block">
            خدماتنا
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#F4F1EC] mb-6 leading-tight">
            خدمات تصميم تبني شكل البراند{" "}
            <span className="text-[#FF8A00]">من أول نقطة تواصل</span>
          </h2>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              viewport={{ once: true, margin: "-100px" }}
              className="group relative bg-[#0F3B43]/50 rounded-2xl overflow-hidden border border-[#1DB7A6]/10 hover:border-[#1DB7A6]/30 transition-all duration-500 hover:shadow-xl hover:shadow-[#1DB7A6]/20"
            >
              {/* Image Container */}
              <div className="relative h-64 md:h-72 overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F24] via-[#0B1F24]/50 to-transparent" />
                
                {/* Brand Logo Watermark */}
                <div className="absolute top-4 left-4 opacity-25">
                  <LogoIcon size={32} className="opacity-90" />
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl md:text-2xl font-bold text-[#F4F1EC] mb-3">
                  {service.title}
                </h3>
                <p className="text-[#A7E6C9]/70 leading-relaxed mb-6">
                  {service.description}
                </p>
                
                <Link
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[#FF8A00] hover:text-[#FF8A00]/80 transition-colors font-medium group/link"
                >
                  <span>اطلب الخدمة</span>
                  <ArrowLeft className="w-4 h-4 transition-transform group-hover/link:-translate-x-1" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
