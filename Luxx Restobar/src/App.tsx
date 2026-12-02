import { useEffect } from 'react'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Menu from './components/Menu'
import Lounge from './components/Lounge'
import Gallery from './components/Gallery'
import Reservation from './components/Reservation'
import Location from './components/Location'
import Footer from './components/Footer'
import MobileBar from './components/MobileBar'

function App() {
  // Fade-in on scroll. Falls back to showing everything for reduced motion.
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>('.reveal')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce || !('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('in'))
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add('in')
            io.unobserve(e.target)
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <>
      <a href="#menu" className="skip">
        Skip to menu
      </a>
      <Nav />
      <main>
        <Hero />
        <Menu />
        <Lounge />
        <Gallery />
        <Reservation />
        <Location />
      </main>
      <Footer />
      <MobileBar />
    </>
  )
}

export default App
