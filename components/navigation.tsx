"use client"

import { useEffect, useState } from "react"

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState("")

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)

      const sections = ["skills", "projects", "experience", "contact"]
      const scrollPosition = window.scrollY + 100

      for (const section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const { offsetTop, offsetHeight } = element
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section)
            break
          }
        }
      }
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-40 flex justify-center pt-6 transition-all duration-300 ${
        isScrolled ? "bg-black/10 backdrop-blur-md" : ""
      }`}
    >
      <div
        className={`bg-black/80 backdrop-blur-sm rounded-full px-6 py-3 transition-all duration-300 hover:bg-black/90 ${
          isScrolled ? "scale-95 shadow-lg" : ""
        }`}
      >
        <ul className="flex items-center space-x-6 text-white text-sm font-medium">
          <li>
            <button
              onClick={() => scrollToSection("skills")}
              className={`hover:text-yellow-300 transition-colors duration-200 ${
                activeSection === "skills" ? "text-yellow-400" : ""
              }`}
            >
              Skills
            </button>
          </li>
          <li>
            <button
              onClick={() => scrollToSection("projects")}
              className={`hover:text-yellow-300 transition-colors duration-200 ${
                activeSection === "projects" ? "text-yellow-400" : ""
              }`}
            >
              Projects
            </button>
          </li>
          <li>
            <button
              onClick={() => scrollToSection("experience")}
              className={`hover:text-yellow-300 transition-colors duration-200 ${
                activeSection === "experience" ? "text-yellow-400" : ""
              }`}
            >
              Experience
            </button>
          </li>
          <li>
            <button
              onClick={() => scrollToSection("contact")}
              className={`hover:text-yellow-300 transition-colors duration-200 ${
                activeSection === "contact" ? "text-yellow-400" : ""
              }`}
            >
              Contact
            </button>
          </li>
          <li>
            <button
              onClick={() => scrollToSection("contact")}
              className="bg-yellow-400 text-black px-4 py-2 rounded-full hover:bg-yellow-300 hover:scale-105 transition-all duration-200 font-semibold"
            >
              Hire me
            </button>
          </li>
        </ul>
      </div>
    </nav>
  )
}
