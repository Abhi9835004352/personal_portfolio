"use client"

import { useEffect } from "react"
import { X } from "lucide-react"
import type { Project } from "@/types/project"

interface ProjectOverlayProps {
  project: Project
  onClose: () => void
}

export default function ProjectOverlay({ project, onClose }: ProjectOverlayProps) {
  useEffect(() => {
    document.body.style.overflow = "hidden"
    return () => {
      document.body.style.overflow = "unset"
    }
  }, [])

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
    }
    window.addEventListener("keydown", handleEscape)
    return () => window.removeEventListener("keydown", handleEscape)
  }, [onClose])

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md animate-fade-in">
      <div className="absolute inset-0 overflow-y-auto">
        <div className="min-h-full flex items-center justify-center p-4">
          <div className="relative w-full max-w-4xl bg-white rounded-2xl shadow-2xl animate-scale-in">
            {/* Close button */}
            <button
              onClick={onClose}
              className="absolute top-6 right-6 z-10 p-2 bg-black/10 hover:bg-black/20 rounded-full transition-colors duration-200"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Project content */}
            <div className="p-8 md:p-12">
              {/* Project header */}
              <div className="mb-8">
                <div className="flex items-center gap-4 mb-4">
                  <span className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-sm font-medium">
                    {project.category}
                  </span>
                  <span className="text-gray-500">{project.year}</span>
                </div>
                <h1 className="text-4xl md:text-5xl font-black text-black mb-4">{project.title}</h1>
                <p className="text-xl text-gray-700 leading-relaxed">{project.description}</p>
              </div>

              {/* Project image */}
              <div className="mb-8 aspect-video bg-gradient-to-br from-yellow-200 to-orange-300 rounded-xl overflow-hidden">
                <div className="w-full h-full flex items-center justify-center text-2xl font-handwriting text-gray-700">
                  Project Preview
                </div>
              </div>

              {/* Project details */}
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-2xl font-bold mb-4">Challenge</h3>
                  <p className="text-gray-700 leading-relaxed mb-6">{project.challenge}</p>

                  <h3 className="text-2xl font-bold mb-4">Solution</h3>
                  <p className="text-gray-700 leading-relaxed">{project.solution}</p>
                </div>

                <div>
                  <h3 className="text-2xl font-bold mb-4">Services</h3>
                  <ul className="space-y-2 mb-6">
                    {project.services.map((service, index) => (
                      <li key={index} className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
                        <span className="text-gray-700">{service}</span>
                      </li>
                    ))}
                  </ul>

                  <h3 className="text-2xl font-bold mb-4">Results</h3>
                  <p className="text-gray-700 leading-relaxed">{project.results}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
