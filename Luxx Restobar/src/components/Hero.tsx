import { useEffect, useState } from 'react'
import { SERVICES } from '../data'
import { getOpenStatus, todayHoursText } from '../lib'

export default function Hero() {
  const [status, setStatus] = useState(getOpenStatus)

  // Keep the badge honest if the page stays open across opening/closing time.
  useEffect(() => {
    const id = window.setInterval(() => setStatus(getOpenStatus()), 60_000)
    return () => window.clearInterval(id)
  }, [])

  return (
    <section id="top" className="hero">
      <div className="hero__bg" aria-hidden="true">
        <i className="glow glow--a" />
        <i className="glow glow--b" />
        <i className="glow glow--c" />
      </div>

      <div className="container hero__inner">
        <div className="hero__copy">
          <p className={`status reveal${status.open ? ' status--open' : ''}`} role="status">
            <span className="status__dot" aria-hidden="true" />
            <strong>{status.headline}</strong> {status.detail}
            <span className="status__sep" aria-hidden="true">·</span>
            <span>{todayHoursText()}</span>
            <span className="status__sep" aria-hidden="true">·</span>
            <span>Carlswald, Midrand</span>
          </p>

          <h1 className="hero__title reveal">
            Authentic South African Flavour Meets{' '}
            <em>Late-Night Midrand Vibes.</em>
          </h1>

          <p className="hero__lead reveal">
            Hearty traditional cuisine, big sharing platters and a weekend lounge that
            keeps going until 2 AM, all at Carlswald Decor Centre.
          </p>

          <div className="hero__cta-shell reveal">
            <div className="hero__cta">
              <a href="#menu" className="btn btn--gold btn--lg">
                Explore the Menu
              </a>
              <a href="#book" className="btn btn--outline btn--lg">
                Reserve a Table
              </a>
            </div>
          </div>

          <ul className="chips reveal" aria-label="Services">
            {SERVICES.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
