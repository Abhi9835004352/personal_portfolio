"use client"

import { useEffect, useRef } from "react"
import Navigation from "@/components/navigation"
import HeroSection from "@/components/hero-section"
import SkillsSection from "@/components/skills-section"
import ProjectsSection from "@/components/projects-section"
import ExperienceSection from "@/components/experience-section"
import ContactSection from "@/components/contact-section"
import ProjectOverlay from "@/components/project-overlay"
import { useProjectOverlay } from "@/hooks/use-project-overlay"

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { selectedProject, closeProject } = useProjectOverlay()

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY
      const rate = scrolled * -0.5

      if (containerRef.current) {
        const shapes = containerRef.current.querySelectorAll(".floating-shape")
        shapes.forEach((shape, index) => {
          const element = shape as HTMLElement
          const speed = 0.2 + index * 0.1
          element.style.transform = `translateY(${scrolled * speed}px) rotate(${scrolled * 0.1}deg)`
        })
      }
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <>
      <div ref={containerRef} className="relative">
        <div className="fixed inset-0 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-yellow-400 via-orange-400 to-yellow-300">
            {/* Animated floating shapes */}
            <div className="floating-shape absolute top-0 left-0 w-3/4 h-3/4 bg-gradient-to-br from-yellow-300 to-yellow-400 transform -skew-y-12 origin-top-left opacity-90"></div>
            <div className="floating-shape absolute top-20 left-20 w-2/3 h-2/3 bg-gradient-to-br from-yellow-200 to-yellow-300 transform -skew-y-6 origin-top-left opacity-70"></div>
            <div className="floating-shape absolute top-40 left-40 w-1/2 h-1/2 bg-gradient-to-br from-white/30 to-yellow-100/50 transform -skew-y-3 origin-top-left opacity-60"></div>
            <div className="floating-shape absolute top-60 right-20 w-1/3 h-1/3 bg-gradient-to-bl from-orange-300 to-yellow-400 transform skew-y-6 origin-top-right opacity-50"></div>
          </div>
        </div>

        <main className="relative z-10">
          <Navigation />
          <HeroSection />
          <SkillsSection />
          <ProjectsSection />
          <ExperienceSection />
          <ContactSection />
        </main>
      </div>

      {selectedProject && <ProjectOverlay project={selectedProject} onClose={closeProject} />}
    </>
  )
}
