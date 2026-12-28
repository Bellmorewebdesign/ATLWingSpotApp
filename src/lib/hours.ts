// Turns the website's short hours strings into rows for display:
//   'Daily 11am–1am'                                   -> Every day | 11 AM - 1 AM
//   'Sun–Thu 10:30am–midnight · Fri–Sat 10:30am–1am'   -> Sun - Thu | 10:30 AM - 12 AM
//                                                         Fri - Sat | 10:30 AM - 1 AM
// Anything it can't read is shown as-is on one row, so hours are never lost.

export interface HoursRow {
  days: string
  time: string
}

const DAY: Record<string, string> = {
  sun: 'Sun', mon: 'Mon', tue: 'Tue', wed: 'Wed', thu: 'Thu', fri: 'Fri', sat: 'Sat',
}

function time(t: string): string | null {
  const s = t.trim().toLowerCase()
  if (s === 'midnight') return '12\u00a0AM'
  if (s === 'noon') return '12\u00a0PM'
  const m = s.match(/^(\d{1,2})(?::(\d{2}))?(am|pm)$/)
  if (!m) return null
  // Non-breaking space keeps "10:30 AM" on one line.
  return `${m[1]}${m[2] ? `:${m[2]}` : ''}\u00a0${m[3].toUpperCase()}`
}

function days(d: string): string | null {
  const s = d.trim().toLowerCase()
  if (s === 'daily') return 'Every day'
  const parts = s.split(/[–-]/)
  if (parts.every((p) => p in DAY)) return parts.map((p) => DAY[p]).join(' - ')
  return null
}

export function hoursRows(hours: string | null): HoursRow[] {
  if (!hours) return []
  return hours.split('·').map((group) => {
    const g = group.trim()
    const m = g.match(/^(\S+)\s+(\S+)[–-](\S+)$/)
    const d = m && days(m[1])
    const open = m && time(m[2])
    const close = m && time(m[3])
    return d && open && close ? { days: d, time: `${open} - ${close}` } : { days: '', time: g }
  })
}
