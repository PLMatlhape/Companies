import { useMemo, useState, type FormEvent } from 'react'
import { BUSINESS, PHOTOS } from '../data'
import Picture from './Picture'
import { prettyDate, slotsForDate, todayISO, waLink } from '../lib'

interface FormState {
  name: string
  phone: string
  date: string
  time: string
  guests: string
  note: string
}

const EMPTY: FormState = { name: '', phone: '', date: '', time: '', guests: '2', note: '' }

export default function Reservation() {
  const [form, setForm] = useState<FormState>(EMPTY)
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({})
  const [sent, setSent] = useState(false)

  const min = useMemo(() => todayISO(), [])
  const slots = useMemo(() => slotsForDate(form.date), [form.date])

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setSent(false)
    setForm((f) => {
      const next = { ...f, [key]: value }
      // A date change can invalidate the chosen time (different closing hours).
      if (key === 'date' && !slotsForDate(value as string).includes(f.time)) next.time = ''
      return next
    })
    setErrors((e) => ({ ...e, [key]: undefined }))
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    const next: typeof errors = {}
    if (!form.name.trim()) next.name = 'Please tell us your name.'
    if (form.phone.replace(/\D/g, '').length < 9) next.phone = 'Enter a valid phone / WhatsApp number.'
    if (!form.date) next.date = 'Pick a date.'
    if (!form.time) next.time = 'Pick a time.'
    setErrors(next)
    if (Object.keys(next).length) {
      const first = (['name', 'phone', 'date', 'time'] as const).find((k) => next[k])
      if (first) document.getElementById(`f-${first}`)?.focus()
      return
    }

    const lines = [
      'Hi Luxx Restobar! I’d like to make a booking / platter inquiry.',
      '',
      `Name: ${form.name.trim()}`,
      `Phone: ${form.phone.trim()}`,
      `Date: ${prettyDate(form.date)}`,
      `Time: ${form.time}`,
      `Guests: ${form.guests}`,
    ]
    if (form.note.trim()) lines.push(`Occasion / note: ${form.note.trim()}`)

    window.open(waLink(lines.join('\n')), '_blank', 'noopener,noreferrer')
    setSent(true)
  }

  const err = (k: keyof FormState) => errors[k]

  return (
    <section id="book" className="section section--alt section--photo">
      <div className="section__bg" aria-hidden="true">
        <Picture photo={PHOTOS.indoor} focus="50% 50%" sizes="100vw" />
      </div>
      <div className="container book">
        <header className="section__head book__intro reveal">
          <p className="eyebrow">Reservations & Platters</p>
          <h2 className="reveal motion-edge motion-edge--right">Book your table in under a minute.</h2>
          <p className="section__lead">
            Fill in the details and we&rsquo;ll open WhatsApp with your request ready to
            send. Prefer to talk? Call{' '}
            <a href={`tel:${BUSINESS.phoneTel}`}>{BUSINESS.phoneDisplay}</a>.
          </p>
          <p className="book__note">
            Your request isn&rsquo;t confirmed until we reply on WhatsApp.
          </p>
        </header>

        <form className="form reveal" onSubmit={onSubmit} noValidate>
          <div className="field">
            <label htmlFor="f-name">Name</label>
            <input
              id="f-name"
              type="text"
              autoComplete="name"
              value={form.name}
              onChange={(e) => set('name', e.target.value)}
              aria-invalid={!!err('name')}
              aria-describedby={err('name') ? 'e-name' : undefined}
              required
            />
            {err('name') && <p id="e-name" className="field__error">{err('name')}</p>}
          </div>

          <div className="field">
            <label htmlFor="f-phone">Phone / WhatsApp</label>
            <input
              id="f-phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder="e.g. 082 123 4567"
              value={form.phone}
              onChange={(e) => set('phone', e.target.value)}
              aria-invalid={!!err('phone')}
              aria-describedby={err('phone') ? 'e-phone' : undefined}
              required
            />
            {err('phone') && <p id="e-phone" className="field__error">{err('phone')}</p>}
          </div>

          <div className="field">
            <label htmlFor="f-date">Date</label>
            <input
              id="f-date"
              type="date"
              min={min}
              value={form.date}
              onChange={(e) => set('date', e.target.value)}
              aria-invalid={!!err('date')}
              aria-describedby={err('date') ? 'e-date' : undefined}
              required
            />
            {err('date') && <p id="e-date" className="field__error">{err('date')}</p>}
          </div>

          <div className="field">
            <label htmlFor="f-time">Time</label>
            <select
              id="f-time"
              value={form.time}
              onChange={(e) => set('time', e.target.value)}
              disabled={!form.date}
              aria-invalid={!!err('time')}
              aria-describedby={err('time') ? 'e-time' : undefined}
              required
            >
              <option value="">{form.date ? 'Select a time' : 'Pick a date first'}</option>
              {slots.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
            {err('time') && <p id="e-time" className="field__error">{err('time')}</p>}
          </div>

          <div className="field">
            <label htmlFor="f-guests">Guests</label>
            <select
              id="f-guests"
              value={form.guests}
              onChange={(e) => set('guests', e.target.value)}
            >
              {Array.from({ length: 12 }, (_, i) => i + 1).map((n) => (
                <option key={n} value={String(n)}>
                  {n}
                </option>
              ))}
              <option value="13+">13+ (large group)</option>
            </select>
          </div>

          <div className="field field--full">
            <label htmlFor="f-note">Occasion / platter note</label>
            <textarea
              id="f-note"
              rows={3}
              placeholder="Birthday, corporate lunch, Mega Chesanyama Platter for 8…"
              value={form.note}
              onChange={(e) => set('note', e.target.value)}
            />
          </div>

          <div className="form__actions field--full">
            <button type="submit" className="btn btn--gold btn--lg">
              Send via WhatsApp
            </button>
            <a href={`tel:${BUSINESS.phoneTel}`} className="btn btn--outline btn--lg">
              Call Instead
            </a>
          </div>

          <p className="form__status" role="status" aria-live="polite">
            {sent && 'WhatsApp should have opened with your details. Just tap send to finish.'}
          </p>
        </form>
      </div>
    </section>
  )
}
