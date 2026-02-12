import { motion } from "framer-motion"
import SkillsSection from "../components/SkillsSection"
import ExperienceSection from "../components/ExperienceSection"
import PortfolioSection from "../components/PortfolioSection"
import { FaLinkedinIn, FaInstagram, FaWhatsapp } from "react-icons/fa"
import About from "../components/About"
import { useState } from "react"
import { FaBars, FaTimes } from "react-icons/fa"


export default function Landing() {
  const [isOpen, setIsOpen] = useState(false)

 

  return (
    <div className="relative min-h-screen overflow-hidden font-monserrat">
      BACKGROUND DECOR
      <div className="absolute inset-0 bg-pink-50/45 backdrop-blur-sm z-0" />
      <div className="absolute -top-40 -right-40 w-[500px] h-[500px] bg-pink-300/30 rounded-full blur-3xl z-0" />
      <div className="absolute -top-1/3 -left-40 w-[400px] h-[400px] bg-[var(--maroon)]/30 rounded-full blur-3xl z-0" />

      <header className="fixed top-0 w-full z-50 backdrop-blur-md">
  <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
    
    <span className="font-bold text-[var(--maroon)]">
      CE
    </span>

    {/* Desktop Nav */}
    <nav className="hidden md:flex gap-8 text-sm text-[var(--maroon)]">
      <a href="#about">About</a>
      <a href="#projects">Projects</a>
      <a href="#skills">Skills</a>
      <a href="#experience">Experience</a>
      <a href="#contact">Contact</a>
    </nav>

    {/* Mobile Button */}
    <button
      onClick={() => setIsOpen(!isOpen)}
      className="md:hidden text-[var(--maroon)] text-xl"
    >
      {isOpen ? <FaTimes /> : <FaBars />}
    </button>
  </div>

  {/* Mobile Menu */}
  {isOpen && (
    <div className="md:hidden bg-white/80 backdrop-blur-lg px-6 pb-6">
      <div className="flex flex-col gap-4 text-[var(--maroon)] text-sm">
        <a href="#about" onClick={() => setIsOpen(false)}>About</a>
        <a href="#projects" onClick={() => setIsOpen(false)}>Projects</a>
        <a href="#skills" onClick={() => setIsOpen(false)}>Skills</a>
        <a href="#experience" onClick={() => setIsOpen(false)}>Experience</a>
        <a href="#contact" onClick={() => setIsOpen(false)}>Contact</a>
      </div>
    </div>
  )}
</header>




      

            {/* HERO COVER */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="relative z-10 min-h-screen flex flex-col items-center justify-center text-center px-6"
      >
        
        {/* Small Label */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-sm tracking-[0.3em] uppercase text-[var(--maroon)]/70 mb-6"
        >
          Personal Website
        </motion.p>

        {/* Name - Highlight */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="
            text-5xl sm:text-6xl md:text-7xl lg:text-8xl
            text-[var(--maroon)]
            leading-tight
          "
        >
          Camelia Effendy
        </motion.h1>

        {/* Role */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          className="mt-8"
        >
          <span className="px-8 py-3 border border-[var(--maroon)] rounded-full text-[var(--maroon)] tracking-wide">
            Full-Stack Web Developer
          </span>
        </motion.div>

        {/* Social Icons */} 
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          className="mt-8"
        >
        <div className="px-6 py-3 mt-8 flex justify-center gap-8 mb-15">
          <a href="https://www.linkedin.com/in/camelia-effendy/"
           target="_blank" aria-label="LinkedIn" 
           className="p-4 bg-white/50 backdrop-blur-md rounded-full shadow-md hover:scale-110 transition" > 
           <FaLinkedinIn className="w-6 h-6 text-[var(--maroon)]" /> </a> 
           <a href="https://www.instagram.com/cameliaeffendy/" target="_blank" aria-label="Instagram" 
           className="p-4 bg-white/50 backdrop-blur-md rounded-full shadow-md hover:scale-110 transition" > 
           <FaInstagram className="w-6 h-6 text-[var(--maroon)]" /> </a> 
           <a href="https://wa.me/6281374603703" target="_blank" aria-label="WhatsApp" 
           className="p-4 bg-white/50 backdrop-blur-md rounded-full shadow-md hover:scale-110 transition" > 
           <FaWhatsapp className="w-6 h-6 text-[var(--maroon)]" /> </a> </div> 
           </motion.div>

      </motion.section>



      {/* ABOUT */}
      <About />

      

      {/* DIVIDER */}
      <div className="relative z-10 flex justify-center my-20">
      <div className="w-24 h-[1px] bg-[var(--maroon)]/40 rounded-full" />
      </div>

      {/* PORTFOLIO */}
      <PortfolioSection />

      {/* DIVIDER */}
      <div className="relative z-10 flex justify-center my-20">
      <div className="w-24 h-[1px] bg-[var(--maroon)]/40 rounded-full" />
      </div>

      {/* SKILLS */}
      <SkillsSection />

      {/* DIVIDER */}
      <div className="relative z-10 flex justify-center my-20">
      <div className="w-24 h-[1px] bg-[var(--maroon)]/40 rounded-full" />
      </div>

      {/* EXPERIENCE */}
      <ExperienceSection />

      {/* TESTIMONIALS */}
      <section id="testimonials" className="relative z-10 px-6 py-28">
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-3xl font-bold text-center text-[var(--maroon)] mb-14"
        >
          What People Say
        </motion.h2>

        <div className="grid gap-8 md:grid-cols-2 max-w-5xl mx-auto">
          {[
            {
              name: "Alex Morgan",
              role: "Product Manager · NexaTech",
              quote:
                "Camelia delivered a clean, responsive web application that exceeded our expectations."
            },
            {
              name: "Sarah Lim",
              role: "Lead Developer · Aurora Studio",
              quote:
                "Proactive, reliable, and quick to adapt to feedback. A great full-stack developer."
            }
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="bg-white/40 backdrop-blur-lg rounded-3xl p-8 shadow-xl"
            >
              <p className="text-[var(--maroon)]/80 mb-6">
                “{item.quote}”
              </p>
              <p className="font-semibold text-[var(--maroon)]">
                {item.name}
              </p>
              <p className="text-sm text-[var(--maroon)]/60">
                {item.role}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CONTACT */} <section id="contact" className="relative z-10 px-6 py-28 text-center" >
        <motion.h2 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-3xl font-bold text-[var(--maroon)] mb-4" > Let’s Connect </motion.h2>
        <p className="text-[var(--maroon)]/70 mb-10"> Feel free to reach out for collaborations or just a friendly hello </p> 

        {/* Social Icons */} <div className="flex justify-center gap-8 mb-12">
          <a href="https://www.linkedin.com/in/camelia-effendy/"
           target="_blank" aria-label="LinkedIn" 
           className="p-4 bg-white/50 backdrop-blur-md rounded-full shadow-md hover:scale-110 transition" > 
           <FaLinkedinIn className="w-6 h-6 text-[var(--maroon)]" /> </a> 
           <a href="https://www.instagram.com/cameliaeffendy/" target="_blank" aria-label="Instagram" 
           className="p-4 bg-white/50 backdrop-blur-md rounded-full shadow-md hover:scale-110 transition" > 
           <FaInstagram className="w-6 h-6 text-[var(--maroon)]" /> </a> 
           <a href="https://wa.me/6281374603703" target="_blank" aria-label="WhatsApp" 
           className="p-4 bg-white/50 backdrop-blur-md rounded-full shadow-md hover:scale-110 transition" > 
           <FaWhatsapp className="w-6 h-6 text-[var(--maroon)]" /> </a> </div> 
           
           {/* Contact Button */} 
           <motion.a 
           whileHover={{ scale: 1.05 }} 
           whileTap={{ scale: 0.95 }} 
           href="https://mailto:cameliaeffendy79@gmail.com" 
           className=" inline-block bg-[var(--maroon)] text-white 
           px-7 py-3 rounded-full font-semibold shadow-lg hover:bg-[var(--maroon)]/70 transition " >
            Contact Me 
            </motion.a> 
            </section>

      {/* FOOTER */}
      <footer className="relative z-10 py-12 text-center text-sm text-[var(--maroon)]/60">
  © {new Date().getFullYear()} Designed & built by Camelia Effendy
</footer>

    </div>
  )
}
