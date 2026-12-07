import { useEffect, useState } from 'react'
import { PHOTOS, SERVICES } from '../data'
import { getOpenStatus, tradingHoursSummary } from '../lib'
import Picture from './Picture'

const SLIDES = [
  { photo: PHOTOS.storefront, focus: '50% 40%' },
  { photo: PHOTOS.lounge, focus: '60% 50%' },
  { photo: PHOTOS.outdoor, focus: '50% 45%' },
  { photo: PHOTOS.indoor, focus: '50% 55%' },
]

const SLIDE_MS = 6500

export default function Hero() {
  const [status, setStatus] = useState(getOpenStatus)
  const [slide, setSlide] = useState(0)

  // Keep the badge honest if the page stays open across opening/closing time.
  useEffect(() => {
    const id = window.setInterval(() => setStatus(getOpenStatus()), 60_000)
    return () => window.clearInterval(id)
  }, [])

  // Slow crossfade between venue photos (off for reduced motion / hidden tab).
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = window.setInterval(() => {
      if (!document.hidden) setSlide((s) => (s + 1) % SLIDES.length)
    }, SLIDE_MS)
    return () => window.clearInterval(id)
  }, [])

  return (
    <section id="top" className="hero">
      <div className="hero__media" aria-hidden="true">
        {SLIDES.map((s, i) => (
          <div key={s.photo.sm} className={`hero__slide${i === slide ? ' is-active' : ''}`}>
            <Picture
              photo={s.photo}
              focus={s.focus}
              priority={i === 0}
              sizes="100vw"
            />
          </div>
        ))}
        <div className="hero__shade" />
      </div>

      <div className="container hero__inner">
        <p className={`status stagger${status.open ? ' status--open' : ''}`} style={{ '--i': 0 } as React.CSSProperties} role="status">
          <span className="status__dot" aria-hidden="true" />
          <strong>{status.headline}</strong> {status.detail}
          <span className="status__sep" aria-hidden="true">·</span>
          <span>{tradingHoursSummary()}</span>
          <span className="status__sep" aria-hidden="true">·</span>
          <span>Carlswald, Midrand</span>
        </p>

        <h1 className="hero__title stagger" style={{ '--i': 1 } as React.CSSProperties}>
          Authentic South African Flavour Meets{' '}
          <em>Late-Night Midrand Vibes.</em>
        </h1>

        <p className="hero__lead stagger" style={{ '--i': 2 } as React.CSSProperties}>
          Hearty traditional cuisine, big sharing platters and a weekend lounge that
          keeps going until 2 AM, all at Carlswald Decor Centre.
        </p>

        <div className="hero__cta stagger" style={{ '--i': 3 } as React.CSSProperties}>
          <a href="#menu" className="btn btn--gold btn--lg">
            Explore the Menu
          </a>
          <a href="#book" className="btn btn--outline btn--lg">
            Reserve a Table
          </a>
        </div>

        <ul className="chips stagger" style={{ '--i': 4 } as React.CSSProperties} aria-label="Services">
          {SERVICES.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      </div>

      <a href="#menu" className="hero__scroll" aria-label="Scroll to the menu">
        <span aria-hidden="true" />
      </a>
    </section>
  )
}
