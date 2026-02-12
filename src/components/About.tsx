import { motion } from "framer-motion"
import aboutImg from "../assets/about.jpg"

export default function About() {
  return (
    <section id="about" className="relative z-10 px-6 py-28">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        
        {/* LEFT - TEXT */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold text-[var(--maroon)] mb-6">
            About Me
          </h2>

          <p className="text-[var(--maroon)]/80 leading-relaxed mb-4">
            I am a Full-Stack Web Developer with a background in graphic design 
            and administrative support. My journey started in visual design, 
            where I developed a strong eye for layout, branding, and user experience.
          </p>

          <p className="text-[var(--maroon)]/80 leading-relaxed mb-4">
            Today, I specialize in building modern web applications using 
            React, TypeScript, and Tailwind CSS. I focus on writing clean, 
            maintainable code while ensuring intuitive and responsive interfaces.
          </p>

          <p className="text-[var(--maroon)]/80 leading-relaxed">
            My goal is to bridge design and development — creating digital 
            products that are both functional and visually engaging.
          </p>
        </motion.div>

        {/* RIGHT - IMAGE */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex justify-center"
        >
          <img
            src={aboutImg}
            alt="Camelia Effendy"
            className="w-100 h-80 object-cover rounded-3xl shadow-xl hover:scale-105 transition duration-300"
          />
        </motion.div>

      </div>
    </section>
  )
}
