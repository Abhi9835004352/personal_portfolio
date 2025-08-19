"use client"

import { useProjectOverlay } from "@/hooks/use-project-overlay"
import { projects } from "@/data/projects"

export default function WorkSection() {
  const { openProject } = useProjectOverlay()

  return (
    <section id="work" className="min-h-screen px-6 md:px-12 lg:px-20 py-20 bg-white/90 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-black text-black mb-6 hover:text-yellow-500 transition-colors duration-300 cursor-default">
            WORK
          </h2>
          <p className="text-xl md:text-2xl text-gray-700 font-handwriting max-w-2xl">
            Selected projects that showcase my passion for creating memorable brand experiences.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={project.id}
              onClick={() => openProject(project)}
              className="group cursor-pointer relative overflow-hidden rounded-2xl bg-gradient-to-br from-gray-100 to-gray-200 aspect-[4/3] hover:scale-105 transition-all duration-500 hover:shadow-2xl"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Project image placeholder */}
              <div className="absolute inset-0 bg-gradient-to-br from-yellow-200 to-orange-300 opacity-80 group-hover:opacity-100 transition-opacity duration-300"></div>

              {/* Project overlay */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 flex items-end p-6">
                <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <h3 className="text-2xl font-bold text-white mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {project.title}
                  </h3>
                  <p className="text-white/90 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                    {project.category}
                  </p>
                </div>
              </div>

              {/* Decorative elements */}
              <div className="absolute top-4 right-4 w-8 h-8 bg-white/20 rounded-full opacity-0 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300 delay-200"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
