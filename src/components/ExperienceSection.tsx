import { experiences } from "../data/experience"

export default function ExperienceSection() {
  return (

    
    <section id="experience" className="relative z-10 px-6 py-20">
      
      <h2 className="text-3xl font-bold text-center text-[var(--maroon)] mb-16">
        Experience
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto px-6">
        {experiences.map((exp, index) => (
          <div
            key={index}
            className="bg-white rounded-3xl p-6 shadow-sm hover:shadow-md transition"
          >
            <h3 className="text-xl font-semibold">
              {exp.company}
            </h3>

            <p className="text-sm text-gray-600 mt-1">
              {exp.position}
            </p>

            <p className="text-sm text-gray-500 mt-1">
              {exp.date}
            </p>

            <ul className="list-disc list-inside mt-5 space-y-2 text-sm">
              {exp.responsibilities.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
