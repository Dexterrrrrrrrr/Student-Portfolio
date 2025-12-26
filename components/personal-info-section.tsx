"use client"

import { useEffect, useRef } from "react"
import { Github, Linkedin, Mail, ExternalLink, Phone } from "lucide-react"

interface ContactItem {
  id: number
  title: string
  label: string
  value: string
  icon: React.ReactNode
  link?: string
  color?: string
}

export default function PersonalInfoSection() {
  const titleRef = useRef<HTMLDivElement>(null)
  const contactRef = useRef<(HTMLDivElement | null)[]>([])
  const bioRef = useRef<HTMLDivElement>(null)

  const contacts: ContactItem[] = [
    {
      id: 1,
      title: "Email",
      label: "Gmail",
      value: "dimanrebong41@gmail.com",
      icon: <Mail className="h-5 w-5" />,
      link: "mailto:dimanrebong41@gmail.com",
      color: "bg-red-500/20 border-red-500/30 hover:border-red-500/60",
    },
    {
      id: 2,
      title: "GitHub",
      label: "GitHub Profile",
      value: "github.com/Dexterrrrrrrrr",
      icon: <Github className="h-5 w-5" />,
      link: "https://github.com/Dexterrrrrrrrr",
      color: "bg-slate-600/20 border-slate-500/30 hover:border-slate-500/60",
    },
    {
      id: 3,
      title: "LinkedIn",
      label: "Professional Profile",
      value: "rebong-dexter-d-6b94043a0",
      icon: <Linkedin className="h-5 w-5" />,
      link: "https://www.linkedin.com/in/rebong-dexter-d-6b94043a0",
      color: "bg-blue-600/20 border-blue-500/30 hover:border-blue-500/60",
    },
    {
      id: 4,
      title: "Phone",
      label: "Contact Number",
      value: "0991-515-8514 / 0910-441-1030",
      icon: <Phone className="h-5 w-5" />,
      link: "tel:09915158514",
      color: "bg-green-600/20 border-green-500/30 hover:border-green-500/60",
    },
  ]

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (titleRef.current) {
            titleRef.current.style.animation = "fadeInUp 0.8s ease-out"
          }

          // Animate contact cards with stagger
          contactRef.current.forEach((card, index) => {
            if (card) {
              card.style.animation = "none"
              setTimeout(() => {
                if (card) {
                  card.style.animation = `fadeInUp 0.6s ease-out ${index * 0.12}s both`
                }
              }, 10)
            }
          })

          // Animate bio section
          if (bioRef.current) {
            bioRef.current.style.animation = "none"
            setTimeout(() => {
              if (bioRef.current) {
                bioRef.current.style.animation = `fadeInUp 0.6s ease-out ${contacts.length * 0.12}s both`
              }
            }, 10)
          }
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
          <h2 className="text-5xl font-bold tracking-tight text-balance mb-4">Get In Touch</h2>
          <div className="h-1 w-16 bg-accent rounded-full" />
        </div>

        {/* Contact Links */}
        <div className="space-y-4 mb-8">
          {contacts.map((contact, index) => (
            <a
              key={contact.id}
              href={contact.link}
              target={contact.link?.startsWith("http") ? "_blank" : undefined}
              rel={contact.link?.startsWith("http") ? "noopener noreferrer" : undefined}
              ref={(el) => {
                contactRef.current[index] = el
              }}
              className={`flex items-center gap-4 p-6 rounded-xl border transition-all duration-300 hover:shadow-lg group cursor-pointer ${contact.color}`}
            >
              <div className="text-accent group-hover:scale-110 transition-transform flex-shrink-0">
                {contact.icon}
              </div>
              <div className="flex-grow">
                <p className="text-sm text-muted-foreground">{contact.label}</p>
                <p className="text-foreground font-medium group-hover:text-accent transition-colors">{contact.value}</p>
              </div>
              <ExternalLink className="h-4 w-4 text-accent/50 group-hover:text-accent transition-colors flex-shrink-0" />
            </a>
          ))}
        </div>

        {/* Bio Section */}
        <div
          ref={bioRef}
          className="p-8 bg-gradient-to-r from-slate-800/40 to-slate-800/20 border border-accent/20 rounded-xl backdrop-blur-sm hover:border-accent/40 transition-all duration-300"
        >
          <h3 className="text-xl font-semibold text-foreground mb-4">About Me</h3>
          <p className="text-muted-foreground leading-relaxed">
            I'm a Computer Science student at Laguna State Polytechnic University specializing in Intelligent Systems. 
            Passionate about technology, data analytics, and emerging AI trends. Currently pursuing excellence in 
            software development and digital innovation. Always eager to learn, collaborate, and contribute to meaningful projects.
          </p>
          <div className="mt-6 grid grid-cols-2 gap-4">
            <div className="p-4 bg-accent/10 rounded-lg border border-accent/20">
              <p className="text-sm text-muted-foreground">Location</p>
              <p className="text-foreground font-medium">Victoria, Laguna, Philippines</p>
            </div>
            <div className="p-4 bg-accent/10 rounded-lg border border-accent/20">
              <p className="text-sm text-muted-foreground">Current Status</p>
              <p className="text-foreground font-medium">Student | Open to Opportunities</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
