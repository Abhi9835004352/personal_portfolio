"use client"

const experiences = [
  {
    title: "Full-Stack Intern",
    company: "Elva Tech",
    period: "May 2025 - Present",
    description:
      "Lead development of scalable web applications using React, Node.js, and cloud technologies. Mentor junior developers and collaborate with cross-functional teams.",
    achievements: [
      "Increased application performance by 40% through optimization",
      "Led migration to microservices architecture",
      "Mentored 5+ junior developers",
    ],
  },
  {
    title: "Amazon ML Summer School 2025 ",
    company: "Amazon",
    period: "Aug 2025",
    description:
      "Developed responsive web applications and collaborated with designers to create pixel-perfect user interfaces using React and modern CSS frameworks.",
    achievements: [
      "Delivered 20+ client projects on time",
      "Implemented design system used across all projects",
      "Reduced development time by 30% with reusable components",
    ],
  },
]

const education = [
  {
    degree: "Bachelor of Engineering ",
    school: "Siddaganga Institute of Technology, Tumkur",
    period: "2023-2027",
    description: "BE in CSE-(Artificial Intelligence & Machine Learning. Learning New technologies and getting inspired to work with good developers. Professors guide us with many relevant courses and always but us on track.",
  },
]

const certifications = [
  "Complete NodeJS Developer",
  "Amazon ML Summer School",
  "Meta React Developer Certificate",
  "Devops for Begineers Udemy",
  "Matlab Onramp",
  "Javascript for Begineers",
]

export default function ExperienceSection() {
  return (
    <section id="experience" className="min-h-screen py-20 px-6 md:px-12 lg:px-20">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <div className="font-handwriting text-2xl md:text-3xl text-gray-800 mb-4 transform rotate-1">
            My journey so far
          </div>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
            EXPERIENCE & EDUCATION
          </h2>
          <p className="text-lg text-gray-700 max-w-2xl mx-auto">
            A timeline of my professional growth and continuous learning in web development.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Work Experience */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-2xl font-bold text-gray-900 mb-8 flex items-center">
              <div className="w-3 h-3 bg-yellow-400 rounded-full mr-3"></div>
              Work Experience
            </h3>
            <div className="space-y-8">
              {experiences.map((exp, index) => (
                <div key={index} className="relative pl-8 border-l-2 border-yellow-200 last:border-l-0">
                  <div className="absolute -left-2 top-0 w-4 h-4 bg-yellow-400 rounded-full"></div>
                  <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-3">
                      <h4 className="font-display text-xl font-bold text-gray-900">{exp.title}</h4>
                      <span className="text-sm text-gray-600 font-medium">{exp.period}</span>
                    </div>
                    <div className="text-yellow-600 font-medium mb-3">{exp.company}</div>
                    <p className="text-gray-700 mb-4">{exp.description}</p>
                    <ul className="space-y-1">
                      {exp.achievements.map((achievement, i) => (
                        <li key={i} className="text-sm text-gray-600 flex items-start">
                          <span className="text-yellow-400 mr-2">•</span>
                          {achievement}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Education & Certifications */}
          <div className="space-y-8">
            {/* Education */}
            <div>
              <h3 className="font-display text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <div className="w-3 h-3 bg-orange-400 rounded-full mr-3"></div>
                Education
              </h3>
              {education.map((edu, index) => (
                <div key={index} className="bg-white/80 backdrop-blur-sm rounded-xl p-6 shadow-md">
                  <h4 className="font-display text-lg font-bold text-gray-900 mb-2">{edu.degree}</h4>
                  <div className="text-orange-600 font-medium mb-2">{edu.school}</div>
                  <div className="text-sm text-gray-600 mb-3">{edu.period}</div>
                  <p className="text-gray-700 text-sm">{edu.description}</p>
                </div>
              ))}
            </div>

            {/* Certifications */}
            <div>
              <h3 className="font-display text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <div className="w-3 h-3 bg-green-400 rounded-full mr-3"></div>
                Certifications
              </h3>
              <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 shadow-md">
                <ul className="space-y-3">
                  {certifications.map((cert, index) => (
                    <li key={index} className="flex items-center text-gray-700">
                      <div className="w-2 h-2 bg-green-400 rounded-full mr-3 flex-shrink-0"></div>
                      <span className="text-sm">{cert}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
