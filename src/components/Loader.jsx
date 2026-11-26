import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Loader({ onComplete }) {
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const t1 = setTimeout(() => setVisible(false), 550)
    const t2 = setTimeout(() => onComplete(), 950)
    return () => { clearTimeout(t1); clearTimeout(t2) }
  }, [onComplete])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.35, ease: [0.25, 0.1, 0.25, 1] } }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-white pointer-events-none will-change-[opacity]"
        >
          <div className="text-center px-8">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              className="mb-4 h-1 bg-gradient-to-r from-[#E11D48] via-[#D97706] to-[#2563EB] origin-left mx-auto will-change-transform"
              style={{ width: 72 }}
            />
            <motion.h1
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="font-heading text-4xl md:text-6xl font-extrabold text-[#0F172A] tracking-tight uppercase"
            >
              Aravindh
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.35, delay: 0.1 }}
              className="font-body text-xs font-semibold tracking-[0.3em] text-[#E11D48] uppercase mt-2"
            >
              Filmmaker · Director
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
