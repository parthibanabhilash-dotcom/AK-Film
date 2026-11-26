import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const interests = [
  { label: 'Emotional Storytelling', bg: 'bg-[#E11D48]' },
  { label: 'Realistic Characters', bg: 'bg-[#2563EB]' },
  { label: 'Visual Narratives', bg: 'bg-[#D97706]' },
  { label: 'Human Relationships', bg: 'bg-[#059669]' },
  { label: 'Meaningful Cinema', bg: 'bg-[#7C3AED]' },
  { label: 'Cinematic Compositions', bg: 'bg-[#DB2777]' },
  { label: 'Character-Driven Stories', bg: 'bg-[#0284C7]' },
]

function FadeIn({ children, delay = 0 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay }}
    >
      {children}
    </motion.div>
  )
}

export default function Philosophy() {
  return (
    <section className="py-24 md:py-36 bg-[#0F172A] text-white relative overflow-hidden">
      {/* Vibrant Gradient Glow */}
      <div
        className="absolute inset-0 opacity-30 pointer-events-none"
        style={{
          background: 'radial-gradient(circle at 20% 30%, #E11D48 0%, transparent 45%), radial-gradient(circle at 80% 70%, #2563EB 0%, transparent 45%)'
        }}
      />

      <div className="relative z-10 max-w-[1200px] mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <FadeIn>
            <div className="flex items-center justify-center gap-4 mb-8">
              <div className="h-0.5 w-12 bg-[#F59E0B]" />
              <span className="font-body text-xs font-bold tracking-[0.3em] text-[#F59E0B] uppercase">Film Philosophy</span>
              <div className="h-0.5 w-12 bg-[#F59E0B]" />
            </div>
          </FadeIn>

          <FadeIn delay={0.1}>
            <blockquote className="font-heading text-[clamp(1.8rem,4.5vw,3.6rem)] font-extrabold text-white leading-[1.2] max-w-4xl mx-auto">
              "Every story has a voice.{' '}
              <span className="text-[#F59E0B]">Every frame has an emotion.</span>{' '}
              Cinema brings them together."
            </blockquote>
          </FadeIn>

          <FadeIn delay={0.2}>
            <p className="font-body text-xs font-bold tracking-[0.25em] text-white/60 uppercase mt-6">
              — Aravindh Kumar
            </p>
          </FadeIn>
        </div>

        {/* Creative Interests */}
        <FadeIn delay={0.3}>
          <div className="border-t border-white/15 pt-12 text-center">
            <p className="font-body text-xs font-bold tracking-[0.3em] text-white/70 uppercase mb-8">Creative Interests</p>
            <div className="flex flex-wrap justify-center gap-3">
              {interests.map((interest, i) => (
                <motion.span
                  key={interest.label}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06 }}
                  className={`font-body text-xs md:text-sm font-bold text-white px-5 py-2.5 rounded-full shadow-md ${interest.bg}`}
                >
                  {interest.label}
                </motion.span>
              ))}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
