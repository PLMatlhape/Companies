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
  // Replay reveal animations when elements leave and re-enter the viewport.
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
          if (e.isIntersecting && e.intersectionRatio >= 0.12) {
            e.target.classList.add('in')
          } else {
            e.target.classList.remove('in')
          }
        }
      },
      { threshold: [0, 0.12, 0.35], rootMargin: '0px 0px -40px 0px' },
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
