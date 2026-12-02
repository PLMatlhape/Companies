import { BUSINESS, GALLERY } from '../data'

export default function Gallery() {
  return (
    <section id="atmosphere" className="section">
      <div className="container">
        <header className="section__head reveal">
          <p className="eyebrow">Atmosphere</p>
          <h2>Warm light. Loud laughter. Good food.</h2>
          <p className="section__lead">
            A glimpse of the plates, the platters and the evening glow at Luxx.
          </p>
        </header>

        <ul className="gallery">
          {GALLERY.map((t, i) => (
            <li
              key={t.id}
              className={`tile tile--${t.span} tile--${t.id} reveal`}
              style={{ transitionDelay: `${i * 70}ms` }}
            >
              {t.image && (
                <img
                  src={t.image}
                  alt={t.label}
                  loading={i < 2 ? 'eager' : 'lazy'}
                />
              )}
              <div className="tile__label">
                <strong>{t.label}</strong>
                <span>{t.caption}</span>
              </div>
            </li>
          ))}
        </ul>

        <p className="gallery__follow reveal">
          <a href={BUSINESS.instagramUrl} target="_blank" rel="noopener noreferrer" className="btn btn--outline">
            Follow {BUSINESS.instagramHandle} on Instagram
          </a>
        </p>
      </div>
    </section>
  )
}
