export default function StorySection() {
  return (
    <section
      id="story"
      className="min-h-screen px-6 md:px-12 lg:px-20 py-20 bg-gradient-to-br from-orange-100 to-yellow-100"
    >
      <div className="max-w-4xl mx-auto">
        <div className="mb-16">
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-black text-black mb-8 hover:text-orange-500 transition-colors duration-300 cursor-default">
            STORY
          </h2>
        </div>

        <div className="space-y-12">
          <div className="relative">
            <p className="text-2xl md:text-3xl font-handwriting text-gray-800 leading-relaxed">
              I'm a designer who believes in the power of{" "}
              <span className="relative group">
                <span className="text-yellow-600 hover:text-orange-600 transition-colors duration-300">
                  authentic storytelling
                </span>
                <span className="absolute -bottom-2 left-0 w-0 h-1 bg-yellow-400 group-hover:w-full transition-all duration-500"></span>
              </span>{" "}
              and meaningful connections.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                With over 8 years of experience in the design industry, I've had the privilege of working with startups
                and established companies across SaaS and Web3 spaces.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                My approach combines strategic thinking with creative execution, ensuring every brand I craft tells a
                compelling story that resonates with its audience.
              </p>
            </div>
            <div className="relative">
              <div className="w-full h-80 bg-gradient-to-br from-yellow-300 to-orange-400 rounded-2xl relative overflow-hidden group hover:scale-105 transition-transform duration-300">
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors duration-300"></div>
                <div className="absolute bottom-4 right-4 font-handwriting text-white text-xl opacity-70 group-hover:opacity-100 transition-opacity duration-300">
                  That's me! 👋
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
