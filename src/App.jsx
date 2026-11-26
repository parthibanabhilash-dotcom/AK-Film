import { Routes, Route } from 'react-router-dom'
import { useState, lazy, Suspense } from 'react'
import { MotionConfig } from 'framer-motion'
import Home from './pages/Home.jsx'
import Loader from './components/Loader.jsx'

const FilmDetailsPage = lazy(() => import('./pages/FilmDetailsPage.jsx'))

function App() {
  const [showLoader, setShowLoader] = useState(true)

  return (
    <MotionConfig reducedMotion="user">
      {showLoader && <Loader onComplete={() => setShowLoader(false)} />}
      <Suspense fallback={<div className="min-h-screen bg-white" />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/film/:slug" element={<FilmDetailsPage />} />
        </Routes>
      </Suspense>
    </MotionConfig>
  )
}

export default App
