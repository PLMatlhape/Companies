import { useEffect, useState } from 'react'
import { WA_GENERAL } from '../lib'

const LINKS = [
  { href: '#menu', label: 'Menu' },
  { href: '#lounge', label: 'Platters & Drinks' },
  { href: '#atmosphere', label: 'Atmosphere' },
  { href: '#location', label: 'Location & Hours' },
]

export default function Nav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const close = () => setOpen(false)

  return (
    <header className={`nav${scrolled ? ' nav--solid' : ''}`}>
      <div className="container nav__bar">
        <a href="#top" className="logo" onClick={close} aria-label="Luxx Restobar, back to top">
          <span className="logo__text" aria-hidden="true">
            <span className="logo__mark">
              <span className="logo__lead">𝓛</span>
              <span className="logo__tail">𝓾𝔁𝔁</span>
            </span>
            <span className="logo__sub">RESTOBAR</span>
          </span>
        </a>

        <nav className="nav__links" aria-label="Primary">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
        </nav>

        <div className="nav__actions">
          <a
            href={WA_GENERAL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--ghost nav__wa"
          >
            WhatsApp Order / Inquiry
          </a>
          <a href="#book" className="btn btn--gold" onClick={close}>
            Book a Table
          </a>
          <button
            type="button"
            className="nav__toggle"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((o) => !o)}
          >
            <span aria-hidden="true" />
            <span aria-hidden="true" />
            <span aria-hidden="true" />
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        className={`nav__panel${open ? ' is-open' : ''}`}
        aria-hidden={!open}
        onClick={close}
      >
        <nav aria-label="Mobile" onClick={(e) => e.stopPropagation()}>
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} onClick={close}>
              {l.label}
            </a>
          ))}
          <a
            href={WA_GENERAL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--ghost"
            onClick={close}
          >
            WhatsApp Order / Inquiry
          </a>
        </nav>
      </div>
    </header>
  )
}
