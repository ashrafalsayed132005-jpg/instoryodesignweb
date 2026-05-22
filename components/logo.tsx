"use client"

import Image from "next/image"

// Isolated InStoryo icon only: transparent PNG, no background and no text.
// Use this file anywhere the website needs the small brand mark.
export const LOGO_ICON_SRC = "/instoryo-mark-transparent-cropped.png"

interface LogoProps {
  variant?: "colored" | "white"
  size?: "sm" | "md" | "lg"
  showText?: boolean
  className?: string
}

const sizeClasses = {
  sm: { image: 32, text: "text-base", subtext: "text-[9px]" },
  md: { image: 40, text: "text-xl", subtext: "text-xs" },
  lg: { image: 48, text: "text-2xl", subtext: "text-sm" },
}

export function Logo({ variant = "colored", size = "md", showText = true, className = "" }: LogoProps) {
  const { image: imageSize, text, subtext } = sizeClasses[size]

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <Image
        src={LOGO_ICON_SRC}
        alt="InStoryo Design icon"
        width={imageSize}
        height={imageSize}
        priority={size === "lg"}
        className="transition-transform hover:scale-105"
        style={{ width: imageSize, height: imageSize, objectFit: "contain" }}
      />
      {showText && (
        <div className="flex flex-col leading-none">
          <span className={`${text} font-bold text-[#F4F1EC]`}>InStoryo</span>
          <span className={`${subtext} tracking-[0.3em] text-[#1DB7A6] mt-1.5`}>DESIGN</span>
        </div>
      )}
    </div>
  )
}

export function LogoIcon({
  size = 40,
  className = "",
}: {
  size?: number
  variant?: "colored" | "white"
  className?: string
}) {
  return (
    <Image
      src={LOGO_ICON_SRC}
      alt="InStoryo Design icon"
      width={size}
      height={size}
      className={`transition-transform hover:scale-105 ${className}`}
      style={{ width: size, height: size, objectFit: "contain" }}
    />
  )
}
