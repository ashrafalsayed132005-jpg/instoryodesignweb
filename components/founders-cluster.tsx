"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { useReducedMotion } from "framer-motion"

const founders = [
  {
    id: "ashraf",
    name: "Ashraf Alsayed",
    role: "Co-Founder",
    specialty: "Brand Identity & Creative Direction",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_4952-1gjiUZkNA90mjH047tQ62PccbeJ9Ox.jpeg",
    glowColor: "#1DB7A6",
    orbitColor: "rgba(29, 183, 166, 0.3)",
  },
  {
    id: "youssif",
    name: "Youssif Badawy",
    role: "Co-Founder",
    specialty: "Visual Identity & Branding",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_4951-pNN0GibtEUKyWgfeIUsXqtCpullGFy.jpeg",
    glowColor: "#FF8A00",
    orbitColor: "rgba(255, 138, 0, 0.3)",
  },
]

export function FoundersCluster() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <div className="relative w-full h-80 md:h-96 lg:h-full flex items-center justify-center lg:justify-start">
      {/* Orbit Container */}
      <div className="relative w-64 h-64 md:w-72 md:h-72 lg:w-80 lg:h-80">
        {/* Animated Orbit Lines - Desktop only */}
        <motion.svg
          className="absolute inset-0 w-full h-full hidden lg:block"
          viewBox="0 0 320 320"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          {/* Outer orbit circle */}
          <motion.circle
            cx="160"
            cy="160"
            r="150"
            fill="none"
            stroke="rgba(29, 183, 166, 0.2)"
            strokeWidth="1"
            strokeDasharray="4 4"
            animate={
              shouldReduceMotion
                ? {}
                : { rotate: 360 }
            }
            transition={{
              duration: 22,
              repeat: Infinity,
              ease: "linear",
            }}
            style={{ transformOrigin: "center" }}
          />

          {/* Inner orbit circle */}
          <motion.circle
            cx="160"
            cy="160"
            r="100"
            fill="none"
            stroke="rgba(255, 138, 0, 0.2)"
            strokeWidth="1"
            strokeDasharray="4 4"
            animate={
              shouldReduceMotion
                ? {}
                : { rotate: -360 }
            }
            transition={{
              duration: 26,
              repeat: Infinity,
              ease: "linear",
            }}
            style={{ transformOrigin: "center" }}
          />
        </motion.svg>

        {/* Founder Portraits */}
        <div className="absolute inset-0 flex items-center justify-center">
          {/* Ashraf - Left */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="absolute -left-8 md:-left-10 lg:-left-12"
          >
            <motion.div
              animate={
                shouldReduceMotion
                  ? {}
                  : { y: [0, 8, 0] }
              }
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="relative"
            >
              {/* Glow effect */}
              <div
                className="absolute inset-0 rounded-full blur-xl opacity-30"
                style={{
                  boxShadow: `0 0 40px ${founders[0].glowColor}`,
                }}
              />

              {/* Portrait */}
              <div className="relative w-32 h-32 md:w-40 md:h-40 lg:w-48 lg:h-48 rounded-full overflow-hidden border-4 border-[#1DB7A6]/40 shadow-2xl">
                <Image
                  src={founders[0].image}
                  alt={founders[0].name}
                  fill
                  className="object-cover object-center"
                  priority
                />
              </div>

              {/* Glass Card Below */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="absolute -bottom-20 md:-bottom-24 lg:-bottom-28 left-1/2 -translate-x-1/2 w-max px-4 py-2 md:px-5 md:py-3 rounded-xl backdrop-blur-md bg-white/5 border border-white/10 shadow-xl"
              >
                <p className="text-white font-bold text-xs md:text-sm">
                  {founders[0].name}
                </p>
                <p className="text-[#1DB7A6] text-xs font-semibold">
                  {founders[0].role}
                </p>
                <p className="text-white/50 text-xs mt-1">
                  {founders[0].specialty}
                </p>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Youssif - Right */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="absolute -right-8 md:-right-10 lg:-right-12"
          >
            <motion.div
              animate={
                shouldReduceMotion
                  ? {}
                  : { y: [0, -8, 0] }
              }
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.3,
              }}
              className="relative"
            >
              {/* Glow effect */}
              <div
                className="absolute inset-0 rounded-full blur-xl opacity-30"
                style={{
                  boxShadow: `0 0 40px ${founders[1].glowColor}`,
                }}
              />

              {/* Portrait */}
              <div className="relative w-32 h-32 md:w-40 md:h-40 lg:w-48 lg:h-48 rounded-full overflow-hidden border-4 border-[#FF8A00]/40 shadow-2xl">
                <Image
                  src={founders[1].image}
                  alt={founders[1].name}
                  fill
                  className="object-cover object-center"
                  priority
                />
              </div>

              {/* Glass Card Below */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="absolute -bottom-20 md:-bottom-24 lg:-bottom-28 left-1/2 -translate-x-1/2 w-max px-4 py-2 md:px-5 md:py-3 rounded-xl backdrop-blur-md bg-white/5 border border-white/10 shadow-xl"
              >
                <p className="text-white font-bold text-xs md:text-sm">
                  {founders[1].name}
                </p>
                <p className="text-[#FF8A00] text-xs font-semibold">
                  {founders[1].role}
                </p>
                <p className="text-white/50 text-xs mt-1">
                  {founders[1].specialty}
                </p>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
