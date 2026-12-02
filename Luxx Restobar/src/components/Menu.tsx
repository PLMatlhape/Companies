import { useState, type KeyboardEvent } from 'react'
import { MENU, type MenuItem } from '../data'

type Portion = 'full' | 'meat'

function priceFor(item: MenuItem, portion: Portion) {
  if (item.price) return { value: item.price, tag: null }
  const value = portion === 'full' ? item.full : item.meat
  return {
    value: value ?? '',
    tag: portion === 'full' ? 'Full meal' : 'Meat only',
  }
}

export default function Menu() {
  const [active, setActive] = useState(MENU[0].id)
  const [portion, setPortion] = useState<Portion>('full')

  const category = MENU.find((c) => c.id === active) ?? MENU[0]

  const onTabKey = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
    e.preventDefault()
    const next = (index + (e.key === 'ArrowRight' ? 1 : -1) + MENU.length) % MENU.length
    setActive(MENU[next].id)
    document.getElementById(`tab-${MENU[next].id}`)?.focus()
  }

  // Group items under optional sub-headings, preserving order.
  const groups: { name?: string; items: MenuItem[] }[] = []
  for (const item of category.items) {
    const last = groups[groups.length - 1]
    if (last && last.name === item.group) last.items.push(item)
    else groups.push({ name: item.group, items: [item] })
  }

  return (
    <section id="menu" className="section">
      <div className="container">
        <header className="section__head reveal">
          <p className="eyebrow">The Menu</p>
          <h2>Cooked slow. Served proud.</h2>
          <p className="section__lead">
            Pick your plate, choose your portion and come hungry.
          </p>
        </header>

        <div className="menu reveal">
          <div className="tabs" role="tablist" aria-label="Menu categories">
            {MENU.map((c, i) => (
              <button
                key={c.id}
                id={`tab-${c.id}`}
                role="tab"
                type="button"
                aria-selected={active === c.id}
                aria-controls="menu-panel"
                tabIndex={active === c.id ? 0 : -1}
                className={`tab${active === c.id ? ' is-active' : ''}`}
                onClick={() => setActive(c.id)}
                onKeyDown={(e) => onTabKey(e, i)}
              >
                {c.title}
              </button>
            ))}
          </div>

          <div
            id="menu-panel"
            role="tabpanel"
            aria-labelledby={`tab-${category.id}`}
            className="menu__panel"
          >
            <div className="menu__top">
              <p className="menu__blurb">{category.blurb}</p>

              {category.hasPortions && (
                <div className="toggle" role="group" aria-label="Portion type">
                  <button
                    type="button"
                    aria-pressed={portion === 'full'}
                    className={portion === 'full' ? 'is-on' : ''}
                    onClick={() => setPortion('full')}
                  >
                    Full Meal
                  </button>
                  <button
                    type="button"
                    aria-pressed={portion === 'meat'}
                    className={portion === 'meat' ? 'is-on' : ''}
                    onClick={() => setPortion('meat')}
                  >
                    Meat Only
                  </button>
                </div>
              )}
            </div>

            {category.hasPortions && (
              <p className="menu__legend">
                {portion === 'full' ? (
                  <>
                    <b>Full Meal</b> is served with your choice of pap, samp or dombolo,
                    plus sides.
                  </>
                ) : (
                  <>
                    <b>Meat Only</b> is the meat portion on its own. Add starches and
                    sides separately.
                  </>
                )}
              </p>
            )}

            {groups.map((g, gi) => (
              <div key={g.name ?? gi} className="menu__group">
                {g.name && <h3 className="menu__group-title">{g.name}</h3>}
                <ul className="menu__list">
                  {g.items.map((item) => {
                    const { value, tag } = priceFor(
                      item,
                      category.hasPortions ? portion : 'full',
                    )
                    return (
                      <li key={item.name} className="dish">
                        <div className="dish__main">
                          <h4>{item.name}</h4>
                          <p>{item.note}</p>
                        </div>
                        <span className="dish__dots" aria-hidden="true" />
                        <div className="dish__price">
                          <span>{value}</span>
                          {tag && <small>{tag}</small>}
                        </div>
                      </li>
                    )
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
