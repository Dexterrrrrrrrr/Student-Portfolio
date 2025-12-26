"use client"

import { useEffect, useRef, useState } from "react"
import { ChevronDown } from "lucide-react"
import HeroSection from "@/components/hero-section"
import ProjectsSection from "@/components/projects-section"
import CertificationsSection from "@/components/certifications-section"
import EducationSection from "@/components/education-section"
import PersonalInfoSection from "@/components/personal-info-section"
import Navigation from "@/components/navigation"

const sectionTitles = ["Home", "Projects", "Certifications", "Education", "Personal"]

export default function PortfolioPage() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [currentSection, setCurrentSection] = useState(0)
  const [showSectionLabel, setShowSectionLabel] = useState(false)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    let scrollTimeout: NodeJS.Timeout
    const handleScroll = () => {
      const scrollPosition = container.scrollLeft
      const sectionWidth = container.offsetWidth
      const section = Math.round(scrollPosition / sectionWidth)
      setCurrentSection(section)
      
      // Show section label when scrolling (skip the "Home" label)
      if (section > 0) {
        setShowSectionLabel(true)
        
        // Auto-hide label after 2 seconds of no scrolling
        clearTimeout(scrollTimeout)
        scrollTimeout = setTimeout(() => {
          setShowSectionLabel(false)
        }, 2000)
      } else {
        setShowSectionLabel(false)
        clearTimeout(scrollTimeout)
      }
    }

    container.addEventListener("scroll", handleScroll, { passive: true })
    return () => {
      container.removeEventListener("scroll", handleScroll)
      clearTimeout(scrollTimeout)
    }
  }, [])

  const scrollToSection = (index: number) => {
    const container = containerRef.current
    if (!container) return

    const sectionWidth = container.offsetWidth
    container.scrollTo({
      left: sectionWidth * index,
      behavior: "smooth",
    })
  }

  return (
    <main className="relative h-screen w-screen bg-background text-foreground" style={{ overflow: "hidden" }}>
      {/* Navigation */}
      <Navigation currentSection={currentSection} onNavigate={scrollToSection} />

      {/* Scroll Container with Snap */}
      <div
        ref={containerRef}
        className="h-screen w-screen overflow-x-auto overflow-y-hidden"
        style={{
          scrollSnapType: "x mandatory",
          scrollBehavior: "smooth",
          overscrollBehavior: "contain",
          display: "flex",
          width: "100%",
          height: "100%",
        }}
      >
        {/* Hero Section */}
        <section className="h-screen w-screen flex-shrink-0" style={{ scrollSnapAlign: "start" }}>
          <HeroSection onScroll={() => scrollToSection(1)} />
        </section>

        {/* Projects Section */}
        <section className="h-screen w-screen flex-shrink-0" style={{ scrollSnapAlign: "start" }}>
          <ProjectsSection />
        </section>

        {/* Certifications Section */}
        <section className="h-screen w-screen flex-shrink-0" style={{ scrollSnapAlign: "start" }}>
          <CertificationsSection />
        </section>

        {/* Education Section */}
        <section className="h-screen w-screen flex-shrink-0" style={{ scrollSnapAlign: "start" }}>
          <EducationSection />
        </section>

        {/* Personal Info Section */}
        <section className="h-screen w-screen flex-shrink-0" style={{ scrollSnapAlign: "start" }}>
          <PersonalInfoSection />
        </section>
      </div>

      {/* Scroll Indicator */}
      {currentSection === 0 && (
        <div className="pointer-events-none absolute bottom-8 left-1/2 -translate-x-1/2 z-20 animate-bounce">
          <ChevronDown className="h-6 w-6 text-accent opacity-70" />
        </div>
      )}

      {/* Section Label Display */}
      {showSectionLabel && (
        <div className="pointer-events-none fixed top-24 left-1/2 -translate-x-1/2 z-40 animate-in fade-in duration-300">
          <div className="bg-accent/90 text-background px-6 py-3 rounded-lg shadow-lg backdrop-blur-sm">
            <h2 className="text-2xl font-bold tracking-wide">
              {sectionTitles[currentSection]}
            </h2>
          </div>
        </div>
      )}
    </main>
  )
}
