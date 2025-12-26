"use client"

import { useEffect, useRef, useState } from "react"
import { Award, ExternalLink, X } from "lucide-react"

interface Certificate {
  id: number
  title: string
  issuer: string
  date: string
  description: string
  certNumber?: string
}

const certificates: Certificate[] = [
  {
    id: 1,
    title: "Data Future PH 2025",
    issuer: "Data Analytics Philippines & Emerson",
    date: "Nov 29, 2025",
    description:
      "Participated in a professional session focused on emerging trends in data analytics and future-ready data skills.",
    certNumber: "DAPh-25-8490778",
  },
  {
    id: 2,
    title: "Introduction to Extended Reality",
    issuer: "DICT Region X (ILCDB)",
    date: "Nov 18, 2025",
    description:
      "Completed a 4-hour technical session on the fundamentals and applications of Extended Reality (XR) technologies.",
    certNumber: "IXR-11-2025-427",
  },
  {
    id: 3,
    title: "Design Thinking Process",
    issuer: "DICT Caraga & ICT Industry Development Bureau",
    date: "Oct 15, 2025",
    description:
      "Trained in design thinking methodologies for digital startup development during the Ideation Wednesdays 2025 series.",
    certNumber: "CN-P25-0248",
  },
  {
    id: 4,
    title: "AI-Powered Future: Mastering Prompt Engineering",
    issuer: "DICT Region V (Tech4ED)",
    date: "Sept 6, 2025",
    description:
      "Attended an info session on leveraging Generative AI and mastering prompt engineering techniques for efficient development.",
    certNumber: "2025-IBWEB1830",
  },
  {
    id: 5,
    title: "Advancing Open RAN: AI & Machine Learning",
    issuer: "USAID & Asia Open RAN Academy",
    date: "Dec 14, 2024",
    description:
      "Completed a webinar on the integration of Artificial Intelligence and Machine Learning within Open RAN network architectures.",
  },
]

const GDRIVE_LINK = "https://drive.google.com/drive/folders/1x4rJfYfd50b9Qe_UC3y4rWWixvcyeKDm?usp=drive_link"

export default function CertificationsSection() {
  const titleRef = useRef<HTMLDivElement>(null)
  const cardsRef = useRef<(HTMLDivElement | null)[]>([])
  const gdriveRef = useRef<HTMLDivElement>(null)
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // Animate title
          if (titleRef.current) {
            titleRef.current.style.animation = "none"
            setTimeout(() => {
              if (titleRef.current) {
                titleRef.current.style.animation = "fadeInUp 0.8s ease-out"
              }
            }, 10)
          }

          // Animate cards with stagger
          cardsRef.current.forEach((card, index) => {
            if (card) {
              card.style.animation = "none"
              setTimeout(() => {
                if (card) {
                  card.style.animation = `fadeInUp 0.6s ease-out ${index * 0.1}s both`
                }
              }, 10)
            }
          })

          // Animate Google Drive section
          if (gdriveRef.current) {
            gdriveRef.current.style.animation = "none"
            setTimeout(() => {
              if (gdriveRef.current) {
                gdriveRef.current.style.animation = `fadeInUp 0.6s ease-out ${certificates.length * 0.1}s both`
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

  const openCertificate = (cert: Certificate) => {
    setSelectedCert(cert)
    setIsModalOpen(true)
  }

  const closeCertificate = () => {
    setIsModalOpen(false)
    setTimeout(() => setSelectedCert(null), 300)
  }

  return (
    <div className="h-full w-full bg-gradient-to-br from-background to-slate-900/50 flex flex-col items-center justify-center px-8 py-20 overflow-y-auto">
      <div className="max-w-4xl w-full">
        <div ref={titleRef} className="mb-12">
          <h2 className="text-5xl font-bold tracking-tight text-balance mb-4">2024-2025 Certifications</h2>
          <div className="h-1 w-16 bg-accent rounded-full" />
        </div>

        <div className="space-y-4">
          {certificates.map((cert, index) => (
            <div
              key={cert.id}
              ref={(el) => {
                cardsRef.current[index] = el
              }}
              onClick={() => openCertificate(cert)}
              className="bg-gradient-to-r from-slate-800/40 to-slate-800/20 border border-accent/20 rounded-xl p-6 backdrop-blur-sm hover:border-accent/40 transition-all duration-300 hover:shadow-lg hover:shadow-accent/10 cursor-pointer group"
            >
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 mt-1">
                  <Award className="h-5 w-5 text-accent group-hover:scale-110 transition-transform" />
                </div>
                <div className="flex-grow">
                  <h3 className="text-lg font-semibold text-foreground mb-1 group-hover:text-accent transition-colors">
                    {cert.title}
                  </h3>
                  <p className="text-sm text-accent mb-2">{cert.issuer}</p>
                  <p className="text-muted-foreground text-sm mb-3">{cert.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">{cert.date}</span>
                    {cert.certNumber && <span className="text-xs text-accent/70">Cert: {cert.certNumber}</span>}
                  </div>
                </div>
              </div>
            </div>
          ))}

          {/* Google Drive Link Section */}
          <div
            ref={gdriveRef}
            className="bg-gradient-to-r from-blue-900/40 to-blue-800/20 border border-blue-400/40 rounded-xl p-6 backdrop-blur-sm hover:border-blue-400/60 transition-all duration-300 hover:shadow-lg hover:shadow-blue-400/20 group mt-8"
          >
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 mt-1">
                <svg
                  className="h-5 w-5 text-blue-400 group-hover:scale-110 transition-transform"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M7 2a5 5 0 0 0-5 5v10a5 5 0 0 0 5 5h10a5 5 0 0 0 5-5V7a5 5 0 0 0-5-5H7zm0 2h10a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3zm3 4a1 1 0 0 0-1 1v4a1 1 0 0 0 2 0V9a1 1 0 0 0-1-1zm4 0a1 1 0 0 0-1 1v4a1 1 0 0 0 2 0V9a1 1 0 0 0-1-1z" />
                </svg>
              </div>
              <div className="flex-grow">
                <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-blue-400 transition-colors">
                  View All Certifications
                </h3>
                <p className="text-muted-foreground text-sm mb-4">
                  Access all your certificates and credentials in one secure location.
                </p>
                <a
                  href={GDRIVE_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg hover:from-blue-600 hover:to-blue-700 transition-all duration-300 font-medium text-sm group-hover:shadow-lg group-hover:shadow-blue-500/50"
                >
                  <ExternalLink className="h-4 w-4" />
                  Open Google Drive
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {isModalOpen && selectedCert && (
        <div
          className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-in fade-in duration-300"
          onClick={closeCertificate}
        >
          <div
            className="bg-slate-900 rounded-xl border border-accent/30 w-full max-w-2xl max-h-[80vh] overflow-hidden flex flex-col animate-in zoom-in-95 duration-300"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between p-6 border-b border-accent/20">
              <div>
                <h3 className="text-xl font-bold text-foreground">{selectedCert.title}</h3>
                <p className="text-sm text-accent mt-1">{selectedCert.issuer}</p>
              </div>
              <button onClick={closeCertificate} className="p-2 hover:bg-slate-800 rounded-lg transition-colors">
                <X className="h-5 w-5 text-foreground" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="flex-1 overflow-y-auto flex flex-col items-center justify-center p-8">
              <Award className="h-16 w-16 text-accent/40 mb-6" />
              <p className="text-muted-foreground text-center mb-4 text-lg">{selectedCert.description}</p>
              {selectedCert.certNumber && (
                <p className="text-sm text-accent font-semibold">Certificate ID: {selectedCert.certNumber}</p>
              )}
              <p className="text-sm text-muted-foreground mt-4">{selectedCert.date}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
