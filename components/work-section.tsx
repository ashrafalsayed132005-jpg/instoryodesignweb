"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { motion } from "framer-motion"
import { X } from "lucide-react"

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

  // Handle Escape key to close modal
  useEffect(() => {
    const handleEscapeKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedWork(null)
      }
    }

    if (selectedWork) {
      document.addEventListener("keydown", handleEscapeKey)
      document.body.style.overflow = "hidden"
    }

    return () => {
      document.removeEventListener("keydown", handleEscapeKey)
      document.body.style.overflow = "auto"
    }
  }, [selectedWork])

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
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#F4F1EC] mb-6 leading-tight">
            نماذج من أعمالنا{" "}
            <span className="text-[#FF8A00]">مع عملائنا</span>
          </h2>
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
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, staggerChildren: 0.1 }}
        >
          {filteredWorks.map((work, index) => (
            <motion.button
              key={work.id}
              onClick={() => setSelectedWork(work)}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="group relative aspect-square rounded-xl overflow-hidden bg-[#0F3B43] border border-[#1DB7A6]/10 hover:border-[#1DB7A6]/30 transition-all duration-500 hover:shadow-lg hover:shadow-[#1DB7A6]/20 cursor-pointer"
            >
              <Image
                src={work.image}
                alt={work.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              />
              {/* Overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F24]/90 via-[#0B1F24]/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-end justify-between p-4">
                <div className="w-full text-right">
                  <span className="text-[#1DB7A6] text-xs font-semibold tracking-wide uppercase block mb-2">
                    اضغط للعرض
                  </span>
                </div>
                <span className="text-[#F4F1EC] text-sm md:text-base font-medium">
                  {work.title}
                </span>
              </div>
            </motion.button>
          ))}
        </motion.div>

        {/* Lightbox Modal */}
        {selectedWork && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => setSelectedWork(null)}
            className="fixed inset-0 bg-[#0B1F24]/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedWork(null)}
                className="absolute -top-12 right-0 z-10 p-2 text-[#F4F1EC] hover:text-[#1DB7A6] transition-colors"
                aria-label="إغلاق"
              >
                <X size={32} />
              </button>

              {/* Image Container */}
              <div className="relative w-full aspect-square md:aspect-auto md:max-h-[80vh] rounded-xl overflow-hidden bg-[#0F3B43]">
                <Image
                  src={selectedWork.image}
                  alt={selectedWork.title}
                  fill
                  className="object-contain"
                  sizes="100vw"
                  priority
                />
              </div>

              {/* Info Section */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.1 }}
                className="mt-6 text-center"
              >
                <p className="text-[#1DB7A6] text-sm font-semibold tracking-wide uppercase mb-2">
                  {categories.find(c => c.id === selectedWork.category)?.name}
                </p>
                <h3 className="text-2xl md:text-3xl font-bold text-[#F4F1EC]">
                  {selectedWork.title}
                </h3>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </div>
    </section>
  )
}
