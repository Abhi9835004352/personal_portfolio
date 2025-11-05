"use client"

import { useState } from "react"
import Image from "next/image"

const projects = [
  {
    id: 1,
    title: "AI-based-emotion detection system",
    description:
      "AI-Emotion-Detection is a real-time application that uses deep learning and computer vision to analyze facial expressions and accurately detect human emotions. It combines Python backend, machine learning models like TensorFlow or PyTorch, OpenCV for image processing, and a JavaScript frontend to deliver interactive emotion recognition.",
    image: "/projects/p1.png",
    technologies: ["Python", "TensorFlow", "Javascript", "FastAPI", "OpenCV"],
    liveUrl: "https://ai-emotion-detection-byf3.onrender.com",
    githubUrl: "https://github.com/Abhi9835004352/AI-emotion-detection",
    featured: true,
  },
  {
    id: 2,
    title: "College Fest Website",
    description:
      "Halcyon is the official web platform for our college's annual fest. This repository contains the frontend of the Halcyon platform, built using React and Vite, offering a smooth and responsive user experience for attendees, organizers, and participants.",
    image: "/projects/p2.png",
    technologies: ["React", "NodeJS", "MongDB", "JWTAuth", "NodeMailer"],
    liveUrl: "https://halcyonsit.in",
    githubUrl: "https://github.com/danielsun/task-manager",
    featured: true,
  },
  {
    id: 3,
    title: "Weather Dashboard",
    description:
      "Interactive weather dashboard with location-based forecasts, charts, and responsive design for mobile and desktop.",
    image: "/projects/p3.png",
    technologies: ["React", "Chart.js", "OpenWeather API", "CSS Grid"],
    liveUrl: "https://kaushalsahu07.github.io/weather/",
    githubUrl: "https://github.com/Abhi9835004352/weather_api-redis-",
    featured: true,
  },
  {
    id: 4,
    title: "Portfolio Website",
    description:
      "Personal portfolio website showcasing projects and skills with smooth animations and responsive design.",
    image: "/projects/p4.png",
    technologies: ["Next.js", "Framer Motion", "Tailwind CSS", "Vercel"],
    liveUrl: "https://personal-portfolio-oexn.vercel.app/",
    githubUrl: "https://github.com/abhi9835004352/personal_portfolio",
    featured: true,
  },
]

export default function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<(typeof projects)[0] | null>(null)

  return (
    <section id="projects" className="min-h-screen py-20 px-6 md:px-12 lg:px-20">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="font-handwriting text-2xl md:text-3xl text-gray-800 mb-4 transform -rotate-1">
            My recent work
          </div>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
            FEATURED PROJECTS
          </h2>
          <p className="text-lg text-gray-700 max-w-2xl mx-auto">
            A selection of projects that showcase my skills in full-stack development, UI/UX design, and modern web
            technologies.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {projects
            .filter((p) => p.featured)
            .map((project) => (
              <div
                key={project.id}
                className="group bg-white/80 backdrop-blur-sm rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer"
                onClick={() => setSelectedProject(project)}
              >
                <div className="relative overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    width={600}
                    height={400}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <div className="p-6">
                  <h3 className="font-display text-2xl font-bold text-gray-900 mb-3">{project.title}</h3>
                  <p className="text-gray-700 mb-4 line-clamp-3">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-sm font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-4">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:text-blue-800 font-medium"
                      onClick={(e) => e.stopPropagation()}
                    >
                      Live Demo →
                    </a>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-600 hover:text-gray-800 font-medium"
                      onClick={(e) => e.stopPropagation()}
                    >
                      GitHub →
                    </a>
                  </div>
                </div>
              </div>
            ))}
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects
            .filter((p) => !p.featured)
            .map((project) => (
              <div
                key={project.id}
                className="group bg-white/60 backdrop-blur-sm rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-all duration-300 cursor-pointer"
                onClick={() => setSelectedProject(project)}
              >
                <div className="relative overflow-hidden">
                  <Image
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    width={400}
                    height={250}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-display text-xl font-bold text-gray-900 mb-2">{project.title}</h3>
                  <p className="text-gray-700 text-sm mb-3 line-clamp-2">{project.description}</p>
                  <div className="flex flex-wrap gap-1 mb-3">
                    {project.technologies.slice(0, 3).map((tech) => (
                      <span key={tech} className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs">
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 3 && (
                      <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs">
                        +{project.technologies.length - 3}
                      </span>
                    )}
                  </div>
                  <div className="flex gap-3 text-sm">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:text-blue-800 font-medium"
                      onClick={(e) => e.stopPropagation()}
                    >
                      Demo →
                    </a>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-600 hover:text-gray-800 font-medium"
                      onClick={(e) => e.stopPropagation()}
                    >
                      Code →
                    </a>
                  </div>
                </div>
              </div>
            ))}
        </div>
      </div>

      {/* Project Modal */}
      {selectedProject && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="relative">
              <Image
                src={selectedProject.image || "/placeholder.svg"}
                alt={selectedProject.title}
                width={800}
                height={400}
                className="w-full h-64 md:h-80 object-cover"
              />
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 bg-white/90 hover:bg-white rounded-full p-2 transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="p-6 md:p-8">
              <h3 className="font-display text-3xl font-bold text-gray-900 mb-4">{selectedProject.title}</h3>
              <p className="text-gray-700 mb-6 leading-relaxed">{selectedProject.description}</p>
              <div className="flex flex-wrap gap-2 mb-6">
                {selectedProject.technologies.map((tech) => (
                  <span key={tech} className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full font-medium">
                    {tech}
                  </span>
                ))}
              </div>
              <div className="flex gap-4">
                <a
                  href={selectedProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-yellow-400 hover:bg-yellow-500 text-black px-6 py-3 rounded-lg font-medium transition-colors"
                >
                  View Live Demo
                </a>
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-gray-300 hover:border-gray-400 text-gray-700 px-6 py-3 rounded-lg font-medium transition-colors"
                >
                  View Code
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
