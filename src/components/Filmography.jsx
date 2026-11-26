import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Link } from 'react-router-dom'
import { films } from '../data/films.js'

function FilmPoster({ film, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 36 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
    >
      <Link to={`/film/${film.slug}`} className="group block">
        {/* Poster */}
        <div
          className="relative w-full overflow-hidden rounded-xl shadow-lg group-hover:shadow-2xl transition-shadow duration-500"
          style={{ aspectRatio: '2/3' }}
        >
          <div
            className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-105"
            style={{ background: film.posterGradient }}
          />

          {/* Film perforations - left */}
          <div className="absolute left-0 top-0 bottom-0 w-5 flex flex-col justify-around py-3 z-10">
            {Array.from({ length: 10 }).map((_, i) => (
              <div key={i} className="h-3 w-3 bg-white/15 border border-white/20 mx-auto rounded-sm" />
            ))}
          </div>

          {/* Poster visual concept SVG art */}
          <div className="absolute inset-0 flex items-center justify-center">
            <PosterArt film={film} />
          </div>

          {/* Top overlay: filmmaker credit */}
          <div className="absolute top-0 left-5 right-0 px-4 pt-4 z-20">
            <p className="font-body text-[8px] font-semibold tracking-[0.25em] text-white/70 uppercase">A Short Film by</p>
            <p className="font-body text-[9px] font-bold tracking-[0.25em] text-white uppercase">Aravindh Kumar</p>
          </div>

          {/* Bottom overlay: title + info */}
          <div
            className="absolute bottom-0 left-5 right-0 px-4 pb-5 z-20"
            style={{ background: 'linear-gradient(to top, rgba(15,23,42,0.95) 0%, rgba(15,23,42,0.6) 65%, transparent 100%)' }}
          >
            <span
              className="inline-block font-body text-[9px] font-bold tracking-[0.15em] uppercase px-2 py-0.5 rounded mb-2 text-white"
              style={{ backgroundColor: film.posterAccent }}
            >
              {film.genre}
            </span>
            <h3 className="font-heading text-xl md:text-2xl font-bold text-white leading-tight mb-1">{film.title}</h3>
            <p className="font-body text-xs italic text-white/80 mb-3">"{film.tagline}"</p>
            <div className="flex items-center gap-2 text-white/70">
              <span className="font-body text-[10px] font-semibold">{film.year}</span>
              <span>·</span>
              <span className="font-body text-[10px] font-semibold">{film.duration}</span>
              <span>·</span>
              <span className="font-body text-[10px] font-semibold">{film.language}</span>
            </div>
          </div>

          {/* View button on hover */}
          <div className="absolute inset-0 bg-[#0F172A]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center z-30">
            <span className="font-body text-xs font-bold tracking-[0.2em] uppercase bg-white text-[#0F172A] px-5 py-3 rounded-lg shadow-xl">
              View Project
            </span>
          </div>
        </div>

        {/* Below poster: roles */}
        <div className="mt-4 px-1">
          <div className="flex flex-wrap gap-1.5">
            {film.roles.map(role => (
              <span
                key={role}
                className="font-body text-[10px] font-semibold text-[#0F172A] bg-[#F4F4F0] border border-[#E2E8F0] px-2.5 py-1 rounded-md"
              >
                {role}
              </span>
            ))}
          </div>
        </div>
      </Link>
    </motion.div>
  )
}

function PosterArt({ film }) {
  if (film.slug === 'the-last-promise') {
    return (
      <svg viewBox="0 0 200 300" className="w-full h-full absolute inset-0">
        <defs>
          <linearGradient id="sunset" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#431407" />
            <stop offset="45%" stopColor="#C2410C" />
            <stop offset="75%" stopColor="#F59E0B" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#1C0A00" />
          </linearGradient>
        </defs>
        <rect width="200" height="300" fill="url(#sunset)" />
        <circle cx="120" cy="130" r="42" fill="#FDE047" fillOpacity="0.45" />
        <rect x="0" y="210" width="200" height="90" fill="#1C0A00" />
        <rect x="20" y="195" width="160" height="20" fill="#291200" />
        <ellipse cx="100" cy="195" rx="10" ry="10" fill="#0F0500" />
        <rect x="90" y="204" width="20" height="30" fill="#0F0500" rx="2" />
        <line x1="90" y1="220" x2="72" y2="240" stroke="#0F0500" strokeWidth="6" strokeLinecap="round" />
        <line x1="110" y1="220" x2="128" y2="240" stroke="#0F0500" strokeWidth="6" strokeLinecap="round" />
      </svg>
    )
  }
  if (film.slug === 'the-unknown-call') {
    return (
      <svg viewBox="0 0 200 300" className="w-full h-full absolute inset-0">
        <rect width="200" height="300" fill="#090D16" />
        <circle cx="100" cy="145" r="75" fill="#2563EB" fillOpacity="0.18" />
        <rect x="70" y="100" width="60" height="105" rx="8" fill="#0F172A" stroke="#3B82F6" strokeWidth="2" />
        <rect x="77" y="108" width="46" height="82" rx="4" fill="#1E3A8A" />
        <text x="100" y="140" textAnchor="middle" fill="#93C5FD" fontSize="7" fontFamily="monospace">UNKNOWN</text>
        <text x="100" y="155" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontFamily="monospace">+91 ????? ?????</text>
        <circle cx="100" cy="195" r="8" fill="#E11D48" />
        <ellipse cx="100" cy="58" rx="18" ry="18" fill="#1E293B" />
      </svg>
    )
  }
  if (film.slug === 'beyond-the-shadow') {
    return (
      <svg viewBox="0 0 200 300" className="w-full h-full absolute inset-0">
        <defs>
          <linearGradient id="fog" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#082F49" />
            <stop offset="55%" stopColor="#0369A1" />
            <stop offset="100%" stopColor="#0C4A6E" />
          </linearGradient>
        </defs>
        <rect width="200" height="300" fill="url(#fog)" />
        {[20, 45, 155, 180].map((x, i) => (
          <g key={i}>
            <line x1={x} y1="300" x2={x} y2={95 + i * 15} stroke="#041E30" strokeWidth="4" />
            <ellipse cx={x} cy={105 + i * 15} rx={16} ry={28} fill="#041E30" fillOpacity="0.85" />
          </g>
        ))}
        <rect x="0" y="200" width="200" height="60" fill="#BAE6FD" fillOpacity="0.2" />
        <ellipse cx="100" cy="210" rx="6" ry="6" fill="#041E30" />
        <rect x="94" y="215" width="12" height="22" fill="#041E30" rx="2" />
      </svg>
    )
  }
  if (film.slug === 'one-last-chance') {
    return (
      <svg viewBox="0 0 200 300" className="w-full h-full absolute inset-0">
        <defs>
          <linearGradient id="sepia" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#78350F" />
            <stop offset="60%" stopColor="#B45309" />
            <stop offset="100%" stopColor="#451A03" />
          </linearGradient>
        </defs>
        <rect width="200" height="300" fill="url(#sepia)" />
        <rect x="0" y="230" width="200" height="70" fill="#290E02" />
        <circle cx="60" cy="225" r="9" fill="#1C0900" />
        <rect x="52" y="233" width="16" height="18" fill="#1C0900" rx="2" />
        {[130, 145, 158, 170].map((x, i) => (
          <g key={i}>
            <circle cx={x} cy={215 - i * 2} r="4" fill="#FEF3C7" fillOpacity="0.5" />
            <rect x={x - 3} y={218 - i * 2} width="6" height="12" fill="#FEF3C7" fillOpacity="0.5" rx="1" />
          </g>
        ))}
      </svg>
    )
  }
  return null
}

export default function Filmography() {
  return (
    <section id="filmography" className="py-24 md:py-36 bg-white relative">
      <div className="max-w-[1300px] mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="mb-14">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-1 w-10 bg-[#E11D48] rounded-full" />
            <span className="font-body text-xs font-bold tracking-[0.25em] text-[#E11D48] uppercase">Filmography</span>
          </div>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <h2 className="font-heading text-[clamp(2.5rem,6vw,4.5rem)] font-extrabold text-[#0F172A] leading-none">
              Four Short Films
            </h2>
            <p className="font-body text-xs text-[#475569] bg-[#F4F4F0] border border-[#E2E8F0] px-4 py-2.5 rounded-lg max-w-sm">
              ⚠️ Demonstration content — All project details are editable placeholder data.
            </p>
          </div>
          <div className="mt-8 h-px bg-[#E2E8F0]" />
        </div>

        {/* Film Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {films.map((film, i) => (
            <FilmPoster key={film.id} film={film} index={i} />
          ))}
        </div>

        {/* Footer note */}
        <div className="mt-14 pt-6 border-t border-[#E2E8F0] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <p className="font-body text-xs font-bold tracking-[0.2em] text-[#0F172A] uppercase">
            Tamil Cinema · 4 Short Films Completed
          </p>
          <p className="font-body text-xs text-[#475569]">
            Click any poster to view synopsis, director's note & project details
          </p>
        </div>
      </div>
    </section>
  )
}
