import { PHOTOS } from '../data'
import { waLink } from '../lib'
import { brandize } from './BrandWord'
import Picture from './Picture'

const CARDS = [
  {
    title: 'Birthday Tables',
    text: 'Reserve a table for your crew, bring the energy and leave the hosting to us.',
  },
  {
    title: 'Corporate Friday Lunches',
    text: 'A relaxed spot for team lunches with proper food and room to talk.',
  },
  {
    title: 'Group Shisanyama Platters',
    text: 'Chesanyama platters that feed 4 to 10, ideal for celebrations and big appetites.',
  },
  {
    title: 'Late-Night Sessions',
    text: 'Thursday to Sunday we stay open until 2:00 AM with drinks, music and good company.',
  },
]

export default function Lounge() {
  return (
    <section id="lounge" className="section lounge">
      <div className="lounge__bg" aria-hidden="true">
        <Picture photo={PHOTOS.lounge} focus="60% 50%" sizes="100vw" />
        <div className="lounge__shade" />
      </div>

      <div className="container">
        <header className="section__head reveal">
          <p className="eyebrow">Groups & Weekend Lounge</p>
          <h2 className="reveal motion-edge motion-edge--right">Bring everyone. We&rsquo;ll make room.</h2>
          <p className="section__lead">
            {brandize('From birthdays to business lunches, Luxx is built for the table that keeps getting longer.')}
          </p>
        </header>

        <div className="cards">
          {CARDS.map((c, i) => (
            <article
              key={c.title}
              className="card reveal"
              style={{ '--d': `${i * 90}ms` } as React.CSSProperties}
            >
              <span className="card__num" aria-hidden="true">
                0{i + 1}
              </span>
              <h3>{c.title}</h3>
              <p>{c.text}</p>
            </article>
          ))}
        </div>

        <div className="banner reveal">
          <div>
            <p className="eyebrow">Open late</p>
            <h3>Thursday – Sunday until 2:00 AM</h3>
          </div>
          <a
            href={waLink("Hi Luxx Restobar! I'd like to enquire about a group booking / platter.")}
            target="_blank"
            rel="noopener noreferrer"
            className="textlink"
          >
            Enquire about a group booking <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  )
}
