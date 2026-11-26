import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ChevronDown, MapPin, Film } from 'lucide-react'

function handleNavClick(hash) {
  const el = document.getElementById(hash)
  if (el) el.scrollIntoView({ behavior: 'smooth' })
}

export default function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])
  const opacity = useTransform(scrollYProgress, [0, 0.75], [1, 0])

  const container = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.06, delayChildren: 0.05 } }
  }
  const item = {
    hidden: { opacity: 0, y: 16 },
    show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.25, 0.1, 0.25, 1] } }
  }

  return (
    <section
      id="home"
      ref={ref}
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-white pt-24 pb-16"
    >
      {/* Lightweight GPU-friendly Radial Glows (no heavy CSS blur filters) */}
      <motion.div className="absolute inset-0 z-0 pointer-events-none will-change-transform" style={{ y: bgY }}>
        <div
          className="absolute -top-24 -right-24 w-[580px] h-[580px] rounded-full opacity-20"
          style={{ background: 'radial-gradient(circle, #E11D48 0%, #F59E0B 40%, transparent 70%)' }}
        />
        <div
          className="absolute -bottom-32 -left-24 w-[540px] h-[540px] rounded-full opacity-15"
          style={{ background: 'radial-gradient(circle, #2563EB 0%, #059669 40%, transparent 70%)' }}
        />
        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage: 'linear-gradient(#0F172A 1px, transparent 1px), linear-gradient(90deg, #0F172A 1px, transparent 1px)',
            backgroundSize: '64px 64px'
          }}
        />
      </motion.div>

      {/* Content */}
      <motion.div
        className="relative z-10 max-w-[1200px] mx-auto px-6 md:px-12 w-full will-change-[opacity]"
        style={{ opacity }}
        variants={container}
        initial="hidden"
        animate="show"
      >
        {/* Top Tag + Location */}
        <motion.div variants={item} className="flex flex-wrap items-center gap-3 mb-8">
          <span className="inline-flex items-center gap-1.5 bg-[#0F172A] text-white font-body text-[10px] font-semibold tracking-[0.25em] uppercase px-3.5 py-1.5 rounded-full">
            <Film size={12} className="text-[#F59E0B]" /> Tamil Cinema
          </span>
          <span className="inline-flex items-center gap-1.5 bg-[#F4F4F0] border border-[#E2E8F0] text-[#0F172A] font-body text-[10px] font-semibold tracking-[0.25em] uppercase px-3.5 py-1.5 rounded-full">
            <MapPin size={12} className="text-[#E11D48]" /> Madurai, India
          </span>
        </motion.div>

        {/* Name */}
        <motion.h1
          variants={item}
          className="font-heading font-extrabold text-[clamp(3.2rem,9vw,7.5rem)] leading-[0.92] text-[#0F172A] tracking-tight mb-4"
        >
          ARAVINDH
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#E11D48] via-[#D97706] to-[#2563EB]">
            KUMAR
          </span>
        </motion.h1>

        {/* Role */}
        <motion.div variants={item} className="flex items-center gap-4 mt-4 mb-8">
          <div className="h-1 w-12 bg-[#E11D48] rounded-full" />
          <p className="font-body text-xs md:text-sm font-bold tracking-[0.25em] text-[#0F172A] uppercase">
            Filmmaker · Director · Screenwriter · Storyteller
          </p>
        </motion.div>

        {/* Headline */}
        <motion.h2
          variants={item}
          className="font-heading text-[clamp(1.4rem,3.2vw,2.6rem)] text-[#0F172A] font-bold max-w-2xl leading-[1.2] mb-6"
        >
          "Every Frame Has a Story.{' '}
          <span className="text-[#2563EB]">Every Story Deserves to Be Told."</span>
        </motion.h2>

        {/* Description */}
        <motion.p
          variants={item}
          className="font-body text-[#475569] text-sm md:text-base leading-relaxed max-w-xl mb-10"
        >
          I am a passionate filmmaker driven by storytelling, visual expression, and the art of cinema.
          Through direction, writing, cinematography, and editing, I aim to transform creative ideas
          into meaningful cinematic experiences.
        </motion.p>

        {/* Highlight Stats */}
        <motion.div variants={item} className="flex flex-wrap items-center gap-6 mb-10">
          <div className="bg-[#0F172A] text-white px-5 py-3 rounded-lg flex items-center gap-3 shadow-sm">
            <span className="font-heading text-3xl font-extrabold text-[#F59E0B]">4</span>
            <span className="font-body text-[10px] font-semibold tracking-[0.2em] uppercase leading-tight">
              Short Films<br />Completed
            </span>
          </div>
          <div className="border-l-2 border-[#E11D48] pl-4">
            <p className="font-body text-xs font-bold tracking-[0.2em] text-[#E11D48] uppercase">Tamil Cinema</p>
            <p className="font-body text-xs text-[#475569] mt-0.5">Direction · Screenplay · Cinematography · Editing</p>
          </div>
        </motion.div>

        {/* Buttons */}
        <motion.div variants={item} className="flex flex-wrap gap-3.5">
          <button
            onClick={() => handleNavClick('filmography')}
            className="font-body text-xs font-bold tracking-[0.18em] uppercase px-7 py-4 bg-[#E11D48] text-white hover:bg-[#BE123C] transition-colors rounded-lg shadow-md shadow-[#E11D48]/20"
          >
            Explore My Films
          </button>
          <button
            onClick={() => handleNavClick('journey')}
            className="font-body text-xs font-bold tracking-[0.18em] uppercase px-7 py-4 bg-[#0F172A] text-white hover:bg-[#1E293B] transition-colors rounded-lg"
          >
            Discover My Journey
          </button>
          <button
            onClick={() => handleNavClick('contact')}
            className="font-body text-xs font-bold tracking-[0.18em] uppercase px-7 py-4 bg-white border-2 border-[#0F172A] text-[#0F172A] hover:bg-[#2563EB] hover:border-[#2563EB] hover:text-white transition-colors rounded-lg"
          >
            Contact Me
          </button>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        style={{ opacity }}
      >
        <span className="font-body text-[10px] font-bold tracking-[0.25em] text-[#475569] uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
        >
          <ChevronDown size={18} className="text-[#E11D48]" />
        </motion.div>
      </motion.div>
    </section>
  )
}
