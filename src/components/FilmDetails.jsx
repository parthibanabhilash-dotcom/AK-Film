import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, Clock, Globe, Film, Calendar, User, ExternalLink } from 'lucide-react'

export default function FilmDetails({ film }) {
  if (!film) return null

  return (
    <div className="min-h-screen bg-white text-[#0F172A] pt-16">
      {/* Header / Poster Hero */}
      <div className="relative h-[58vh] min-h-[420px] overflow-hidden flex items-end bg-[#0F172A]">
        <div className="absolute inset-0" style={{ background: film.posterGradient }} />
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(to top, rgba(15,23,42,0.96) 0%, rgba(15,23,42,0.5) 60%, rgba(15,23,42,0.2) 100%)' }}
        />

        {/* Back button */}
        <div className="absolute top-8 left-6 md:left-12 z-10">
          <Link
            to="/#filmography"
            className="inline-flex items-center gap-2 font-body text-xs font-bold tracking-[0.2em] uppercase bg-white text-[#0F172A] hover:bg-[#E11D48] hover:text-white transition-colors px-4 py-2.5 rounded-lg shadow-md group"
          >
            <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
            Back to Filmography
          </Link>
        </div>

        {/* Title block */}
        <div className="relative z-10 max-w-[1200px] mx-auto px-6 md:px-12 pb-12 w-full">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span
              className="inline-block font-body text-xs font-bold tracking-[0.2em] text-white uppercase px-3 py-1 rounded mb-4"
              style={{ backgroundColor: film.posterAccent }}
            >
              {film.genre}
            </span>
            <h1 className="font-heading text-[clamp(2.5rem,6vw,5rem)] font-extrabold text-white leading-none mb-3">
              {film.title}
            </h1>
            <p className="font-body text-lg italic text-white/80">"{film.tagline}"</p>
          </motion.div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-[1200px] mx-auto px-6 md:px-12 py-16">
        <div className="grid md:grid-cols-3 gap-12">
          {/* Sidebar: Film Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="md:col-span-1 space-y-8"
          >
            <div
              className="w-full rounded-xl shadow-lg relative overflow-hidden"
              style={{ aspectRatio: '2/3', background: film.posterGradient }}
            >
              <div className="absolute inset-0 flex items-center justify-center p-6 text-center">
                <div>
                  <p className="font-body text-[10px] font-semibold tracking-[0.3em] text-white/70 uppercase mb-2">A Short Film by</p>
                  <p className="font-body text-xs font-bold tracking-[0.25em] text-white uppercase mb-4">Aravindh Kumar</p>
                  <div className="h-0.5 w-12 bg-white/50 mx-auto mb-4" />
                  <p className="font-heading text-2xl font-bold text-white">{film.title}</p>
                  <p className="font-body text-xs italic text-white/80 mt-2">"{film.tagline}"</p>
                </div>
              </div>
            </div>

            {/* Film metadata */}
            <div className="bg-[#F4F4F0] border border-[#E2E8F0] rounded-xl p-5 space-y-3">
              {[
                { icon: Calendar, label: 'Year', value: film.year },
                { icon: Clock, label: 'Duration', value: film.duration },
                { icon: Film, label: 'Genre', value: film.genre },
                { icon: Globe, label: 'Language', value: film.language },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-center gap-3 py-2 border-b border-[#E2E8F0] last:border-b-0">
                  <Icon size={15} className="text-[#E11D48] flex-shrink-0" />
                  <div className="flex justify-between items-center w-full">
                    <span className="font-body text-xs font-semibold text-[#475569] uppercase">{label}</span>
                    <span className="font-body text-xs font-bold text-[#0F172A]">{value}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Roles */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <User size={14} className="text-[#2563EB]" />
                <span className="font-body text-xs font-bold tracking-[0.2em] text-[#2563EB] uppercase">My Roles</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {film.roles.map(r => (
                  <span key={r} className="font-body text-xs font-semibold text-[#0F172A] bg-[#F4F4F0] border border-[#E2E8F0] px-3 py-1.5 rounded-lg">
                    {r}
                  </span>
                ))}
              </div>
            </div>

            {/* Trailer link */}
            {film.trailerUrl ? (
              <a
                href={film.trailerUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-body text-xs font-bold tracking-[0.2em] uppercase px-5 py-3.5 bg-[#E11D48] text-white hover:bg-[#BE123C] transition-colors rounded-lg w-full justify-center"
              >
                <ExternalLink size={14} /> Watch Film
              </a>
            ) : (
              <div className="bg-[#F4F4F0] border border-[#E2E8F0] rounded-lg px-5 py-3.5 text-center">
                <p className="font-body text-xs font-medium text-[#475569]">Film trailer / watch link not yet provided</p>
              </div>
            )}
          </motion.div>

          {/* Main: Synopsis + Notes + Crew */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="md:col-span-2 space-y-12"
          >
            <div className="bg-[#FFFBEB] border border-[#FDE68A] rounded-xl p-4">
              <p className="font-body text-xs text-[#92400E] font-medium">
                ⚠️ All content below is editable placeholder demonstration data. Replace with verified film details before publishing.
              </p>
            </div>

            {/* Synopsis */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="h-1 w-8 bg-[#E11D48] rounded-full" />
                <span className="font-body text-xs font-bold tracking-[0.25em] text-[#E11D48] uppercase">Synopsis</span>
              </div>
              <p className="font-body text-base text-[#475569] leading-relaxed">{film.synopsis}</p>
            </div>

            {/* Director's Note */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="h-1 w-8 bg-[#2563EB] rounded-full" />
                <span className="font-body text-xs font-bold tracking-[0.25em] text-[#2563EB] uppercase">Director's Note</span>
              </div>
              <div className="bg-[#F4F4F0] border-l-4 border-[#2563EB] p-6 rounded-r-xl">
                <p className="font-heading text-xl font-bold text-[#0F172A] leading-relaxed">{film.directorNote}</p>
              </div>
            </div>

            {/* Cast & Crew */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="h-1 w-8 bg-[#059669] rounded-full" />
                <span className="font-body text-xs font-bold tracking-[0.25em] text-[#059669] uppercase">Cast & Crew</span>
              </div>
              <p className="font-body text-base text-[#475569] leading-relaxed">{film.castCrew}</p>
            </div>

            {/* BTS Placeholder */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="h-1 w-8 bg-[#D97706] rounded-full" />
                <span className="font-body text-xs font-bold tracking-[0.25em] text-[#D97706] uppercase">Behind the Scenes</span>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div
                    key={i}
                    className="rounded-xl border border-[#E2E8F0] flex items-center justify-center p-6 bg-[#F4F4F0]"
                    style={{ aspectRatio: '4/3' }}
                  >
                    <p className="font-body text-xs font-semibold text-[#475569] uppercase text-center">
                      BTS Photo {i + 1}<br /><span className="text-[10px] font-normal">Placeholder</span>
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Back link */}
      <div className="max-w-[1200px] mx-auto px-6 md:px-12 pb-16">
        <div className="border-t border-[#E2E8F0] pt-8">
          <Link
            to="/"
            onClick={() => setTimeout(() => document.getElementById('filmography')?.scrollIntoView({ behavior: 'smooth' }), 100)}
            className="inline-flex items-center gap-2 font-body text-xs font-bold tracking-[0.2em] uppercase bg-[#0F172A] text-white hover:bg-[#E11D48] transition-colors px-6 py-3.5 rounded-lg group"
          >
            <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
            Back to Filmography
          </Link>
        </div>
      </div>
    </div>
  )
}
