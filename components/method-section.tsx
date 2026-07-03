"use client"

import { motion } from "framer-motion"

const steps = [
  {
    number: "01",
    title: "نفهم المشروع والسوق",
    description: "ندرس طبيعة مشروعك، جمهورك المستهدف، والمنافسين لبناء أساس قوي.",
  },
  {
    number: "02",
    title: "نحدد الاتجاه البصري",
    description: "نختار الألوان والخطوط والأسلوب البصري الذي يعكس هوية مشروعك.",
  },
  {
    number: "03",
    title: "نصمم العناصر الأساسية",
    description: "نبني الشعار والهوية والتطبيقات البصرية بشكل متناسق ومتكامل.",
  },
  {
    number: "04",
    title: "نجهز الملفات للاستخدام",
    description: "نسلّم كل الملفات جاهزة للطباعة والنشر الرقمي بكل الصيغ المطلوبة.",
  },
]

export function MethodSection() {
  return (
    <section id="method" className="py-24 md:py-32 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0">
        <svg
          className="absolute right-0 top-1/2 -translate-y-1/2 w-[600px] h-[600px] opacity-5"
          viewBox="0 0 400 400"
          fill="none"
        >
          <circle cx="200" cy="200" r="150" stroke="#1DB7A6" strokeWidth="2" />
          <circle cx="200" cy="200" r="100" stroke="#1DB7A6" strokeWidth="2" />
          <circle cx="200" cy="200" r="50" stroke="#1DB7A6" strokeWidth="2" />
        </svg>
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
          <span className="text-[#1DB7A6] text-sm font-bold tracking-wider uppercase mb-4 block">
            منهجيتنا
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#F4F1EC] mb-6 leading-tight">
            نحن لا نصمم شكلًا فقط،{" "}
            <span className="text-[#FF8A00]">بل نبني نظامًا بصريًا</span>
          </h2>
        </div>

        {/* Timeline Steps */}
        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute right-8 md:right-12 top-8 bottom-8 w-[2px] bg-gradient-to-b from-[#1DB7A6] via-[#A7E6C9]/50 via-50% to-[#FF8A00] hidden md:block" />

            {/* Steps */}
            <div className="space-y-10 md:space-y-14">
              {steps.map((step, index) => (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.15 }}
                  viewport={{ once: true, margin: "-100px" }}
                  className="relative flex items-start gap-6 md:gap-10 group"
                >
                  {/* Number circle */}
                  <div className="relative z-10 flex-shrink-0">
                    <motion.div 
                      whileHover={{ scale: 1.1 }}
                      className={`w-16 h-16 md:w-20 md:h-20 rounded-xl flex items-center justify-center shadow-lg transition-all duration-300 ${
                        index % 2 === 0 
                          ? "bg-gradient-to-br from-[#1DB7A6] to-[#A7E6C9] shadow-[#1DB7A6]/20 hover:shadow-[#1DB7A6]/40" 
                          : "bg-gradient-to-br from-[#FF8A00] to-[#FFB347] shadow-[#FF8A00]/20 hover:shadow-[#FF8A00]/40"
                      }`}
                    >
                      <span className="text-2xl md:text-3xl font-black text-[#0B1F24]">
                        {step.number}
                      </span>
                    </motion.div>
                  </div>

                  {/* Content */}
                  <motion.div 
                    className="flex-1 pt-1 md:pt-2"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.6, delay: index * 0.15 + 0.2 }}
                    viewport={{ once: true, margin: "-100px" }}
                  >
                    <h3 className="text-lg md:text-xl lg:text-2xl font-bold text-[#F4F1EC] mb-2 md:mb-3 leading-tight">
                      {step.title}
                    </h3>
                    <p className="text-[#A7E6C9]/70 text-sm md:text-base leading-relaxed max-w-lg">
                      {step.description}
                    </p>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
