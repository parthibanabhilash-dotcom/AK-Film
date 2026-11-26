import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { X, ZoomIn } from 'lucide-react'

function FadeIn({ children, delay = 0, className = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

const storyboardFrames = [
  { id: 1, label: 'EXT. Rooftop — Wide Shot', note: 'Establishing shot. Character in silhouette against sunset.', type: 'wide', film: 'The Last Promise', color: '#E11D48' },
  { id: 2, label: 'INT. Room — Close Up', note: 'Phone ringing. Extreme close-up of screen. Tension builds.', type: 'closeup', film: 'The Unknown Call', color: '#2563EB' },
  { id: 3, label: 'EXT. Forest — Medium Shot', note: 'Character walks into fog. Camera follows at distance.', type: 'medium', film: 'Beyond the Shadow', color: '#059669' },
  { id: 4, label: 'EXT. Street — Over Shoulder', note: 'Child looks toward the group. Shallow depth of field.', type: 'ots', film: 'One Last Chance', color: '#D97706' },
  { id: 5, label: 'INT. — Low Angle', note: 'Low angle looking up at director figure. Dramatic composition.', type: 'low', film: 'The Last Promise', color: '#E11D48' },
  { id: 6, label: 'EXT. — Tracking Shot', note: 'Camera tracks alongside walking figure through corridor.', type: 'track', film: 'Beyond the Shadow', color: '#059669' },
  { id: 7, label: 'INT. — Dutch Angle', note: 'Psychological tension: tilted camera angle. Thriller atmosphere.', type: 'dutch', film: 'The Unknown Call', color: '#2563EB' },
  { id: 8, label: 'EXT. — Aerial Concept', note: 'High angle. Child alone in vast open space. Isolation conveyed.', type: 'aerial', film: 'One Last Chance', color: '#D97706' },
]

function FrameSketch({ frame }) {
  return (
    <svg viewBox="0 0 320 180" className="w-full h-full" style={{ background: '#F8FAFC' }}>
      <rect x="2" y="2" width="316" height="176" fill="none" stroke="#CBD5E1" strokeWidth="1.5" />
      <rect x="20" y="15" width="280" height="150" fill="none" stroke="#94A3B8" strokeWidth="0.7" strokeDasharray="4,4" />
      <text x="10" y="172" fill={frame.color} fontSize="8" fontWeight="bold" fontFamily="monospace">{frame.type.toUpperCase()}</text>

      {frame.type === 'wide' && (
        <>
          <rect x="2" y="2" width="316" height="100" fill="#FFF7ED" />
          <circle cx="230" cy="60" r="24" fill="#FDBA74" />
          <rect x="2" y="100" width="316" height="78" fill="#1E293B" />
          <circle cx="160" cy="94" r="8" fill="#0F172A" />
          <rect x="153" y="101" width="14" height="20" fill="#0F172A" />
        </>
      )}
      {frame.type === 'closeup' && (
        <>
          <rect x="2" y="2" width="316" height="176" fill="#EFF6FF" />
          <rect x="110" y="30" width="100" height="130" rx="8" fill="#0F172A" stroke="#2563EB" strokeWidth="2" />
          <rect x="122" y="48" width="76" height="90" rx="4" fill="#1E3A8A" />
          <text x="160" y="88" textAnchor="middle" fill="#93C5FD" fontSize="10" fontFamily="monospace">UNKNOWN</text>
          <text x="160" y="108" textAnchor="middle" fill="#FFFFFF" fontSize="8" fontFamily="monospace">INCOMING</text>
        </>
      )}
      {frame.type === 'medium' && (
        <>
          <rect x="2" y="2" width="316" height="176" fill="#ECFDF5" />
          {[30, 55, 270, 290].map((x, i) => (
            <g key={i}>
              <line x1={x} y1="178" x2={x} y2={80 - i * 5} stroke="#065F46" strokeWidth="4" />
              <ellipse cx={x} cy={80 - i * 5} rx={15} ry={22} fill="#059669" fillOpacity="0.6" />
            </g>
          ))}
          <circle cx="160" cy="135" r="6" fill="#0F172A" />
          <rect x="154" y="140" width="12" height="18" fill="#0F172A" />
        </>
      )}
      {frame.type === 'ots' && (
        <>
          <rect x="2" y="2" width="316" height="176" fill="#FFFBEB" />
          <ellipse cx="50" cy="160" rx="58" ry="28" fill="#0F172A" />
          <circle cx="45" cy="70" r="20" fill="#0F172A" />
          {[160, 185, 210, 235].map((x, i) => (
            <g key={i}>
              <circle cx={x} cy={110} r="5" fill="#D97706" />
              <rect x={x - 4} y={114} width="8" height="15" fill="#D97706" rx="1" />
            </g>
          ))}
        </>
      )}
      {(frame.type === 'low' || frame.type === 'track' || frame.type === 'dutch' || frame.type === 'aerial') && (
        <>
          <rect x="2" y="2" width="316" height="176" fill="#F1F5F9" />
          <line x1="2" y1="2" x2="318" y2="178" stroke="#CBD5E1" strokeWidth="1" />
          <line x1="318" y1="2" x2="2" y2="178" stroke="#CBD5E1" strokeWidth="1" />
          <circle cx="160" cy="90" r="26" fill="none" stroke={frame.color} strokeWidth="2" />
          <circle cx="160" cy="90" r="6" fill="#0F172A" />
        </>
      )}

      <text x="10" y="14" fill="#0F172A" fontSize="7" fontWeight="bold" fontFamily="monospace">{frame.label}</text>
    </svg>
  )
}

export default function Storyboard() {
  const [lightbox, setLightbox] = useState(null)

  return (
    <section id="storyboard" className="py-24 md:py-36 bg-white relative overflow-hidden">
      <div className="max-w-[1300px] mx-auto px-6 md:px-12">
        <FadeIn>
          <div className="flex items-center gap-3 mb-4">
            <div className="h-1 w-10 bg-[#059669] rounded-full" />
            <span className="font-body text-xs font-bold tracking-[0.25em] text-[#059669] uppercase">Storyboard</span>
          </div>
          <h2 className="font-heading text-[clamp(2rem,5vw,3.8rem)] font-extrabold text-[#0F172A] mb-4">
            From Script to Screen
          </h2>
          <p className="font-body text-sm md:text-base text-[#475569] mb-4 max-w-xl leading-relaxed">
            Visual storytelling begins long before the camera rolls. Shot breakdowns, scene compositions,
            and camera angle planning — the blueprint of cinema.
          </p>
          <p className="font-body text-xs text-[#64748B] mb-12">
            ⚠️ Placeholder storyboard frames — Replace with actual shot breakdowns and storyboard artwork.
          </p>
        </FadeIn>

        {/* Film-strip horizontal scroll */}
        <div className="relative bg-[#0F172A] p-5 rounded-2xl shadow-lg">
          <div className="flex gap-2 mb-3 overflow-hidden">
            {Array.from({ length: 50 }).map((_, i) => (
              <div key={i} className="flex-shrink-0 w-7 h-4 bg-white/15 rounded-sm" />
            ))}
          </div>

          <div className="overflow-x-auto pb-2" style={{ scrollbarWidth: 'thin' }}>
            <div className="flex gap-5" style={{ width: 'max-content' }}>
              {storyboardFrames.map((frame, i) => (
                <motion.div
                  key={frame.id}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className="flex-shrink-0 group cursor-pointer bg-white rounded-xl p-3"
                  style={{ width: 290 }}
                  onClick={() => setLightbox(frame)}
                >
                  <div className="relative rounded-lg overflow-hidden border border-[#E2E8F0]" style={{ aspectRatio: '16/9' }}>
                    <FrameSketch frame={frame} />
                    <div className="absolute inset-0 bg-[#0F172A]/0 group-hover:bg-[#0F172A]/20 transition-colors flex items-center justify-center">
                      <ZoomIn size={22} className="text-[#0F172A] bg-white p-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow" />
                    </div>
                  </div>
                  <div className="mt-3">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <p className="font-body text-xs font-bold text-[#0F172A] truncate">{frame.label}</p>
                      <span
                        className="font-body text-[9px] font-bold text-white px-2 py-0.5 rounded"
                        style={{ backgroundColor: frame.color }}
                      >
                        {frame.film.split(' ').map(w => w[0]).join('')}
                      </span>
                    </div>
                    <p className="font-body text-xs text-[#475569] leading-relaxed">{frame.note}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="flex gap-2 mt-3 overflow-hidden">
            {Array.from({ length: 50 }).map((_, i) => (
              <div key={i} className="flex-shrink-0 w-7 h-4 bg-white/15 rounded-sm" />
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            key="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] bg-[#0F172A]/85 backdrop-blur-sm flex items-center justify-center p-6"
            onClick={() => setLightbox(null)}
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              onClick={e => e.stopPropagation()}
              className="max-w-2xl w-full bg-white rounded-2xl p-6 shadow-2xl"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <span
                    className="inline-block font-body text-[10px] font-bold tracking-widest text-white uppercase px-2.5 py-0.5 rounded mb-1"
                    style={{ backgroundColor: lightbox.color }}
                  >
                    {lightbox.film}
                  </span>
                  <h3 className="font-heading text-2xl font-bold text-[#0F172A]">{lightbox.label}</h3>
                </div>
                <button onClick={() => setLightbox(null)} className="text-[#475569] hover:text-[#E11D48] transition-colors p-1">
                  <X size={20} />
                </button>
              </div>
              <div className="border border-[#E2E8F0] rounded-xl overflow-hidden" style={{ aspectRatio: '16/9' }}>
                <FrameSketch frame={lightbox} />
              </div>
              <p className="mt-4 font-body text-sm text-[#475569] leading-relaxed">{lightbox.note}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
