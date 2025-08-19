"use client"

import { useEffect, useRef } from "react"
export default function HeroSection() {
  const nameRef = useRef<HTMLHeadElement>(null)
  const taglineRef = useRef<HTMLDivElement>(null)
  const imageRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (nameRef.current) {
        const rect = nameRef.current.getBoundingClientRect()
        const x = e.clientX - rect.left
        const y = e.clientY - rect.top
        const centerX = rect.width / 2
        const centerY = rect.height / 2
        const rotateX = (y - centerY) / 20
        const rotateY = (centerX - x) / 20

        nameRef.current.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`
      }
    }

    const handleMouseLeave = () => {
      if (nameRef.current) {
        nameRef.current.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg)"
      }
    }

    const nameElement = nameRef.current
    if (nameElement) {
      nameElement.addEventListener("mousemove", handleMouseMove)
      nameElement.addEventListener("mouseleave", handleMouseLeave)

      return () => {
        nameElement.removeEventListener("mousemove", handleMouseMove)
        nameElement.removeEventListener("mouseleave", handleMouseLeave)
      }
    }
  }, [])

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY
      if (taglineRef.current) {
        taglineRef.current.style.transform = `translateY(${scrolled * 0.3}px)`
      }
      if (nameRef.current) {
        nameRef.current.style.transform = `translateY(${scrolled * 0.1}px)`
      }
      if (imageRef.current) {
        imageRef.current.style.transform = `translateY(${scrolled * 0.2}px)`
      }
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <div className="flex flex-col justify-between min-h-screen px-8 pb-12 pt-20">
      <div className="flex-1 flex items-center justify-between">
        <div ref={taglineRef} className="max-w-md transform transition-transform duration-1000 ease-out">
          <p className="text-gray-700 text-xl md:text-2xl leading-relaxed font-handwriting animate-fade-in">
            <span className="inline-block hover:text-yellow-600 hover:scale-110 transition-all duration-300 cursor-default">
              Hello!
            </span>{" "}
            I'm a passionate full-stack developer,
            <br />
            crafting modern web experiences with{" "}
            <span className="relative group">
              <span className="text-yellow-600 hover:text-orange-600 transition-colors duration-300">React</span>
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-yellow-400 group-hover:w-full transition-all duration-500"></span>
            </span>{" "}
            and{" "}
            <span className="relative group">
              <span className="text-orange-600 hover:text-yellow-600 transition-colors duration-300">TypeScript</span>
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-orange-400 group-hover:w-full transition-all duration-500"></span>
            </span>
            .
          </p>
          <div className="mt-6 space-y-2">
            <h2 className="text-2xl md:text-3xl font-display font-bold text-gray-900">Full-Stack Web Developer</h2>
            <p className="text-gray-600 text-lg">Turning ideas into scalable, user-friendly applications</p>
          </div>
        </div>

        <div
          ref={imageRef}
          className="hidden md:block relative group transform transition-all duration-700 ease-out hover:scale-105"
        >
          <div className="absolute -inset-1 bg-gradient-to-r from-yellow-400 via-orange-400 to-yellow-500 rounded-full blur opacity-30 group-hover:opacity-60 transition duration-1000 group-hover:duration-200 animate-pulse"></div>
          <div className="relative">
            <img
              src="/portfolio.png"
              alt="Daniel Sun - Full Stack Developer"
              className="w-64 h-64 lg:w-72 lg:h-72 rounded-full object-cover shadow-2xl border-4 border-white group-hover:shadow-yellow-400/25 transition-all duration-500"
            />
            <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-yellow-400/10 to-orange-400/10 group-hover:from-yellow-400/20 group-hover:to-orange-400/20 transition-all duration-500"></div>
          </div>
          <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-green-400 rounded-full border-4 border-white shadow-lg animate-pulse"></div>
        </div>
      </div>

      <div className="flex justify-center">
        <h1
          ref={nameRef}
          className="text-black font-black text-[6rem] md:text-[10rem] lg:text-[13rem] xl:text-[15rem] leading-none tracking-tight cursor-default select-none transition-all duration-300 ease-out hover:text-white"
          style={{ transformStyle: "preserve-3d" }}
        >
          <span className="inline-block hover:animate-bounce">
            A
          </span>
          <span className="inline-block hover:animate-bounce" style={{ animationDelay: "0.1s" }}>
            B
          </span>
          <span className="inline-block hover:animate-bounce" style={{ animationDelay: "0.2s" }}>
            H
          </span>
          <span className="inline-block hover:animate-bounce" style={{ animationDelay: "0.3s" }}>
            I
          </span>
          <span className="inline-block hover:animate-bounce" style={{ animationDelay: "0.4s" }}>
            S
          </span>
          <span className="inline-block hover:animate-bounce" style={{ animationDelay: "0.5s" }}>
            H
          </span>
          <span className="inline-block mx-4">
            E
          </span>
          <span className="inline-block hover:animate-bounce" style={{ animationDelay: "0.6s" }}>
            K
          </span>
        </h1>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-gray-400 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-gray-400 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </div>
  )
}
