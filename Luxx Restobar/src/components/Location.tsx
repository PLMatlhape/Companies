import { BUSINESS, HOURS, PHOTOS } from '../data'
import Picture from './Picture'

export default function Location() {
  return (
    <section id="location" className="section">
      <div className="container">
        <header className="section__head reveal">
          <p className="eyebrow">Location & Hours</p>
          <h2>Find us at Carlswald Decor Centre.</h2>
        </header>

        <div className="location">
          <div className="location__map reveal">
            <iframe
              title="Map showing Luxx Restobar at Carlswald Decor Centre, Midrand"
              src={BUSINESS.mapEmbed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>

          <div className="location__info reveal">
            <h3>Address</h3>
            <address>
              {BUSINESS.addressLines.map((l) => (
                <span key={l}>{l}</span>
              ))}
            </address>
            <a href={BUSINESS.mapLink} target="_blank" rel="noopener noreferrer" className="btn btn--outline">
              Get Directions
            </a>

            <h3>Trading Hours</h3>
            <dl className="hours">
              {HOURS.map((h) => (
                <div key={h.label}>
                  <dt>{h.label}</dt>
                  <dd>
                    {h.open} – {h.close}
                  </dd>
                </div>
              ))}
            </dl>

            <h3>Parking & Access</h3>
            <p>
              Look for Shop B24 inside Carlswald Decor Centre, at the corner of Harry
              Galaun Drive and Fifth Street. Need step-free access or a particular
              table? Call or WhatsApp ahead and we&rsquo;ll arrange it.
            </p>

            <figure className="location__photo">
              <Picture photo={PHOTOS.frontCars} sizes="(min-width: 900px) 40vw, 100vw" />
              <figcaption>Look for the glowing Luxx sign at Carlswald Decor Centre.</figcaption>
            </figure>

            <h3>Call Us</h3>
            <p>
              <a className="tel" href={`tel:${BUSINESS.phoneTel}`}>
                {BUSINESS.phoneDisplay}
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
