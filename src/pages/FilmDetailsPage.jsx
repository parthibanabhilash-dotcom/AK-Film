import { useParams, useNavigate } from 'react-router-dom'
import { useEffect } from 'react'
import { films } from '../data/films.js'
import FilmDetails from '../components/FilmDetails.jsx'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'

export default function FilmDetailsPage() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const film = films.find(f => f.slug === slug)

  useEffect(() => {
    if (!film) {
      navigate('/')
    }
    window.scrollTo(0, 0)
  }, [film, navigate])

  if (!film) return null

  return (
    <>
      <Navbar />
      <FilmDetails film={film} />
      <Footer />
    </>
  )
}
