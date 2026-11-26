import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { X, Camera } from 'lucide-react'
import { galleryCategories, galleryItems } from '../data/gallery.js'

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

const categoryColors = {
  'On-set Direction': 'from-[#E11D48] to-[#FB7185]',
  'Cinematography': 'from-[#2563EB] to-[#60A5FA]',
  'Camera Setup': 'from-[#0F172A] to-[#334155]',
  'Location Scouting': 'from-[#D97706] to-[#FBBF24]',
  'Production Team': 'from-[#059669] to-[#34D399]',
  'Shooting Moments': 'from-[#7C3AED] to-[#A78BFA]',
  'Editing Workspace': 'from-[#0284C7] to-[#38BDF8]',
  'Making of Short Films': 'from-[#DB2777] to-[#F472B6]',
}

function GalleryPlaceholder({ item }) {
  const grad = categoryColors[item.category] || 'from-[#0F172A] to-[#334155]'
  return (
    <div className={`w-full h-full flex flex-col items-center justify-center p-5 bg-gradient-to-br ${grad}`} style={{ minHeight: 180 }}>
      <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center mb-3">
        <Camera size={18} className="text-white" />
      </div>
      <p className="font-body text-xs font-bold tracking-wider text-white text-center uppercase leading-snug">
        {item.label}
      </p>
      <p className="font-body text-[10px] text-white/75 mt-2 text-center">Placeholder · Replace with BTS photo</p>
    </div>
  )
}

export default function BehindScenes() {
  const [activeFilter, setActiveFilter] = useState('All')
  const [lightbox, setLightbox] = useState(null)

  const filtered = activeFilter === 'All'
    ? galleryItems
    : galleryItems.filter(g => g.category === activeFilter)

  return (
    <section id="behind-scenes" className="py-24 md:py-36 bg-[#F4F4F0] relative">
      <div className="max-w-[1300px] mx-auto px-6 md:px-12">
        <FadeIn>
          <div className="flex items-center gap-3 mb-4">
            <div className="h-1 w-10 bg-[#7C3AED] rounded-full" />
            <span className="font-body text-xs font-bold tracking-[0.25em] text-[#7C3AED] uppercase">Gallery</span>
          </div>
          <h2 className="font-heading text-[clamp(2rem,5vw,3.8rem)] font-extrabold text-[#0F172A] mb-4">
            Beyond the Camera
          </h2>
          <p className="font-body text-sm md:text-base text-[#475569] mb-4 max-w-xl leading-relaxed">
            Filmmaking lives in the moments between takes — in the planning, the conversations, and the light catches.
          </p>
          <p className="font-body text-xs text-[#64748B] mb-10">
            ⚠️ Placeholder gallery — Replace with actual behind-the-scenes photographs from productions.
          </p>
        </FadeIn>

        {/* Filter */}
        <FadeIn delay={0.1}>
          <div className="flex flex-wrap gap-2 mb-12 pb-6 border-b border-[#E2E8F0]">
            {galleryCategories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`font-body text-xs font-semibold tracking-wider uppercase px-4 py-2 rounded-full border transition-all ${
                  activeFilter === cat
                    ? 'bg-[#0F172A] text-white border-[#0F172A] shadow-sm'
                    : 'bg-white border-[#E2E8F0] text-[#475569] hover:border-[#E11D48] hover:text-[#E11D48]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </FadeIn>

        {/* Masonry Grid */}
        <motion.div
          layout
          className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-5 space-y-5"
        >
          <AnimatePresence>
            {filtered.map((item, i) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.35, delay: i * 0.03 }}
                className="break-inside-avoid cursor-pointer group rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow"
                style={{ marginBottom: '1.25rem' }}
                onClick={() => setLightbox(item)}
              >
                <div
                  className="relative overflow-hidden transition-transform duration-500 group-hover:scale-105"
                  style={{ aspectRatio: item.aspect === 'portrait' ? '3/4' : '4/3' }}
                >
                  <GalleryPlaceholder item={item} />
                  <div className="absolute bottom-3 left-3 right-3">
                    <span className="inline-block bg-white/90 text-[#0F172A] font-body text-[10px] font-bold uppercase px-2.5 py-1 rounded-md shadow">
                      {item.category}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] bg-[#0F172A]/85 backdrop-blur-sm flex items-center justify-center p-6"
            onClick={() => setLightbox(null)}
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              onClick={e => e.stopPropagation()}
              className="max-w-lg w-full bg-white rounded-2xl p-5 shadow-2xl"
            >
              <div className="flex justify-between items-center mb-3">
                <p className="font-body text-xs font-bold tracking-widest text-[#E11D48] uppercase">{lightbox.category}</p>
                <button onClick={() => setLightbox(null)} className="text-[#475569] hover:text-[#E11D48] p-1">
                  <X size={20} />
                </button>
              </div>
              <div className="rounded-xl overflow-hidden" style={{ aspectRatio: lightbox.aspect === 'portrait' ? '3/4' : '4/3' }}>
                <GalleryPlaceholder item={lightbox} />
              </div>
              <p className="mt-3 font-body text-sm font-medium text-[#0F172A]">{lightbox.label}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
