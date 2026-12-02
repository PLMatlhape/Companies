import { waLink } from '../lib'

const CARDS = [
  {
    title: 'Birthday Tables',
    text: 'Reserve a table for your crew, bring the energy and leave the hosting to us.',
    icon: '🥂',
  },
  {
    title: 'Corporate Friday Lunches',
    text: 'A relaxed spot for team lunches with proper food and room to talk.',
    icon: '🍽️',
  },
  {
    title: 'Group Shisanyama Platters',
    text: 'Mega platters built to share, ideal for celebrations and big appetites.',
    icon: '🔥',
  },
  {
    title: 'Late-Night Sessions',
    text: 'Thursday to Sunday we stay open until 2:00 AM with drinks, music and good company.',
    icon: '🌙',
  },
]

export default function Lounge() {
  return (
    <section id="lounge" className="section section--alt">
      <div className="container">
        <header className="section__head reveal">
          <p className="eyebrow">Groups & Weekend Lounge</p>
          <h2>Bring everyone. We&rsquo;ll make room.</h2>
          <p className="section__lead">
            From birthdays to business lunches, Luxx is built for the table that
            keeps getting longer.
          </p>
        </header>

        <div className="cards">
          {CARDS.map((c, i) => (
            <article
              key={c.title}
              className="card reveal"
              style={{ transitionDelay: `${i * 65}ms` }}
            >
              <span className="card__icon" aria-hidden="true">
                {c.icon}
              </span>
              <h3>{c.title}</h3>
              <p>{c.text}</p>
            </article>
          ))}
        </div>

        <div className="banner reveal">
          <img
            className="banner__image"
            src="/Images/indoor-windows-view.png"
            alt="Luxx Restobar indoor windows view"
            loading="lazy"
          />
          <div>
            <p className="eyebrow">Open late</p>
            <h3>Thursday – Sunday until 2:00 AM</h3>
          </div>
          <a
            href={waLink("Hi Luxx Restobar! I'd like to enquire about a group booking / platter.")}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--gold"
          >
            Enquire About a Group Booking
          </a>
        </div>
      </div>
    </section>
  )
}
