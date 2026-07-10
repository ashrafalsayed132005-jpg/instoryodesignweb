"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { motion, AnimatePresence } from "framer-motion"
import { X, ChevronLeft, ChevronRight } from "lucide-react"

const categories = [
  { id: "all", name: "الكل" },
  { id: "social-media", name: "سوشيال ميديا" },
  { id: "brand-identity", name: "هوية بصرية" },
  { id: "mockups", name: "Mockups" },
]

const works = [
  // Social Media
  {
    id: 1,
    title: "حملة إعلانية للبيتزا",
    category: "social-media",
    image: "/work/social-media/pizza-campaign-grid.jpeg",
  },
  {
    id: 2,
    title: "شبكة تصاميم جندرا للعطور",
    category: "social-media",
    image: "/work/social-media/jyndra-perfume-grid.jpeg",
  },
  {
    id: 3,
    title: "بوست Synapse AI",
    category: "social-media",
    image: "/work/social-media/synapse-ai-logo-post.png",
  },
  {
    id: 4,
    title: "بوست تقني Synapse",
    category: "social-media",
    image: "/work/social-media/synapse-ai-tech-post.png",
  },
  {
    id: 5,
    title: "بانر تعليم الأطفال",
    category: "social-media",
    image: "/work/social-media/children-education-banner.png",
  },
  {
    id: 6,
    title: "بوستر دورة التواصل",
    category: "social-media",
    image: "/work/social-media/communication-course-poster.png",
  },
  // Brand Identity
  {
    id: 7,
    title: "هوية Synapse AI",
    category: "brand-identity",
    image: "/work/brand-identity/synapse-ai-identity.jpeg",
  },
  {
    id: 8,
    title: "هوية عامر أورجانيك",
    category: "brand-identity",
    image: "/work/brand-identity/amer-organic-identity.jpeg",
  },
  {
    id: 9,
    title: "هوية Ice Town",
    category: "brand-identity",
    image: "/work/brand-identity/ice-town-identity.jpeg",
  },
  {
    id: 10,
    title: "هوية عيادة طبية",
    category: "brand-identity",
    image: "/work/brand-identity/doctor-clinic-identity.jpeg",
  },
  // Mockups
  {
    id: 11,
    title: "موك أب لابتوب Synapse",
    category: "mockups",
    image: "/work/mockups/synapse-laptop-mockup.jpeg",
  },
  {
    id: 12,
    title: "موك أب موبايل Synapse",
    category: "mockups",
    image: "/work/mockups/synapse-phone-mockup.png",
  },
  {
    id: 13,
    title: "تغليف هدايا Synapse",
    category: "mockups",
    image: "/work/mockups/synapse-gift-packaging.jpeg",
  },
  {
    id: 14,
    title: "زجاجة منتج Synapse",
    category: "mockups",
    image: "/work/mockups/synapse-product-bottle.jpeg",
  },
  {
    id: 15,
    title: "منتجات عامر أورجانيك",
    category: "mockups",
    image: "/work/mockups/amer-organic-products.jpeg",
  },
  {
    id: 16,
    title: "شنطة تسوق جندرا",
    category: "mockups",
    image: "/work/mockups/jyndra-shopping-bag.jpeg",
  },
  {
    id: 17,
    title: "موك أب تابلت EduKids",
    category: "mockups",
    image: "/work/mockups/edukids-tablet-mockup.webp",
  },
]

export function WorkSection() {
  const [activeCategory, setActiveCategory] = useState("all")
  const [selectedWork, setSelectedWork] = useState<typeof works[0] | null>(null)

  const filteredWorks = activeCategory === "all"
    ? works
    : works.filter((work) => work.category === activeCategory)

  // Use filtered works for navigation within modal
  const selectedIndex = selectedWork ? filteredWorks.findIndex(w => w.id === selectedWork.id) : -1

  // Handle Escape key and keyboard navigation
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedWork(null)
      }
      if (event.key === "ArrowRight" && selectedWork && filteredWorks.length > 0) {
        const nextIndex = (selectedIndex + 1) % filteredWorks.length
        setSelectedWork(filteredWorks[nextIndex])
      }
      if (event.key === "ArrowLeft" && selectedWork && filteredWorks.length > 0) {
        const prevIndex = selectedIndex === 0 ? filteredWorks.length - 1 : selectedIndex - 1
        setSelectedWork(filteredWorks[prevIndex])
      }
    }

    if (selectedWork) {
      document.addEventListener("keydown", handleKeyDown)
      document.body.style.overflow = "hidden"
    }

    return () => {
      document.removeEventListener("keydown", handleKeyDown)
      document.body.style.overflow = "auto"
    }
  }, [selectedWork, selectedIndex, filteredWorks])

  const goToPrevious = () => {
    if (filteredWorks.length === 0) return
    const prevIndex = selectedIndex === 0 ? filteredWorks.length - 1 : selectedIndex - 1
    setSelectedWork(filteredWorks[prevIndex])
  }

  const goToNext = () => {
    if (filteredWorks.length === 0) return
    const nextIndex = (selectedIndex + 1) % filteredWorks.length
    setSelectedWork(filteredWorks[nextIndex])
  }

  return (
    <section id="work" className="py-24 md:py-32 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 right-0 w-72 h-72 bg-[#1DB7A6]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-0 w-64 h-64 bg-[#FF8A00]/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
          <span className="text-[#1DB7A6] text-sm font-bold tracking-wider uppercase mb-4 block">
            أعمالنا
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#F4F1EC] mb-4 leading-tight">
            نماذج من أعمالنا{" "}
            <span className="text-[#FF8A00]">مع عملائنا</span>
          </h2>
          <p className="text-[#A7E6C9]/70 text-lg mb-4">
            اضغط على أي مشروع لمشاهدة التصميم بشكل أوضح
          </p>
          <span className="text-[#1DB7A6] text-sm font-semibold">
            {filteredWorks.length} مشروع مختار
          </span>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-10 md:mb-14">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-5 py-2.5 rounded-full text-sm md:text-base font-medium transition-all duration-300 min-h-[44px] ${
                activeCategory === category.id
                  ? "bg-[#FF8A00] text-[#0B1F24]"
                  : "bg-[#0F3B43] text-[#F4F1EC] hover:bg-[#0F3B43]/80 border border-[#1DB7A6]/20"
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Works Grid */}
        <motion.div 
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          {filteredWorks.map((work, index) => (
            <motion.button
              key={work.id}
              onClick={() => setSelectedWork(work)}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="group relative aspect-square rounded-2xl overflow-hidden bg-[#0F3B43] border border-[#1DB7A6]/20 hover:border-[#1DB7A6]/60 transition-all duration-500 hover:shadow-2xl hover:shadow-[#1DB7A6]/30 cursor-pointer hover:scale-105"
            >
              <Image
                src={work.image}
                alt={work.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-125"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              />
              {/* Dark Overlay - Always visible at base level */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F24]/95 via-[#0B1F24]/50 to-transparent opacity-60 group-hover:opacity-95 transition-opacity duration-400" />
              
              {/* Content Overlay */}
              <div className="absolute inset-0 flex flex-col items-end justify-between p-4 md:p-5">
                {/* Top Section */}
                <div className="w-full text-right opacity-0 group-hover:opacity-100 transition-opacity duration-400">
                  <span className="text-[#1DB7A6] text-xs font-bold tracking-widest uppercase block mb-1 animate-pulse">
                    عرض المشروع
                  </span>
                </div>
                
                {/* Bottom Section - Always visible but animation on hover */}
                <motion.span 
                  className="text-[#F4F1EC] text-sm md:text-base font-bold leading-snug text-right"
                  initial={{ opacity: 0.8 }}
                  whileHover={{ opacity: 1 }}
                >
                  {work.title}
                </motion.span>
              </div>
            </motion.button>
          ))}
        </motion.div>

        {/* Lightbox Modal */}
        <AnimatePresence>
          {selectedWork && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setSelectedWork(null)}
              className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/70 backdrop-blur-md p-4"
            >
              <motion.div
                initial={{ scale: 0.94, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.94, opacity: 0, y: 20 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                onClick={(e) => e.stopPropagation()}
                className="relative z-[10000] w-full max-w-6xl"
              >
                {/* Close Button */}
                <button
                  onClick={() => setSelectedWork(null)}
                  className="absolute -top-12 right-0 md:left-0 md:right-auto z-[10001] text-white hover:text-[#1DB7A6] transition-colors p-2"
                  aria-label="إغلاق"
                >
                  <X size={36} />
                </button>

                {/* Main Container */}
                <div className="rounded-3xl border border-white/10 bg-[#071f22] p-4 md:p-6 shadow-2xl">
                  {/* Image Container - NOT blurred */}
                  <div className="relative w-full aspect-[4/3] md:aspect-auto md:h-[70vh] rounded-2xl overflow-hidden bg-[#0B1F24]">
                    <Image
                      src={selectedWork.image}
                      alt={selectedWork.title}
                      fill
                      className="object-contain"
                      sizes="(max-width: 768px) 90vw, 80vw"
                      priority
                    />
                  </div>

                  {/* Info Section */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: 0.15 }}
                    className="mt-6 md:mt-8 text-center px-4"
                  >
                    <p className="text-[#1DB7A6] text-xs md:text-sm font-bold tracking-widest uppercase mb-3">
                      {categories.find(c => c.id === selectedWork.category)?.name}
                    </p>
                    <h3 className="text-2xl md:text-4xl font-bold text-white mb-6">
                      {selectedWork.title}
                    </h3>

                    {/* Navigation Counter and Arrows */}
                    <div className="flex items-center justify-center gap-6">
                      <button
                        onClick={goToPrevious}
                        className="p-3 rounded-full hover:bg-white/10 transition-colors text-white hover:text-[#1DB7A6]"
                        aria-label="المشروع السابق"
                      >
                        <ChevronRight size={24} />
                      </button>
                      
                      <span className="text-[#A7E6C9] text-sm font-medium min-w-[60px]">
                        {selectedIndex + 1} / {filteredWorks.length}
                      </span>
                      
                      <button
                        onClick={goToNext}
                        className="p-3 rounded-full hover:bg-white/10 transition-colors text-white hover:text-[#1DB7A6]"
                        aria-label="المشروع التالي"
                      >
                        <ChevronLeft size={24} />
                      </button>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
