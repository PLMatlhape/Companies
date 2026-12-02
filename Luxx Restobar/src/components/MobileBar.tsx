import { BUSINESS } from '../data'
import { WA_GENERAL } from '../lib'

/** Fixed bottom action bar, shown on phones only. */
export default function MobileBar() {
  return (
    <div className="mobilebar" role="navigation" aria-label="Quick actions">
      <a href={`tel:${BUSINESS.phoneTel}`}>Call</a>
      <a href={WA_GENERAL} target="_blank" rel="noopener noreferrer">
        WhatsApp
      </a>
      <a href="#book" className="mobilebar__primary">
        Book a Table
      </a>
    </div>
  )
}
