import { BUSINESS } from '../data'
import { WA_GENERAL } from '../lib'
import { brandize } from './BrandWord'

const YEAR = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div>
          <p className="logo logo--footer">
            <span className="logo__text" aria-hidden="true">
              <span className="logo__mark">
                <span className="logo__lead">𝓛</span>
                <span className="logo__tail">𝓾𝔁𝔁</span>
              </span>
              <span className="logo__sub">RESTOBAR</span>
            </span>
          </p>
          <p className="footer__tag">
            Authentic South African flavour, late-night Midrand vibes.
          </p>
        </div>

        <div>
          <h3>Order Delivery</h3>
          <ul>
            <li>
              <a href={BUSINESS.uberEatsUrl} target="_blank" rel="noopener noreferrer">
                Uber Eats
              </a>
            </li>
            <li>
              <a href={BUSINESS.mrDUrl} target="_blank" rel="noopener noreferrer">
                Mr D Food
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3>Get in Touch</h3>
          <ul>
            <li>
              <a href={`tel:${BUSINESS.phoneTel}`}>{BUSINESS.phoneDisplay}</a>
            </li>
            <li>
              <a href={WA_GENERAL} target="_blank" rel="noopener noreferrer">
                WhatsApp us
              </a>
            </li>
            <li>
              <a href={BUSINESS.instagramUrl} target="_blank" rel="noopener noreferrer">
                {BUSINESS.instagramHandle}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="container footer__legal">
        <p>
          © {YEAR} {brandize('Luxx Restobar')} · Shop B24, Carlswald Decor Centre,
          Midrand
        </p>
      </div>
    </footer>
  )
}
