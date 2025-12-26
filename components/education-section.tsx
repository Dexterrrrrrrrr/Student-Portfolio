"use client"

import { useEffect, useRef } from "react"
import { GraduationCap, BookOpen } from "lucide-react"

interface EducationItem {
  id: number
  degree: string
  institution: string
  location: string
  period: string
  major?: string
  description?: string
  isCurrent?: boolean
}

const educationData: EducationItem[] = [
  {
    id: 1,
    degree: "Bachelor of Science in Computer Science",
    institution: "Laguna State Polytechnic University – Santa Cruz Campus",
    location: "Santa Cruz, Laguna",
    period: "Sep 2022 - Present",
    major: "Major in Intelligent Systems",
    isCurrent: true,
  },
  {
    id: 2,
    degree: "Information and Communication Technology (ICT)",
    institution: "Victoria Senior High School",
    location: "Victoria, Laguna",
    period: "2020 - 2022",
  },
  {
    id: 3,
    degree: "Junior High School",
    institution: "Nanhaya National High School",
    location: "Victoria, Laguna",
    period: "2016 - 2020",
  },
  {
    id: 4,
    degree: "Elementary Education",
    institution: "Gregoria A. Herradura Elementary School",
    location: "Victoria, Laguna",
    period: "2007 - 2016",
  },
]

export default function EducationSection() {
  const titleRef = useRef<HTMLDivElement>(null)
  const cardsRef = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (titleRef.current) {
            titleRef.current.style.animation = "fadeInUp 0.8s ease-out"
          }

          // Animate cards with stagger
          cardsRef.current.forEach((card, index) => {
            if (card) {
              card.style.animation = "none"
              setTimeout(() => {
                if (card) {
                  card.style.animation = `fadeInUp 0.6s ease-out ${index * 0.15}s both`
                }
              }, 10)
            }
          })
        }
      },
      { threshold: 0.2 },
    )

    if (titleRef.current) observer.observe(titleRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div className="h-full w-full bg-gradient-to-br from-background to-slate-900/50 flex flex-col items-center justify-center px-8 py-20 overflow-y-auto">
      <div className="max-w-4xl w-full">
        <div ref={titleRef} className="mb-12">
          <h2 className="text-5xl font-bold tracking-tight text-balance mb-4">Educational Path</h2>
          <div className="h-1 w-16 bg-accent rounded-full" />
        </div>

        <div className="space-y-6">
          {educationData.map((edu, index) => (
            <div
              key={edu.id}
              ref={(el) => {
                cardsRef.current[index] = el
              }}
              className={`relative bg-gradient-to-r from-slate-800/40 to-slate-800/20 border rounded-xl p-6 backdrop-blur-sm transition-all duration-300 hover:shadow-lg group ${
                edu.isCurrent ? "border-accent/60 hover:border-accent hover:shadow-accent/20" : "border-accent/20 hover:border-accent/40 hover:shadow-accent/10"
              }`}
            >
              {edu.isCurrent && (
                <div className="absolute -top-3 right-6 bg-accent text-background px-3 py-1 rounded-full text-xs font-semibold">
                  Current
                </div>
              )}

              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 mt-1">
                  {edu.isCurrent ? (
                    <GraduationCap className="h-6 w-6 text-accent group-hover:scale-110 transition-transform" />
                  ) : (
                    <BookOpen className="h-6 w-6 text-accent/70 group-hover:scale-110 transition-transform" />
                  )}
                </div>

                <div className="flex-grow">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-xl font-semibold text-foreground mb-1 group-hover:text-accent transition-colors">
                        {edu.degree}
                      </h3>
                      <p className="text-accent font-medium mb-1">{edu.institution}</p>
                      {edu.major && (
                        <p className="text-sm text-accent/80 mb-2 italic">{edu.major}</p>
                      )}
                      <p className="text-sm text-muted-foreground">{edu.location}</p>
                    </div>
                    <div className="text-right text-sm text-muted-foreground whitespace-nowrap">
                      {edu.period}
                    </div>
                  </div>
                </div>
              </div>

              {/* Timeline connector */}
              {index < educationData.length - 1 && (
                <div className="absolute -bottom-7 left-[30px] w-0.5 h-6 bg-gradient-to-b from-accent/40 to-transparent" />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
