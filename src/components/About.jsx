import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Quote } from 'lucide-react'

function FadeIn({ children, delay = 0, className = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

const roles = [
  { name: 'Film Direction', color: 'bg-[#E11D48]/10 text-[#E11D48] border-[#E11D48]/30' },
  { name: 'Assistant Direction', color: 'bg-[#2563EB]/10 text-[#2563EB] border-[#2563EB]/30' },
  { name: 'Story Writing', color: 'bg-[#D97706]/10 text-[#D97706] border-[#D97706]/30' },
  { name: 'Screenplay Writing', color: 'bg-[#059669]/10 text-[#059669] border-[#059669]/30' },
  { name: 'Cinematography', color: 'bg-[#7C3AED]/10 text-[#7C3AED] border-[#7C3AED]/30' },
  { name: 'Video Editing', color: 'bg-[#0F172A]/10 text-[#0F172A] border-[#0F172A]/30' },
]

export default function About() {
  return (
    <section id="about" className="py-24 md:py-36 bg-[#F4F4F0] relative overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12">
        {/* Section Label */}
        <FadeIn>
          <div className="flex items-center gap-3 mb-12">
            <div className="h-1 w-10 bg-[#2563EB] rounded-full" />
            <span className="font-body text-xs font-bold tracking-[0.25em] text-[#2563EB] uppercase">
              The Person Behind The Frames
            </span>
          </div>
        </FadeIn>

        <div className="grid md:grid-cols-2 gap-14 md:gap-20 items-start">
          {/* Left: Portrait placeholder */}
          <FadeIn delay={0.1}>
            <div className="relative">
              <div className="relative w-full aspect-[3/4] bg-[#0F172A] rounded-2xl overflow-hidden shadow-xl flex flex-col items-center justify-center">
                <div
                  className="absolute inset-0"
                  style={{
                    background: 'linear-gradient(145deg, #0F172A 0%, #1E293B 55%, #E11D48 140%)',
                  }}
                />
                <div className="relative z-10 text-center px-8">
                  <div className="w-24 h-24 rounded-full bg-white/10 border-2 border-[#F59E0B] flex items-center justify-center mx-auto mb-5">
                    <span className="font-heading text-4xl font-extrabold text-white">A</span>
                  </div>
                  <p className="font-body text-xs font-bold tracking-[0.25em] text-white uppercase">Portrait Placeholder</p>
                  <p className="font-body text-xs text-white/60 mt-1">Replace with filmmaker photograph</p>
                </div>
                {/* Film strip sides */}
                <div className="absolute left-2 top-0 bottom-0 w-4 flex flex-col justify-around py-3">
                  {Array.from({ length: 12 }).map((_, i) => (
                    <div key={i} className="h-4 w-3 bg-white/20 rounded-sm" />
                  ))}
                </div>
                <div className="absolute right-2 top-0 bottom-0 w-4 flex flex-col justify-around py-3">
                  {Array.from({ length: 12 }).map((_, i) => (
                    <div key={i} className="h-4 w-3 bg-white/20 rounded-sm" />
                  ))}
                </div>
              </div>
              <p className="mt-4 font-body text-xs font-bold tracking-[0.2em] text-[#475569] text-center uppercase">
                Aravindh Kumar — Madurai, Tamil Nadu
              </p>
            </div>
          </FadeIn>

          {/* Right: Text */}
          <div className="flex flex-col gap-7">
            <FadeIn delay={0.15}>
              <h2 className="font-heading text-[clamp(2rem,4.5vw,3.2rem)] font-bold text-[#0F172A] leading-tight">
                "Cinema Is My Way of{' '}
                <span className="text-[#E11D48]">Seeing the World."</span>
              </h2>
            </FadeIn>

            <FadeIn delay={0.2}>
              <div className="space-y-4 font-body text-sm md:text-base text-[#475569] leading-relaxed">
                <p>
                  I am <strong className="text-[#0F172A]">Aravindh Kumar</strong>, an aspiring filmmaker based in Madurai, Tamil Nadu.
                  My passion for cinema comes from storytelling, visual creativity, and the power of moving images to communicate emotions.
                </p>
                <p>
                  Having worked on four short-film projects, I have explored different aspects of filmmaking —
                  direction, assistant direction, story writing, screenplay development, cinematography, and editing.
                </p>
                <p>
                  I am continuously developing my creative vision, improving my filmmaking knowledge, and exploring
                  new ways to tell meaningful stories. My ambition is to grow within the film industry, collaborate
                  with talented creative professionals, and contribute powerful stories to cinema.
                </p>
              </div>
            </FadeIn>

            {/* Creative Roles */}
            <FadeIn delay={0.25}>
              <div>
                <p className="font-body text-xs font-bold tracking-[0.2em] text-[#0F172A] uppercase mb-3">
                  Primary Creative Roles
                </p>
                <div className="flex flex-wrap gap-2">
                  {roles.map(r => (
                    <span
                      key={r.name}
                      className={`font-body text-xs font-semibold border px-3.5 py-1.5 rounded-full ${r.color}`}
                    >
                      {r.name}
                    </span>
                  ))}
                </div>
              </div>
            </FadeIn>

            {/* Quote */}
            <FadeIn delay={0.3}>
              <div className="bg-white border-l-4 border-[#D97706] p-6 rounded-r-xl shadow-sm">
                <Quote size={20} className="text-[#D97706] mb-2" />
                <p className="font-heading text-xl font-bold text-[#0F172A] leading-snug">
                  "Cinema is not just about showing stories. It is about making people feel them."
                </p>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  )
}
