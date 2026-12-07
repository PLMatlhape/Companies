import { BUSINESS, HOURS, PHOTOS } from '../data'
import { brandize } from './BrandWord'
import Picture from './Picture'

export default function Location() {
  return (
    <section id="location" className="section section--alt section--after-photo">
      <div className="container">
        <header className="section__head reveal">
          <p className="eyebrow">Location & Hours</p>
          <h2 className="reveal motion-edge motion-edge--left">Find us at Shop B24, Carlswald Decor Center, Midrand.</h2>
        </header>

        <div className="location">
          <div className="location__media">
            <div className="location__map">
              <iframe
                title="Map showing Luxx Restobar at Shop B24, Carlswald Decor Center, Midrand"
                src={BUSINESS.mapEmbed}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>

            <figure className="location__photo">
              <Picture photo={PHOTOS.frontCars} sizes="(min-width: 900px) 22vw, 100vw" />
              <figcaption>{brandize('Look for the glowing Luxx sign at Shop B24, Carlswald Decor Center.')}</figcaption>
            </figure>
          </div>

          <div className="location__info">
            <h3>Address</h3>
            <address>
              {BUSINESS.addressLines.map((l) => (
                <span key={l}>{l}</span>
              ))}
            </address>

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
              Need step-free access or a particular table? Call or WhatsApp ahead and
              we&rsquo;ll arrange it.
            </p>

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
