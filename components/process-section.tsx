export default function ProcessSection() {
  const steps = [
    {
      number: "01",
      title: "Discovery",
      description: "Understanding your vision, goals, and target audience through deep collaboration.",
    },
    {
      number: "02",
      title: "Strategy",
      description: "Crafting a comprehensive brand strategy that aligns with your business objectives.",
    },
    {
      number: "03",
      title: "Design",
      description: "Creating visual identities that capture your brand's essence and personality.",
    },
    {
      number: "04",
      title: "Delivery",
      description: "Providing you with all assets and guidelines needed for consistent brand execution.",
    },
  ]

  return (
    <section id="process" className="min-h-screen px-6 md:px-12 lg:px-20 py-20 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16">
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-black text-black mb-8 hover:text-yellow-500 transition-colors duration-300 cursor-default">
            PROCESS
          </h2>
          <p className="text-xl md:text-2xl text-gray-700 font-handwriting max-w-2xl">
            A proven methodology that ensures exceptional results every time.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div
              key={step.number}
              className="group relative p-8 bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl hover:from-yellow-50 hover:to-orange-50 transition-all duration-500 hover:scale-105 hover:shadow-xl cursor-default"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Step number */}
              <div className="text-6xl font-black text-yellow-400 mb-4 group-hover:text-orange-500 transition-colors duration-300 font-graffiti">
                {step.number}
              </div>

              {/* Step title */}
              <h3 className="text-2xl font-bold text-black mb-4 group-hover:text-gray-800 transition-colors duration-300">
                {step.title}
              </h3>

              {/* Step description */}
              <p className="text-gray-600 leading-relaxed group-hover:text-gray-700 transition-colors duration-300">
                {step.description}
              </p>

              {/* Decorative element */}
              <div className="absolute top-4 right-4 w-3 h-3 bg-yellow-400 rounded-full opacity-0 group-hover:opacity-100 group-hover:scale-150 transition-all duration-300"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
