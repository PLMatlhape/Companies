import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { MENU, PHOTOS, type MenuItem } from '../data'
import { brandize } from './BrandWord'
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
  const AUTO_SCROLL_MS = 5600
  const MANUAL_PAUSE_MS = 5 * 60 * 1000

  const [active, setActive] = useState(MENU[0].id)
  const [dishIndex, setDishIndex] = useState(0)
  const [showInfo, setShowInfo] = useState(false)
  const [isAutoPaused, setIsAutoPaused] = useState(false)
  const pauseTimer = useRef<number | null>(null)
  const category = MENU.find((c) => c.id === active) ?? MENU[0]
  const dishCount = category.items.length
  const activeDish = category.items[dishIndex] ?? category.items[0]

  const pauseAutoForManualSelection = () => {
    setIsAutoPaused(true)
    if (pauseTimer.current !== null) window.clearTimeout(pauseTimer.current)
    pauseTimer.current = window.setTimeout(() => {
      setIsAutoPaused(false)
      pauseTimer.current = null
    }, MANUAL_PAUSE_MS)
  }

  const selectCategory = (id: string, isManual = true) => {
    setActive(id)
    if (isManual) pauseAutoForManualSelection()
  }

  const selectDish = (index: number, isManual = true) => {
    setDishIndex(index)
    if (isManual) pauseAutoForManualSelection()
  }

  // Other sections (e.g. gallery tiles) can jump straight to a menu tab.
  useEffect(() => {
    const onTab = (e: Event) => {
      const id = (e as CustomEvent<string>).detail
      if (MENU.some((c) => c.id === id)) selectCategory(id, false)
    }
    window.addEventListener(MENU_TAB_EVENT, onTab)
    return () => window.removeEventListener(MENU_TAB_EVENT, onTab)
  }, [])

  const onTabKey = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
    e.preventDefault()
    const next = (index + (e.key === 'ArrowRight' ? 1 : -1) + MENU.length) % MENU.length
    selectCategory(MENU[next].id)
    document.getElementById(`tab-${MENU[next].id}`)?.focus()
  }

  useEffect(() => {
    setDishIndex(0)
  }, [category.id])

  useEffect(() => {
    setShowInfo(false)
    const timer = window.setTimeout(() => setShowInfo(true), 820)
    return () => window.clearTimeout(timer)
  }, [category.id, dishIndex])

  useEffect(() => {
    if (dishCount < 2 || isAutoPaused) return
    const rotator = window.setInterval(() => {
      setDishIndex((prev) => (prev + 1) % dishCount)
    }, AUTO_SCROLL_MS)
    return () => window.clearInterval(rotator)
  }, [category.id, dishCount, isAutoPaused])

  useEffect(() => {
    return () => {
      if (pauseTimer.current !== null) window.clearTimeout(pauseTimer.current)
    }
  }, [])

  const railPhotos = [
    PHOTOS.wings,
    PHOTOS.stew,
    PHOTOS.cocktail,
    PHOTOS.lounge,
    PHOTOS.indoor,
    PHOTOS.bar,
  ]

  const prevDish = () => selectDish((dishIndex - 1 + dishCount) % dishCount)
  const nextDish = () => selectDish((dishIndex + 1) % dishCount)

  return (
    <section id="menu" className="section section--menu">
      <div className="container">
        <header className="section__head reveal">
          <p className="eyebrow">The Menu</p>
          <h2 className="reveal motion-edge motion-edge--left">Cooked slow. Served proud.</h2>
          <p className="section__lead">
            Pick a category, scan the prices and come hungry. Prices in rand.
          </p>
        </header>

        <div className="menu-stage reveal">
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
                onClick={() => selectCategory(c.id)}
                onKeyDown={(e) => onTabKey(e, i)}
              >
                {c.title}
              </button>
            ))}
          </div>

          <div id="menu-panel" role="tabpanel" aria-labelledby={`tab-${category.id}`} className="menu-stage__panel">
            <div className="menu-stage__visual" key={`${category.id}-${dishIndex}`} aria-hidden="true">
              <span className="menu-stage__curve" />
              <figure className="menu-stage__dish">
                <Picture photo={category.photo} focus={category.focus} sizes="(min-width: 900px) 30vw, 58vw" />
              </figure>
            </div>

            <article className={`menu-stage__info${showInfo ? ' is-visible' : ''}`} aria-live="polite">
              <p className="menu-stage__meta">
                {category.title} • Dish {Math.min(dishIndex + 1, dishCount)} of {dishCount}
              </p>
              <h3>
                {brandize(activeDish.name)}
                {activeDish.badge && <span className="dish__badge">{activeDish.badge}</span>}
              </h3>
              <p>{brandize(activeDish.note ?? category.blurb)}</p>
              <Price item={activeDish} />
              {category.includes && <p className="menu-stage__includes">{category.includes}</p>}
              {activeDish.group && category.groupNotes?.[activeDish.group] && (
                <p className="menu-stage__group-note">{category.groupNotes[activeDish.group]}</p>
              )}
            </article>
          </div>

          <div className="menu-stage__rail-wrap" aria-label="Choose a dish">
            <button type="button" className="menu-stage__nav" onClick={prevDish} aria-label="Previous dish">
              ‹
            </button>

            <div className="menu-stage__rail">
              {category.items.map((item, i) => (
                <button
                  key={`${item.name}-${i}`}
                  type="button"
                  className={`menu-stage__thumb${dishIndex === i ? ' is-active' : ''}`}
                  onClick={() => selectDish(i)}
                >
                  <span className="menu-stage__thumb-image" aria-hidden="true">
                    <Picture
                      photo={railPhotos[i % railPhotos.length]}
                      sizes="(min-width: 900px) 72px, 56px"
                    />
                  </span>
                  <span className="menu-stage__thumb-name">{brandize(item.name)}</span>
                </button>
              ))}
            </div>

            <button type="button" className="menu-stage__nav" onClick={nextDish} aria-label="Next dish">
              ›
            </button>
          </div>

          <div className="menu-stage__foot">
            <p>
              Prices may change. Call <a href="tel:+27660161939">066 016 1939</a> to order or
              confirm.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
