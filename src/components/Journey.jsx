import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { journeyMilestones } from '../data/journey.js'

const milestoneColors = ['#E11D48', '#2563EB', '#D97706', '#059669', '#7C3AED', '#0F172A']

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

function TimelineItem({ milestone, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const isEven = index % 2 === 0
  const color = milestoneColors[index % milestoneColors.length]

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: isEven ? -25 : 25 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
      className={`relative flex gap-6 md:gap-12 items-start ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'} flex-row`}
    >
      {/* Content */}
      <div className={`flex-1 pb-12 ${isEven ? 'md:text-right' : 'md:text-left'} text-left`}>
        <div className="bg-[#F4F4F0] border border-[#E2E8F0] rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow">
          <span className="font-heading text-4xl md:text-5xl font-extrabold leading-none select-none" style={{ color }}>
            {milestone.number}
          </span>
          <h3 className="font-heading text-xl md:text-2xl font-bold text-[#0F172A] mt-2 mb-2">{milestone.title}</h3>
          <p className="font-body text-sm text-[#475569] leading-relaxed">
            {milestone.description}
          </p>
        </div>
      </div>

      {/* Center line + dot */}
      <div className="flex flex-col items-center flex-shrink-0">
        <div
          className="w-4 h-4 rounded-full border-4 border-white shadow-md flex-shrink-0 mt-6"
          style={{ backgroundColor: color }}
        />
        {index < journeyMilestones.length - 1 && (
          <motion.div
            initial={{ scaleY: 0 }}
            animate={inView ? { scaleY: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
            className="w-0.5 bg-[#CBD5E1] flex-1 origin-top mt-2"
            style={{ minHeight: 90 }}
          />
        )}
      </div>

      {/* Spacer for alternating layout */}
      <div className="flex-1 hidden md:block" />
    </motion.div>
  )
}

export default function Journey() {
  return (
    <section id="journey" className="py-24 md:py-36 bg-white relative overflow-hidden">
      <div className="max-w-[960px] mx-auto px-6 md:px-12">
        <FadeIn>
          <div className="flex items-center gap-3 mb-4">
            <div className="h-1 w-10 bg-[#E11D48] rounded-full" />
            <span className="font-body text-xs font-bold tracking-[0.25em] text-[#E11D48] uppercase">Journey</span>
          </div>
          <h2 className="font-heading text-[clamp(2rem,5vw,3.8rem)] font-extrabold text-[#0F172A] mb-14">
            My Journey Through Cinema
          </h2>
        </FadeIn>

        <div className="relative">
          {journeyMilestones.map((m, i) => (
            <TimelineItem key={m.number} milestone={m} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
