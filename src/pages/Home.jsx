import { lazy, Suspense } from 'react'
import Navbar from '../components/Navbar.jsx'
import Hero from '../components/Hero.jsx'
import About from '../components/About.jsx'
import Filmography from '../components/Filmography.jsx'

const Skills = lazy(() => import('../components/Skills.jsx'))
const Storyboard = lazy(() => import('../components/Storyboard.jsx'))
const BehindScenes = lazy(() => import('../components/BehindScenes.jsx'))
const Journey = lazy(() => import('../components/Journey.jsx'))
const Philosophy = lazy(() => import('../components/Philosophy.jsx'))
const Contact = lazy(() => import('../components/Contact.jsx'))
const Footer = lazy(() => import('../components/Footer.jsx'))

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <About />
      <Filmography />
      <Suspense fallback={null}>
        <Skills />
        <Storyboard />
        <BehindScenes />
        <Journey />
        <Philosophy />
        <Contact />
        <Footer />
      </Suspense>
    </main>
  )
}
