import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Menu } from 'lucide-react'

const navItems = [
  { label: 'Home', href: '/#home' },
  { label: 'About', href: '/#about' },
  { label: 'Filmography', href: '/#filmography' },
  { label: 'Skills', href: '/#skills' },
  { label: 'Storyboard', href: '/#storyboard' },
  { label: 'Behind Scenes', href: '/#behind-scenes' },
  { label: 'Journey', href: '/#journey' },
  { label: 'Contact', href: '/#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    let ticking = false
    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setScrolled(window.scrollY > 40)
          ticking = false
        })
        ticking = true
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })

    // Use IntersectionObserver instead of reading offsetTop on every scroll frame
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        }
      },
      { rootMargin: '-35% 0px -55% 0px' }
    )

    const observeSections = () => {
      navItems.forEach(n => {
        const id = n.href.split('#')[1]
        const el = id && document.getElementById(id)
        if (el) observer.observe(el)
      })
    }

    observeSections()
    // Re-check once lazy-loaded sections mount
    const t = setTimeout(observeSections, 600)

    return () => {
      window.removeEventListener('scroll', onScroll)
      observer.disconnect()
      clearTimeout(t)
    }
  }, [])

  const handleNavClick = (e, href) => {
    if (href.startsWith('/#')) {
      e.preventDefault()
      setMobileOpen(false)
      const hash = href.split('#')[1]
      const el = document.getElementById(hash)
      if (el) el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-200 will-change-transform ${
          scrolled
            ? 'bg-white/95 border-b border-[#E2E8F0] shadow-sm'
            : 'bg-white/85'
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a
            href="/#home"
            onClick={e => handleNavClick(e, '/#home')}
            className="font-heading text-lg md:text-xl font-extrabold text-[#0F172A] tracking-tight uppercase hover:text-[#E11D48] transition-colors flex items-center gap-2"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-[#E11D48] inline-block" />
            Aravindh Kumar
          </a>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-7">
            {navItems.map(item => {
              const hash = item.href.split('#')[1]
              const isActive = activeSection === hash
              return (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={e => handleNavClick(e, item.href)}
                  className={`font-body text-xs font-semibold tracking-[0.12em] uppercase transition-colors duration-150 pb-1 border-b-2 ${
                    isActive
                      ? 'text-[#E11D48] border-[#E11D48]'
                      : 'text-[#475569] border-transparent hover:text-[#0F172A] hover:border-[#0F172A]/30'
                  }`}
                >
                  {item.label}
                </a>
              )
            })}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileOpen(v => !v)}
            className="lg:hidden text-[#0F172A] hover:text-[#E11D48] transition-colors p-2"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 flex flex-col bg-white pt-24 px-8"
          >
            <nav className="flex flex-col gap-5 mt-4">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={e => handleNavClick(e, item.href)}
                  className="font-heading text-3xl font-bold text-[#0F172A] hover:text-[#E11D48] transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <div className="mt-auto mb-10 pt-6 border-t border-[#E2E8F0]">
              <p className="font-body text-xs font-semibold text-[#475569] tracking-widest uppercase">Madurai, Tamil Nadu, India</p>
              <p className="font-body text-xs font-semibold text-[#E11D48] mt-1">aravindpro2005@gmail.com</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
