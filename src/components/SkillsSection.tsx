import { motion } from "framer-motion"
import SkillCard from "./SkillsCard"
import { skills } from "../data/skills"

export default function SkillsSection() {
  return (
    <section id="skills" className="relative z-10 px-6 py-20">
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-3xl font-bold text-center text-[var(--maroon)] mb-16"
      >
        Highlight Skills
      </motion.h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-12 max-w-4xl mx-auto">
        {skills.map((skill, index) => (
          <motion.div
            key={skill.name}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ scale: 1.05 }}
          >
            <SkillCard {...skill} />
          </motion.div>
        ))}
      </div>
    </section>
  )
}
