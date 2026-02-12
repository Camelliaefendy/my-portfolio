import { portfolioData } from "../data/portfolioData"


export default function PortfolioSection() {
  return (
    
    <section
      id="projects"
      className="relative z-10 px-6 py-20 py-24 px-6 md:px-12"
    >
      
      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <div className="mb-16 text-center">
          
          
          <h2 className="text-3xl font-bold text-center text-[var(--maroon)] mb-5">
            My Projects
          </h2>
          <p className="mt-4 text-gray-600">
            Selected projects showcasing my technical and problem-solving skills
          </p>
        </div>

        {/* Projects */}
        <div className="space-y-20">
          {portfolioData.map((project) => (
            <div
              key={project.title}
              className="rounded-2xl bg-white/50 glass border border-gray-200 p-8"
            >
              <h3 className="text-2xl font-semibold text-900">
                {project.title}
              </h3>

              {/* Tech Stack */}
              <div className="mt-4 flex flex-wrap gap-3">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-[var(--maroon)]/40 px-4 py-2 text-[var(--maroon)] text-sm text-700"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* STAR Content */}
              <div className="mt-6 space-y-4 text-white-700">
                <p>
                  <strong>Situation:</strong> {project.situation}
                </p>
                <p>
                  <strong>Task:</strong> {project.task}
                </p>
                <p>
                  <strong>Action:</strong> {project.action}
                </p>
                <p>
                  <strong>Result:</strong> {project.result}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
