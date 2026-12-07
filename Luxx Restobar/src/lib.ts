import { BUSINESS, HOURS } from './data'

export const waLink = (message: string) =>
  `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(message)}`

export const WA_GENERAL = waLink(
  "Hi Luxx Restobar! I'd like to place an order / make an enquiry.",
)

const TZ = 'Africa/Johannesburg'
const DAY_ORDER = [1, 2, 3, 4, 5, 6, 0] as const
const DAY_SHORT: Record<number, string> = {
  0: 'Sun',
  1: 'Mon',
  2: 'Tue',
  3: 'Wed',
  4: 'Thu',
  5: 'Fri',
  6: 'Sat',
}

/** Current weekday (0 = Sun) and minutes since midnight in Johannesburg. */
function nowInJoburg(date = new Date()) {
  const parts = new Intl.DateTimeFormat('en-ZA', {
    timeZone: TZ,
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).formatToParts(date)
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? ''
  const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
  const day = weekdays.indexOf(get('weekday'))
  const hour = Number(get('hour')) % 24
  return { day, minutes: hour * 60 + Number(get('minute')) }
}

const hoursFor = (day: number) => HOURS.find((h) => h.days.includes(day))!

export interface OpenStatus {
  open: boolean
  headline: string
  detail: string
}

export function getOpenStatus(date = new Date()): OpenStatus {
  const { day, minutes } = nowInJoburg(date)
  const today = hoursFor(day)
  const yesterday = hoursFor((day + 6) % 7)
  const OPEN_AT = 12 * 60

  // After-midnight tail of yesterday's late session (Thu–Sun nights).
  if (yesterday.closeMinutes > 0 && minutes < yesterday.closeMinutes) {
    return {
      open: true,
      headline: 'Open now',
      detail: `until ${yesterday.close}`,
    }
  }
  if (minutes >= OPEN_AT) {
    return { open: true, headline: 'Open now', detail: `until ${today.close}` }
  }
  return {
    open: false,
    headline: 'Opens today',
    detail: `at ${today.open}`,
  }
}

export const todayHoursText = (date = new Date()) => {
  const h = hoursFor(nowInJoburg(date).day)
  return `Today ${h.open} – ${h.close}`
}

export const tradingHoursSummary = () => {
  const ordered = DAY_ORDER.map((day) => {
    const hours = hoursFor(day)
    return { day, open: hours.open, close: hours.close }
  })

  const groups: Array<{ start: number; end: number; open: string; close: string }> = []

  for (const entry of ordered) {
    const last = groups[groups.length - 1]
    if (last && last.open === entry.open && last.close === entry.close) {
      last.end = entry.day
      continue
    }
    groups.push({ start: entry.day, end: entry.day, open: entry.open, close: entry.close })
  }

  const rangeLabel = (start: number, end: number) => {
    if (start === end) return DAY_SHORT[start]
    return `${DAY_SHORT[start]}–${DAY_SHORT[end]}`
  }

  return groups
    .map((group) => `${rangeLabel(group.start, group.end)} ${group.open} – ${group.close}`)
    .join(' · ')
}

/** 30-minute booking slots for a given YYYY-MM-DD date string. */
export function slotsForDate(dateStr: string): string[] {
  if (!dateStr) return []
  const [y, m, d] = dateStr.split('-').map(Number)
  const day = new Date(y, m - 1, d).getDay()
  const { closeMinutes } = hoursFor(day)
  const end = 24 * 60 + closeMinutes - 30 // last seating 30 min before close
  const slots: string[] = []
  for (let t = 12 * 60; t <= end; t += 30) slots.push(formatMinutes(t))
  return slots
}

export function formatMinutes(total: number) {
  const mins = total % (24 * 60)
  const h24 = Math.floor(mins / 60)
  const mm = String(mins % 60).padStart(2, '0')
  const suffix = h24 >= 12 ? 'PM' : 'AM'
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12
  return `${h12}:${mm} ${suffix}`
}

export function todayISO() {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: TZ,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date())
  return parts // en-CA yields YYYY-MM-DD
}

export function prettyDate(dateStr: string) {
  const [y, m, d] = dateStr.split('-').map(Number)
  return new Date(y, m - 1, d).toLocaleDateString('en-ZA', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  })
}
