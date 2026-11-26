import { ArrowUp, MapPin, Mail, Phone } from 'lucide-react'

const SocialIcons = {
  Instagram: () => (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/>
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
    </svg>
  ),
  Youtube: () => (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 8s-.27-1.9-1.09-2.73A3.76 3.76 0 0 0 18.18 4C15.65 3.84 12 3.84 12 3.84s-3.65 0-6.18.16a3.76 3.76 0 0 0-2.73 1.27C2.27 6.1 2 8 2 8S1.73 10.14 1.73 12.27v2c0 2.13.27 4.27.27 4.27s.27 1.9 1.09 2.73a3.76 3.76 0 0 0 2.73 1.27c2.53.16 6.18.16 6.18.16s3.65 0 6.18-.16a3.76 3.76 0 0 0 2.73-1.27C21.73 20.17 22 18.27 22 18.27S22.27 16.14 22.27 14v-2C22.27 10.14 22 8 22 8z"/>
      <polygon points="9.5 15.5 15.5 12 9.5 8.5 9.5 15.5" fill="currentColor" stroke="none"/>
    </svg>
  ),
  LinkedIn: () => (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
      <rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>
    </svg>
  ),
  Facebook: () => (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
    </svg>
  ),
}

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <footer className="bg-[#0F172A] text-white relative overflow-hidden">
      <div className="h-1.5 bg-gradient-to-r from-[#E11D48] via-[#F59E0B] to-[#2563EB]" />

      <div className="max-w-[1200px] mx-auto px-6 md:px-12 py-16">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <h2 className="font-heading text-3xl font-extrabold text-white tracking-tight uppercase mb-2">
              Aravindh Kumar
            </h2>
            <p className="font-body text-xs font-bold tracking-[0.25em] text-[#F59E0B] uppercase mb-4">
              Filmmaker | Director | Storyteller
            </p>
            <p className="font-body text-sm italic text-white/75 mb-5">
              "Stories remain. Frames remember."
            </p>
            <div className="flex items-center gap-2 text-white/80">
              <MapPin size={14} className="text-[#E11D48]" />
              <span className="font-body text-xs font-medium">Madurai, Tamil Nadu, India</span>
            </div>
          </div>

          {/* Contact */}
          <div>
            <p className="font-body text-xs font-bold tracking-[0.25em] text-[#F59E0B] uppercase mb-5">Direct Contact</p>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <Mail size={14} className="text-[#E11D48] flex-shrink-0" />
                <a href="mailto:aravindpro2005@gmail.com" className="font-body text-sm text-white/80 hover:text-white transition-colors">
                  aravindpro2005@gmail.com
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={14} className="text-[#2563EB] flex-shrink-0" />
                <a href="tel:+916383976429" className="font-body text-sm text-white/80 hover:text-white transition-colors">
                  +91 6383976429
                </a>
              </div>
            </div>
          </div>

          {/* Social */}
          <div>
            <p className="font-body text-xs font-bold tracking-[0.25em] text-[#F59E0B] uppercase mb-5">Follow</p>
            <div className="flex gap-3">
              {[
                { icon: 'Instagram', label: 'Instagram', href: '#' },
                { icon: 'Youtube', label: 'YouTube', href: '#' },
                { icon: 'LinkedIn', label: 'LinkedIn', href: '#' },
                { icon: 'Facebook', label: 'Facebook', href: '#' },
              ].map(({ icon, label, href }) => {
                const Icon = SocialIcons[icon]
                return (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={label}
                    className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center text-white hover:bg-[#E11D48] transition-colors"
                  >
                    {Icon && <Icon />}
                  </a>
                )
              })}
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-white/15">
          <p className="font-body text-xs text-white/60">
            © 2026 Aravindh Kumar. All Rights Reserved. | Tamil Cinema · Madurai
          </p>
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 font-body text-xs font-bold tracking-[0.2em] uppercase bg-white text-[#0F172A] hover:bg-[#F59E0B] px-4 py-2 rounded-lg transition-colors group"
          >
            Back to Top
            <ArrowUp size={14} className="group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>
      </div>
    </footer>
  )
}
