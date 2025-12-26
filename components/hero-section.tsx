"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"

interface HeroSectionProps {
  onScroll: () => void
}

export default function HeroSection({ onScroll }: HeroSectionProps) {
  const nameRef = useRef<HTMLDivElement>(null)
  const imageRef = useRef<HTMLDivElement>(null)
  const subtitleRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Trigger animations on mount
    if (nameRef.current) {
      nameRef.current.style.animation = "fadeInUp 1s ease-out 0.2s both"
    }
    if (imageRef.current) {
      imageRef.current.style.animation = "fadeInScale 1s ease-out 0.4s both"
    }
    if (subtitleRef.current) {
      subtitleRef.current.style.animation = "fadeInUp 1s ease-out 0.6s both"
    }
  }, [])

  return (
    <div className="relative h-full w-full bg-gradient-to-br from-background via-background to-slate-900/20 flex items-center justify-center px-8">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-accent/5 blur-3xl animate-pulse" />
        <div
          className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-accent/5 blur-3xl animate-pulse"
          style={{ animationDelay: "2s" }}
        />
      </div>

      <div className="relative z-10 flex flex-col items-center gap-12 max-w-2xl">
        {/* Profile Image */}
        <div
          ref={imageRef}
          className="relative h-64 w-64 rounded-2xl overflow-hidden border-2 border-accent/30 shadow-2xl"
        >
          <Image src="/images/dims.jpg" alt="Dexter D. Rebong" fill className="object-cover" priority />
          <div className="absolute inset-0 bg-gradient-to-t from-background/20 to-transparent" />
        </div>

        {/* Name */}
        <div ref={nameRef} className="text-center">
          <h1 className="text-6xl font-bold tracking-tight text-balance">Dexter D. Rebong</h1>
          <div className="h-1 w-24 bg-accent mx-auto mt-4 rounded-full" />
        </div>

        {/* Subtitle */}
        <div ref={subtitleRef} className="text-center">
          <p className="text-xl text-muted-foreground">Student Portfolio & Showcase</p>
          <p className="text-sm text-muted-foreground/70 mt-2">Projects • Certifications • Education • Personal</p>
        </div>

        {/* Scroll CTA */}
        <button
          onClick={onScroll}
          className="mt-8 px-8 py-3 rounded-full border border-accent/30 text-accent hover:bg-accent/10 transition-all duration-300 hover:border-accent/60 text-sm font-medium"
        >
          Explore Portfolio
        </button>
      </div>
    </div>
  )
}
