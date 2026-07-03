"use client"

import { Check } from "lucide-react"
import { motion } from "framer-motion"

const trustPoints = [
  {
    title: "الانطباع الأول يصبح أوضح",
    description: "تصميم منظم يجعل عميلك يفهم مشروعك من اللحظة الأولى.",
  },
  {
    title: "الحساب أو المنتج يظهر بشكل أكثر احترافية",
    description: "هوية متناسقة ترفع من مستوى الثقة وتزيد التفاعل.",
  },
  {
    title: "الهوية تصبح قابلة للتكرار والتوسع",
    description: "نظام بصري مرن يمكن تطبيقه على أي منصة أو منتج جديد.",
  },
]

export function TrustSection() {
  return (
    <section className="py-24 md:py-32 relative overflow-hidden bg-[#0F3B43]/30">
      {/* Background wave decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <svg
          className="absolute left-0 top-0 w-full h-full opacity-5"
          viewBox="0 0 1200 600"
          fill="none"
          preserveAspectRatio="none"
        >
          <path
            d="M0 300 Q300 200 600 300 T1200 300 V600 H0 Z"
            fill="#1DB7A6"
          />
        </svg>
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
          <span className="text-[#1DB7A6] text-sm font-bold tracking-wider uppercase mb-4 block">
            لماذا نحن
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#F4F1EC] mb-6 leading-tight">
            لماذا يثق العميل{" "}
            <span className="text-[#FF8A00]">في التصميم المنظم؟</span>
          </h2>
        </div>

        {/* Trust Points Grid */}
        <div className="grid md:grid-cols-3 gap-8 md:gap-10 max-w-5xl mx-auto">
          {trustPoints.map((point, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              viewport={{ once: true, margin: "-100px" }}
              className="text-center md:text-right group"
            >
              {/* Check icon */}
              <motion.div 
                whileHover={{ scale: 1.15 }}
                className="w-12 h-12 mx-auto md:mx-0 md:mr-0 mb-5 rounded-xl bg-gradient-to-br from-[#1DB7A6] to-[#A7E6C9] flex items-center justify-center shadow-lg shadow-[#1DB7A6]/20 transition-all duration-300 hover:shadow-[#1DB7A6]/40"
              >
                <Check className="w-6 h-6 text-[#0B1F24]" strokeWidth={3} />
              </motion.div>

              <h3 className="text-lg md:text-xl font-bold text-[#F4F1EC] mb-3 leading-tight">
                {point.title}
              </h3>
              <p className="text-[#A7E6C9]/70 text-sm md:text-base leading-relaxed">
                {point.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
