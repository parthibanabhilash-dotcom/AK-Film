import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { skillDepartments } from '../data/skills.js'
import { Clapperboard, PenLine, ListChecks, Camera, Users, Film } from 'lucide-react'

const iconMap = {
  Clapperboard, PenLine, ListChecks, Camera, Users, Film
}

const deptColors = [
  { border: 'border-t-[#E11D48]', badge: 'bg-[#E11D48]/10 text-[#E11D48]', dot: 'bg-[#E11D48]' },
  { border: 'border-t-[#2563EB]', badge: 'bg-[#2563EB]/10 text-[#2563EB]', dot: 'bg-[#2563EB]' },
  { border: 'border-t-[#D97706]', badge: 'bg-[#D97706]/10 text-[#D97706]', dot: 'bg-[#D97706]' },
  { border: 'border-t-[#059669]', badge: 'bg-[#059669]/10 text-[#059669]', dot: 'bg-[#059669]' },
  { border: 'border-t-[#7C3AED]', badge: 'bg-[#7C3AED]/10 text-[#7C3AED]', dot: 'bg-[#7C3AED]' },
  { border: 'border-t-[#0F172A]', badge: 'bg-[#0F172A]/10 text-[#0F172A]', dot: 'bg-[#0F172A]' },
]

function FadeIn({ children, delay = 0, className = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

function SkillDept({ dept, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  const Icon = iconMap[dept.icon] || Film
  const palette = deptColors[index % deptColors.length]

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className={`bg-white border border-[#E2E8F0] border-t-4 ${palette.border} rounded-xl p-7 shadow-sm hover:shadow-lg transition-all duration-300`}
    >
      <div className="flex items-start gap-4 mb-5">
        <div className={`w-11 h-11 rounded-lg flex items-center justify-center ${palette.badge}`}>
          <Icon size={18} />
        </div>
        <div>
          <span className="font-body text-[10px] font-bold tracking-[0.25em] text-[#475569] uppercase">
            Dept {String(index + 1).padStart(2, '0')}
          </span>
          <h3 className="font-heading text-xl font-bold text-[#0F172A] mt-0.5">{dept.label}</h3>
        </div>
      </div>
      <div className="h-px bg-[#E2E8F0] mb-5" />
      <ul className="space-y-2.5">
        {dept.skills.map(skill => (
          <li key={skill} className="flex items-center gap-3">
            <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${palette.dot}`} />
            <span className="font-body text-sm text-[#475569] hover:text-[#0F172A] font-medium transition-colors cursor-default">
              {skill}
            </span>
          </li>
        ))}
      </ul>
    </motion.div>
  )
}

export default function Skills() {
  return (
    <section id="skills" className="py-24 md:py-36 bg-[#F4F4F0] relative">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12">
        <FadeIn>
          <div className="flex items-center gap-3 mb-4">
            <div className="h-1 w-10 bg-[#D97706] rounded-full" />
            <span className="font-body text-xs font-bold tracking-[0.25em] text-[#D97706] uppercase">Expertise</span>
          </div>
          <h2 className="font-heading text-[clamp(2rem,5vw,3.8rem)] font-extrabold text-[#0F172A] mb-4">
            Filmmaking Skills
          </h2>
          <p className="font-body text-sm md:text-base text-[#475569] mb-14 max-w-xl leading-relaxed">
            Across six creative and technical departments — from story development to post-production.
          </p>
        </FadeIn>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillDepartments.map((dept, i) => (
            <SkillDept key={dept.id} dept={dept} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
