"use client"

import type React from "react"
import { useState } from "react"
import {toast} from 'sonner';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  })
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    //Handle form submission here
    try{
      const response = await fetch("/api/contact",{
        method: "POST",
        headers: {
          "Content-Type":"application/json",
        },
        body: JSON.stringify(formData)
      });
      const result = await response.json();
      if(result.success){
        toast.success("MEssage sent successfully!")
        setFormData({
          name:"",
          email:"",
          subject:"",
          message:""
        })
      }else{
        toast.error(result.error || "Failed to send message");
      }
    }catch(error){
      console.error("Error:",error);
      toast.error("Something went wrong!!!");
    }finally{
      setIsLoading(false);
    }
  }
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }
  return (
    <section
      id="contact"
      className="min-h-screen px-6 md:px-12 lg:px-20 py-20 bg-gradient-to-br from-black to-gray-900 text-white"
    >
      <div className="max-w-6xl mx-auto">
        <div className="mb-16 text-center">
          <div className="font-handwriting text-2xl md:text-3xl text-yellow-400 mb-4 transform -rotate-1">
            Let's work together
          </div>
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-black mb-8 hover:text-yellow-400 transition-colors duration-300 cursor-default">
            GET IN TOUCH
          </h2>
          <p className="text-xl md:text-2xl font-handwriting text-gray-300 leading-relaxed max-w-3xl mx-auto">
            Have a project in mind or looking for a developer to join your team?{" "}
            <span className="text-yellow-400 hover:text-orange-400 transition-colors duration-300">
              I'd love to hear from you!
            </span>
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
            <h3 className="text-2xl font-bold mb-6 text-yellow-400">Send me a message</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg focus:outline-none focus:border-yellow-400 transition-colors"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg focus:outline-none focus:border-yellow-400 transition-colors"
                    placeholder="your@email.com"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="subject" className="block text-sm font-medium mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg focus:outline-none focus:border-yellow-400 transition-colors"
                  placeholder="Project inquiry"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg focus:outline-none focus:border-yellow-400 transition-colors resize-none"
                  placeholder="Tell me about your project..."
                />
              </div>
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-yellow-400 to-orange-500 text-black px-8 py-4 rounded-lg font-semibold hover:from-yellow-300 hover:to-orange-400 transition-all duration-300 hover:scale-105 transform"
              >
                Send Message
              </button>
            </form>
          </div>

          <div className="space-y-8">
            <div className="group">
              <h3 className="text-xl font-semibold mb-2 text-yellow-400 group-hover:text-orange-400 transition-colors duration-300">
                Email
              </h3>
              <a
                href="mailto:abhishekforitutor@gmail.com"
                className="text-2xl hover:text-yellow-400 transition-colors duration-300 font-handwriting"
              >
                abhishekforitutor@gmail.com
              </a>
            </div>

            <div className="group">
              <h3 className="text-xl font-semibold mb-2 text-yellow-400 group-hover:text-orange-400 transition-colors duration-300">
                Connect with me
              </h3>
              <div className="space-y-2">
                <a href="https://github.com/Abhi9835004352" target="_blank" className="block text-lg hover:text-yellow-400 transition-colors duration-300">
                  GitHub
                </a>
                <a href="https://www.linkedin.com/in/abhishek-kumar-6640b42b0/" target="_blank" className="block text-lg hover:text-yellow-400 transition-colors duration-300">
                  LinkedIn
                </a>
                <a href="https://x.com/abhishe46265421" target="_blank" className="block text-lg hover:text-yellow-400 transition-colors duration-300">
                  X
                </a>
              </div>
            </div>

            <div className="relative">
              <div className="p-8 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-2xl text-black hover:scale-105 transition-transform duration-300">
                <h3 className="text-2xl font-bold mb-4">Ready to start your project?</h3>
                <p className="text-lg mb-6 opacity-90">
                  Let's discuss how I can help bring your web application ideas to life with modern technologies and
                  best practices.
                </p>
                <div className="space-y-2 text-sm opacity-80">
                  <p>✓ Full-stack development</p>
                  <p>✓ Responsive design</p>
                  <p>✓ Modern frameworks</p>
                  <p>✓ Performance optimization</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
