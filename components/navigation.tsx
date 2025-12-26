"use client"

import { useState } from "react"

interface NavigationProps {
  currentSection: number
  onNavigate: (section: number) => void
}

const sections = [
  { id: 0, label: "Home", icon: "⌂" },
  { id: 1, label: "Projects", icon: "◆" },
  { id: 2, label: "Certifications", icon: "✓" },
  { id: 3, label: "Education", icon: "▪" },
  { id: 4, label: "Personal", icon: "◉" },
]

export default function Navigation({ currentSection, onNavigate }: NavigationProps) {
  const [isVisible, setIsVisible] = useState(true)

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-accent/10">
      <div className="flex items-center justify-center h-16 px-8">
        <div className="flex gap-2">
          {sections.map((section) => (
            <button
              key={section.id}
              onClick={() => onNavigate(section.id)}
              className={`px-4 py-2 rounded-lg transition-all duration-300 text-sm font-medium ${
                currentSection === section.id
                  ? "bg-accent text-background"
                  : "text-muted-foreground hover:text-foreground hover:bg-accent/10"
              }`}
              aria-label={`Navigate to ${section.label}`}
            >
              <span className="hidden sm:inline">{section.label}</span>
              <span className="sm:hidden">{section.icon}</span>
            </button>
          ))}
        </div>
      </div>
    </nav>
  )
}
