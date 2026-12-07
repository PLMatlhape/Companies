import { BUSINESS, GALLERY } from '../data'
import { MENU_TAB_EVENT } from './Menu'
import { brandize } from './BrandWord'
import Picture from './Picture'

const SIZES = '(min-width: 900px) 25vw, (min-width: 640px) 33vw, 50vw'
const BIG_SIZES = '(min-width: 900px) 50vw, 100vw'

export default function Gallery() {
  return (
    <section id="atmosphere" className="section">
      <div className="container">
        <header className="section__head reveal">
          <p className="eyebrow">Atmosphere</p>
          <h2 className="reveal motion-edge motion-edge--left">Warm light. Loud laughter. Good food.</h2>
          <p className="section__lead">
            {brandize('A glimpse of the plates, the platters and the evening glow at Luxx.')}
          </p>
        </header>

        <ul className="mosaic">
          {GALLERY.map((t, i) => (
            <li
              key={t.id}
              className={`shot shot--${t.shape} reveal`}
              style={{ '--d': `${(i % 4) * 80}ms` } as React.CSSProperties}
            >
              <Picture
                photo={t.photo}
                focus={t.focus}
                sizes={t.shape === 'big' ? BIG_SIZES : SIZES}
              />
              <div className="shot__shade" aria-hidden="true" />
              <div className="shot__label">
                <strong>{t.label}</strong>
                {t.cta && (
                  <a
                    href={t.cta.href}
                    className="shot__cta"
                    onClick={() => {
                      if (t.cta?.menuTab) {
                        window.dispatchEvent(
                          new CustomEvent(MENU_TAB_EVENT, { detail: t.cta.menuTab }),
                        )
                      }
                    }}
                  >
                    {t.cta.label} <span aria-hidden="true">→</span>
                  </a>
                )}
              </div>
            </li>
          ))}
        </ul>

        <p className="gallery__follow reveal">
          <a
            href={BUSINESS.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="textlink"
          >
            Follow {BUSINESS.instagramHandle} on Instagram <span aria-hidden="true">→</span>
          </a>
        </p>
      </div>
    </section>
  )
}
