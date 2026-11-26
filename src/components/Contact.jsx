import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { Phone, Mail, MapPin, MessageCircle, Copy, Check } from 'lucide-react'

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

const projectTypes = [
  'Film Collaboration',
  'Assistant Director Opportunity',
  'Short Film Production',
  'Direction',
  'Screenwriting',
  'Cinematography',
  'Editing',
  'Other',
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', projectType: '', subject: '', message: '' })
  const [errors, setErrors] = useState({})
  const [copied, setCopied] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Name is required.'
    if (!form.email.trim()) e.email = 'Email is required.'
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Enter a valid email address.'
    if (!form.projectType) e.projectType = 'Please select a project type.'
    if (!form.subject.trim()) e.subject = 'Subject is required.'
    if (!form.message.trim()) e.message = 'Message is required.'
    return e
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const v = validate()
    setErrors(v)
    if (Object.keys(v).length > 0) return

    setSubmitting(true)
    setTimeout(() => {
      setSubmitting(false)
      setSubmitted(true)
    }, 800)
  }

  const copyEmail = () => {
    navigator.clipboard.writeText('aravindpro2005@gmail.com')
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const inputClass = "w-full bg-white border border-[#CBD5E1] text-[#0F172A] font-body text-sm px-4 py-3.5 rounded-lg focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/20 transition-all placeholder:text-[#94A3B8]"
  const labelClass = "font-body text-xs font-bold tracking-wider text-[#0F172A] uppercase mb-2 block"
  const errorClass = "font-body text-xs font-medium text-[#E11D48] mt-1.5"

  return (
    <section id="contact" className="py-24 md:py-36 bg-[#F4F4F0] relative overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12">
        {/* Header */}
        <FadeIn>
          <div className="flex items-center gap-3 mb-4">
            <div className="h-1 w-10 bg-[#2563EB] rounded-full" />
            <span className="font-body text-xs font-bold tracking-[0.25em] text-[#2563EB] uppercase">Contact</span>
          </div>
          <h2 className="font-heading text-[clamp(2rem,5vw,4rem)] font-extrabold text-[#0F172A] leading-none mb-5">
            Let's Create Something{' '}
            <span className="text-[#E11D48]">Meaningful.</span>
          </h2>
          <p className="font-body text-sm md:text-base text-[#475569] max-w-xl leading-relaxed mb-14">
            Have a story to tell or a creative project in mind? I am open to filmmaking opportunities,
            creative collaborations, production assistance, and connecting with passionate people from the film industry.
          </p>
        </FadeIn>

        <div className="grid md:grid-cols-5 gap-12 md:gap-16">
          {/* Contact Info */}
          <FadeIn delay={0.1} className="md:col-span-2">
            <div className="bg-white border border-[#E2E8F0] rounded-2xl p-7 shadow-sm space-y-7">
              {/* Phone */}
              <div className="border-b border-[#E2E8F0] pb-6">
                <p className="font-body text-xs font-bold tracking-[0.2em] text-[#E11D48] uppercase mb-3">Phone & WhatsApp</p>
                <div className="space-y-3">
                  {['6383976429', '6383822037'].map(num => (
                    <div key={num} className="flex items-center justify-between gap-2 flex-wrap">
                      <a href={`tel:+91${num}`} className="flex items-center gap-2.5 font-body text-sm font-bold text-[#0F172A] hover:text-[#2563EB] transition-colors">
                        <Phone size={15} className="text-[#2563EB]" />
                        +91 {num}
                      </a>
                      <a
                        href={`https://wa.me/91${num}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-body text-[11px] font-bold uppercase text-white bg-[#059669] hover:bg-[#047857] px-3 py-1 rounded-full transition-colors flex items-center gap-1"
                      >
                        <MessageCircle size={12} /> WhatsApp
                      </a>
                    </div>
                  ))}
                </div>
              </div>

              {/* Email */}
              <div className="border-b border-[#E2E8F0] pb-6">
                <p className="font-body text-xs font-bold tracking-[0.2em] text-[#2563EB] uppercase mb-3">Email</p>
                <div className="flex items-center justify-between gap-2">
                  <a href="mailto:aravindpro2005@gmail.com" className="flex items-center gap-2.5 font-body text-sm font-bold text-[#0F172A] hover:text-[#E11D48] transition-colors break-all">
                    <Mail size={15} className="text-[#E11D48] flex-shrink-0" />
                    aravindpro2005@gmail.com
                  </a>
                  <button
                    onClick={copyEmail}
                    className="bg-[#F4F4F0] hover:bg-[#E2E8F0] text-[#0F172A] transition-colors p-2 rounded-lg"
                    title="Copy email"
                  >
                    {copied ? <Check size={14} className="text-[#059669]" /> : <Copy size={14} />}
                  </button>
                </div>
              </div>

              {/* Location */}
              <div className="border-b border-[#E2E8F0] pb-6">
                <p className="font-body text-xs font-bold tracking-[0.2em] text-[#D97706] uppercase mb-2">Location</p>
                <div className="flex items-center gap-2.5">
                  <MapPin size={15} className="text-[#D97706] flex-shrink-0" />
                  <span className="font-body text-sm font-semibold text-[#0F172A]">Madurai, Tamil Nadu, India</span>
                </div>
              </div>

              {/* Social */}
              <div>
                <p className="font-body text-xs font-bold tracking-[0.2em] text-[#0F172A] uppercase mb-3">Social</p>
                <div className="flex flex-wrap gap-2">
                  {[
                    { label: 'Instagram', href: '#' },
                    { label: 'YouTube', href: '#' },
                    { label: 'LinkedIn', href: '#' },
                    { label: 'Facebook', href: '#' },
                  ].map(s => (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-body text-xs font-semibold text-[#0F172A] bg-[#F4F4F0] border border-[#E2E8F0] px-3 py-1.5 rounded-lg hover:bg-[#0F172A] hover:text-white transition-colors"
                    >
                      {s.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </FadeIn>

          {/* Contact Form */}
          <FadeIn delay={0.15} className="md:col-span-3">
            {submitted ? (
              <div className="bg-white border border-[#E2E8F0] rounded-2xl p-10 text-center shadow-sm">
                <div className="w-14 h-14 rounded-full bg-[#059669]/10 text-[#059669] flex items-center justify-center mx-auto mb-5">
                  <Check size={24} />
                </div>
                <h3 className="font-heading text-2xl font-bold text-[#0F172A] mb-3">Ready to Send</h3>
                <p className="font-body text-sm text-[#475569] leading-relaxed mb-6">
                  This form does not currently have a backend integration. Click below to open your email client with your message pre-filled, or reach out directly via phone/WhatsApp.
                </p>
                <a
                  href={`mailto:aravindpro2005@gmail.com?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(form.message)}`}
                  className="inline-block font-body text-xs font-bold tracking-[0.2em] uppercase px-7 py-3.5 bg-[#E11D48] text-white rounded-lg hover:bg-[#BE123C] transition-colors"
                >
                  Open Email Client
                </a>
                <button
                  onClick={() => { setSubmitted(false); setForm({ name: '', email: '', phone: '', projectType: '', subject: '', message: '' }) }}
                  className="block mx-auto mt-4 font-body text-xs font-semibold text-[#475569] hover:text-[#0F172A] transition-colors uppercase"
                >
                  Reset Form
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="bg-white border border-[#E2E8F0] rounded-2xl p-7 md:p-8 shadow-sm space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="name" className={labelClass}>Full Name *</label>
                    <input
                      id="name"
                      type="text"
                      value={form.name}
                      onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                      placeholder="Your full name"
                      className={`${inputClass} ${errors.name ? 'border-[#E11D48]' : ''}`}
                    />
                    {errors.name && <p className={errorClass}>{errors.name}</p>}
                  </div>
                  <div>
                    <label htmlFor="email" className={labelClass}>Email Address *</label>
                    <input
                      id="email"
                      type="email"
                      value={form.email}
                      onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                      placeholder="your@email.com"
                      className={`${inputClass} ${errors.email ? 'border-[#E11D48]' : ''}`}
                    />
                    {errors.email && <p className={errorClass}>{errors.email}</p>}
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="phone" className={labelClass}>Phone Number</label>
                    <input
                      id="phone"
                      type="tel"
                      value={form.phone}
                      onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
                      placeholder="+91 XXXXX XXXXX"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="projectType" className={labelClass}>Project Type *</label>
                    <select
                      id="projectType"
                      value={form.projectType}
                      onChange={e => setForm(f => ({ ...f, projectType: e.target.value }))}
                      className={`${inputClass} ${errors.projectType ? 'border-[#E11D48]' : ''} cursor-pointer`}
                    >
                      <option value="">Select project type</option>
                      {projectTypes.map(t => <option key={t} value={t}>{t}</option>)}
                    </select>
                    {errors.projectType && <p className={errorClass}>{errors.projectType}</p>}
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className={labelClass}>Subject *</label>
                  <input
                    id="subject"
                    type="text"
                    value={form.subject}
                    onChange={e => setForm(f => ({ ...f, subject: e.target.value }))}
                    placeholder="Subject of your message"
                    className={`${inputClass} ${errors.subject ? 'border-[#E11D48]' : ''}`}
                  />
                  {errors.subject && <p className={errorClass}>{errors.subject}</p>}
                </div>

                <div>
                  <label htmlFor="message" className={labelClass}>Message *</label>
                  <textarea
                    id="message"
                    rows={5}
                    value={form.message}
                    onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                    placeholder="Tell me about your project, collaboration idea, or message..."
                    className={`${inputClass} resize-none ${errors.message ? 'border-[#E11D48]' : ''}`}
                  />
                  {errors.message && <p className={errorClass}>{errors.message}</p>}
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="font-body text-xs font-bold tracking-[0.2em] uppercase px-8 py-4 bg-[#E11D48] text-white rounded-lg hover:bg-[#BE123C] transition-colors disabled:opacity-50 flex items-center gap-3 shadow-md shadow-[#E11D48]/20"
                  >
                    {submitting ? 'Preparing...' : 'Send Message'}
                  </button>
                </div>
              </form>
            )}
          </FadeIn>
        </div>
      </div>
    </section>
  )
}
