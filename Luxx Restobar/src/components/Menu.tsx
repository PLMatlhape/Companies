import { useEffect, useState, type KeyboardEvent } from 'react'
import { MENU, type MenuItem } from '../data'
import Picture from './Picture'

export const MENU_TAB_EVENT = 'luxx:menu-tab'

function Price({ item }: { item: MenuItem }) {
  if (item.options) {
    return (
      <div className="dish__price dish__price--multi">
        {item.options.map((o) => (
          <span key={o.label}>
            <small>{o.label}</small> {o.price}
          </span>
        ))}
      </div>
    )
  }
  return <div className="dish__price">{item.price}</div>
}

export default function Menu() {
  const [active, setActive] = useState(MENU[0].id)
  const category = MENU.find((c) => c.id === active) ?? MENU[0]

  // Other sections (e.g. gallery tiles) can jump straight to a menu tab.
  useEffect(() => {
    const onTab = (e: Event) => {
      const id = (e as CustomEvent<string>).detail
      if (MENU.some((c) => c.id === id)) setActive(id)
    }
    window.addEventListener(MENU_TAB_EVENT, onTab)
    return () => window.removeEventListener(MENU_TAB_EVENT, onTab)
  }, [])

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
            Pick a category, scan the prices and come hungry. Prices in rand.
          </p>
        </header>

        <div className="carte reveal">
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
            className="carte__panel"
          >
            <aside className="carte__photo" aria-hidden="true">
              {MENU.map((c) => (
                <div key={c.id} className={`carte__shot${c.id === active ? ' is-active' : ''}`}>
                  <Picture photo={c.photo} focus={c.focus} sizes="(min-width: 900px) 34vw, 100vw" />
                </div>
              ))}
              <div className="carte__photo-shade" />
              <p className="carte__photo-title">{category.title}</p>
            </aside>

            {/* key restarts the fade-in whenever the category changes */}
            <div className="carte__body" key={category.id}>
              <p className="carte__blurb">{category.blurb}</p>

              {category.includes && (
                <p className="carte__includes">{category.includes}</p>
              )}

              {groups.map((g, gi) => (
                <div key={g.name ?? gi} className="carte__group">
                  {g.name && (
                    <>
                      <h3 className="carte__group-title">{g.name}</h3>
                      {category.groupNotes?.[g.name] && (
                        <p className="carte__group-note">{category.groupNotes[g.name]}</p>
                      )}
                    </>
                  )}
                  <ul>
                    {g.items.map((item, i) => (
                      <li
                        key={item.name}
                        className="dish"
                        style={{ '--i': i } as React.CSSProperties}
                      >
                        <div className="dish__main">
                          <h4>
                            {item.name}
                            {item.badge && <span className="dish__badge">{item.badge}</span>}
                          </h4>
                          {item.note && <p>{item.note}</p>}
                        </div>
                        <Price item={item} />
                      </li>
                    ))}
                  </ul>
                </div>
              ))}

              <p className="carte__foot">
                Prices may change. Call <a href="tel:+27660161939">066 016 1939</a> to order or
                confirm.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
