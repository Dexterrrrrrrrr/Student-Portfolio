"use client"

import { useEffect, useRef, useState } from "react"
import { Code2, Zap, Eye, ExternalLink, X } from "lucide-react"

interface Project {
  id: number
  title: string
  category: string
  shortDescription: string
  fullDescription: string
  technologies: string[]
  highlights: string[]
  icon: React.ReactNode
  color: string
}

const projects: Project[] = [
  {
    id: 1,
    title: "Knowledge Management System (KMS)",
    category: "Information System",
    shortDescription:
      "Web-based KMS for LSPU using RAG, semantic search, and dynamic RBAC for efficient data retrieval across university departments with analytics dashboards.",
    fullDescription:
      "A comprehensive Knowledge Management System developed for Laguna State Polytechnic University using a User-Centered Design approach. The system addresses inefficient data retrieval by integrating Retrieval-Augmented Generation (RAG) and semantic search capabilities, enabling users to query the database using natural language. Dynamic Role-Based Access Control (RBAC) ensures data security across different departments, while real-time analytics dashboards monitor resource utilization and research impact.",
    technologies: ["React", "Node.js", "RAG", "Semantic Search", "RBAC", "SQL"],
    highlights: [
      "Natural Language Query Processing",
      "Dynamic Role-Based Access Control",
      "Real-time Analytics Dashboards",
      "Multi-Department Data Security",
    ],
    icon: <Code2 className="h-6 w-6" />,
    color: "from-blue-600/20 to-blue-500/10 border-blue-500/30 hover:border-blue-500/60",
  },
  {
    id: 2,
    title: "Robolan Junkman",
    category: "Robotics Engineering",
    shortDescription:
      "Championship combat robot with custom ESP32-based control system, high-RPM kinetic weapon, and reinforced chassis for competitive weight-class warfare.",
    fullDescription:
      "A high-performance combat robot engineered for competitive weight-class warfare. Unlike traditional builds, this robot features a custom-coded control system based on the ESP32 microcontroller, enabling low-latency wireless communication and precise motor management. The system includes a high-RPM kinetic energy weapon coupled with a reinforced metal chassis, securing a Championship title against competitive entries.",
    technologies: ["ESP32", "C++", "Wi-Fi/ESP-NOW", "Hardware Engineering", "Control Systems"],
    highlights: [
      "Custom ESP32 Microcontroller Programming",
      "Low-Latency Wireless Communication",
      "High-Torque DC Motor Control",
      "Championship-Winning Design",
      "Reinforced Sheet Metal Armor",
    ],
    icon: <Zap className="h-6 w-6" />,
    color: "from-orange-600/20 to-orange-500/10 border-orange-500/30 hover:border-orange-500/60",
  },
  {
    id: 3,
    title: "DeskVision",
    category: "Computer Vision",
    shortDescription:
      "AI-powered automated inventory system using YOLOv8m to detect and count 8 workspace items in real-time with live Tailwind CSS dashboard updates.",
    fullDescription:
      "An innovative web-based automated inventory system powered by computer vision and AI. DeskVision uses a custom-trained YOLOv8m model to detect, classify, and count stationery items in real-time, identifying 8 specific workspace items. Built with Node.js backend and FastAPI for ML inference, the system logs every identified object and updates a responsive Tailwind CSS dashboard instantly, providing automated digital inventory counts and practical AI application in workspace management.",
    technologies: ["Node.js", "FastAPI", "YOLOv8m", "Computer Vision", "React", "Tailwind CSS"],
    highlights: [
      "Real-Time Object Detection & Classification",
      "Custom YOLOv8m Model Training",
      "Live Dashboard Updates",
      "8 Item Type Recognition",
      "Automated Inventory Tracking",
      "Hybrid Node.js + Python Architecture",
    ],
    icon: <Eye className="h-6 w-6" />,
    color: "from-purple-600/20 to-purple-500/10 border-purple-500/30 hover:border-purple-500/60",
  },
]

export default function ProjectsSection() {
  const titleRef = useRef<HTMLDivElement>(null)
  const cardsRef = useRef<(HTMLDivElement | null)[]>([])
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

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

  const openProject = (project: Project) => {
    setSelectedProject(project)
    setIsModalOpen(true)
  }

  const closeProject = () => {
    setIsModalOpen(false)
    setTimeout(() => setSelectedProject(null), 300)
  }

  return (
    <div className="h-full w-full bg-gradient-to-br from-background to-slate-900/50 flex flex-col items-center justify-center px-8 py-20 overflow-y-auto">
      <div className="max-w-5xl w-full">
        <div ref={titleRef} className="mb-12">
          <h2 className="text-5xl font-bold tracking-tight text-balance mb-4">Featured Projects</h2>
          <div className="h-1 w-16 bg-accent rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <div
              key={project.id}
              ref={(el) => {
                cardsRef.current[index] = el
              }}
              onClick={() => openProject(project)}
              className={`bg-gradient-to-br ${project.color} rounded-xl p-6 backdrop-blur-sm transition-all duration-300 hover:shadow-lg cursor-pointer group border`}
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="text-accent group-hover:scale-110 transition-transform flex-shrink-0">
                  {project.icon}
                </div>
                <div className="flex-grow">
                  <p className="text-xs text-accent/70 font-semibold uppercase tracking-wider">{project.category}</p>
                  <h3 className="text-xl font-bold text-foreground mt-1 group-hover:text-accent transition-colors">
                    {project.title}
                  </h3>
                </div>
              </div>

              <p className="text-muted-foreground text-sm mb-4 line-clamp-3">{project.shortDescription}</p>

              <div className="flex flex-wrap gap-2 mb-4">
                {project.technologies.slice(0, 3).map((tech, idx) => (
                  <span
                    key={idx}
                    className="px-2 py-1 text-xs bg-accent/10 border border-accent/30 text-accent rounded-full"
                  >
                    {tech}
                  </span>
                ))}
                {project.technologies.length > 3 && (
                  <span className="px-2 py-1 text-xs bg-accent/10 border border-accent/30 text-accent rounded-full">
                    +{project.technologies.length - 3}
                  </span>
                )}
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-accent/10">
                <span className="text-xs text-muted-foreground">View Details</span>
                <ExternalLink className="h-4 w-4 text-accent/50 group-hover:text-accent transition-colors" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Project Detail Modal */}
      {isModalOpen && selectedProject && (
        <div
          className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-in fade-in duration-300"
          onClick={closeProject}
        >
          <div
            className="bg-slate-900 rounded-xl border border-accent/30 w-full max-w-2xl max-h-[85vh] overflow-hidden flex flex-col animate-in zoom-in-95 duration-300"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className={`bg-gradient-to-r ${selectedProject.color} p-6 border-b border-accent/20`}>
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3">
                  <div className="text-accent">{selectedProject.icon}</div>
                  <div>
                    <p className="text-xs text-accent/70 font-semibold uppercase tracking-wider">
                      {selectedProject.category}
                    </p>
                    <h2 className="text-2xl font-bold text-foreground mt-1">{selectedProject.title}</h2>
                  </div>
                </div>
                <button
                  onClick={closeProject}
                  className="p-2 hover:bg-slate-800 rounded-lg transition-colors flex-shrink-0"
                >
                  <X className="h-5 w-5 text-foreground" />
                </button>
              </div>
            </div>

            {/* Modal Content */}
            <div className="flex-1 overflow-y-auto p-6">
              <div className="mb-6">
                <h3 className="text-sm font-semibold text-accent mb-3">Project Overview</h3>
                <p className="text-muted-foreground leading-relaxed">{selectedProject.fullDescription}</p>
              </div>

              <div className="mb-6">
                <h3 className="text-sm font-semibold text-accent mb-3">Key Highlights</h3>
                <ul className="space-y-2">
                  {selectedProject.highlights.map((highlight, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-muted-foreground text-sm">
                      <span className="text-accent mt-1">▸</span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-accent mb-3">Technologies</h3>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.technologies.map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1.5 text-xs bg-accent/10 border border-accent/30 text-accent rounded-lg hover:bg-accent/20 transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
