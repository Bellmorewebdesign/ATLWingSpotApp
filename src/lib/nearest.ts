import { LOCATIONS, STATES, type Location } from '../data/locations'

/** A town or ZIP the guest can search from. */
export interface Place {
  /** "Massapequa, NY" or "11758 (Massapequa, NY)" */
  label: string
  /** How a shop in the place itself is described: "In Massapequa". */
  short: string
  town: string
  state: string
  zips: string[]
  lat: number
  lon: number
  /** Miles to the closest shop; puts the Babylon in New York before the one in Ohio. */
  reach: number
}

export interface NearbyShop {
  location: Location
  miles: number
}

interface Town extends Place {
  key: string
}

interface Zip {
  lat: number
  lon: number
  town: string
  state: string
}

const ALIASES: Record<string, string> = { st: 'saint', ft: 'fort', mt: 'mount' }
const LEADING: Record<string, string> = { n: 'north', s: 'south', e: 'east', w: 'west' }

const words = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f'’.]/g, '')
    .split(/[^a-z0-9]+/)
    .filter(Boolean)
    .map((w, i, all) => ALIASES[w] ?? (i === 0 && all.length > 1 ? LEADING[w] : undefined) ?? w)

const NICKNAMES = new Set(['Manhattan', 'NYC', 'Queens'])

const rad = (d: number) => (d * Math.PI) / 180

/** Straight-line miles. */
function miles(a: { lat: number; lon: number }, b: { lat: number; lon: number }) {
  const h =
    Math.sin(rad(b.lat - a.lat) / 2) ** 2 +
    Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(rad(b.lon - a.lon) / 2) ** 2
  return 2 * 3958.8 * Math.asin(Math.min(1, Math.sqrt(h)))
}

let table: { towns: Town[]; zips: Map<string, Zip>; stateCodes: Set<string> } | null = null

/** Reads the ZIP table the first time it is needed. */
function load() {
  if (table) return table
  const raw = (require('../data/places.json') as { towns: string }).towns
  const zips = new Map<string, Zip>()
  const towns: Town[] = []
  const stateCodes = new Set<string>()
  for (const line of raw.split('\n')) {
    const [town, state, packed] = line.split('|')
    const own: string[] = []
    let lat = 0
    let lon = 0
    for (let i = 0; i < packed.length; i += 14) {
      const zip = packed.slice(i, i + 5)
      const z = { lat: +packed.slice(i + 5, i + 9) / 100, lon: -packed.slice(i + 9, i + 14) / 100, town, state }
      own.push(zip)
      lat += z.lat
      lon += z.lon
      // "Manhattan" and "Queens" reuse ZIPs that already belong to a postal town.
      if (!(state === 'NY' && NICKNAMES.has(town))) zips.set(zip, z)
    }
    stateCodes.add(state.toLowerCase())
    towns.push({
      key: words(town).join(' '),
      label: `${town}, ${state}`,
      short: town,
      town,
      state,
      zips: own,
      lat: lat / own.length,
      lon: lon / own.length,
      reach: 0,
    })
  }
  const shops = LOCATIONS.map((l) => zips.get(l.zip)).filter((z) => !!z)
  for (const t of towns) t.reach = Math.min(...shops.map((s) => miles(t, s)))
  table = { towns, zips, stateCodes }
  return table
}

export const warmUp = () => void load()

export function findZip(zip: string): Place | null {
  const z = load().zips.get(zip)
  if (!z) return null
  const at = { ...z, label: `${zip} (${z.town}, ${z.state})`, short: 'your ZIP code', zips: [zip], reach: 0 }
  return at
}

/** Splits "Massapequa, NY" or "massapequa new york" into a town and a state. */
function splitState(query: string): { name: string; state: string | null } {
  const w = words(query)
  if (w.length > 1 && load().stateCodes.has(w[w.length - 1])) {
    return { name: w.slice(0, -1).join(' '), state: w[w.length - 1].toUpperCase() }
  }
  const joined = w.join(' ')
  for (const s of STATES) {
    const full = ` ${s.label.toLowerCase()}`
    if (joined.endsWith(full)) return { name: joined.slice(0, -full.length), state: s.id }
  }
  return { name: joined, state: null }
}

/** Towns whose name starts with the query; exact names first, then closest to a shop. */
export function findTowns(query: string, within = Infinity, limit = 5): Place[] {
  const { name, state } = splitState(query)
  if (name.length < 2) return []
  return load()
    .towns.filter((t) => t.key.startsWith(name) && t.reach <= within && (!state || t.state === state))
    .sort((a, b) => Number(b.key === name) - Number(a.key === name) || a.reach - b.reach)
    .slice(0, limit)
}

/** Likely towns for a misspelled name ("Masapequa"). */
export function guessTowns(query: string, limit = 3): Place[] {
  const { name, state } = splitState(query)
  if (name.length < 4) return []
  const max = name.length < 8 ? 1 : 2
  return load()
    .towns.filter((t) => (!state || t.state === state) && t.key[0] === name[0])
    .map((t) => ({ t, d: edits(name, t.key, max) }))
    .filter((x) => x.d <= max)
    .sort((a, b) => a.d - b.d || a.t.reach - b.t.reach)
    .slice(0, limit)
    .map((x) => x.t)
}

/** Edit distance, giving up once it passes max. */
function edits(a: string, b: string, max: number): number {
  if (Math.abs(a.length - b.length) > max) return max + 1
  let row = Array.from({ length: b.length + 1 }, (_, i) => i)
  for (let i = 1; i <= a.length; i++) {
    const next = [i]
    for (let j = 1; j <= b.length; j++) {
      next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1))
    }
    if (Math.min(...next) > max) return max + 1
    row = next
  }
  return row[b.length]
}

/** Every shop, closest first. A shop in one of the place's ZIPs counts as zero miles. */
export function shopsNear(place: Place): NearbyShop[] {
  const { zips } = load()
  return LOCATIONS.flatMap((location) => {
    const at = zips.get(location.zip)
    if (!at) return []
    const here = place.zips.includes(location.zip)
    return [{ location, miles: here ? 0 : miles(place, at) }]
  }).sort((a, b) => a.miles - b.miles)
}

/** True when the text is a town's whole name, not just the start of one. */
export const isTownName = (place: Place, query: string) => words(place.town).join(' ') === splitState(query).name

export function milesLabel(m: number, place: Place): string {
  if (m === 0) return `In ${place.short}`
  if (m < 1.5) return 'About 1 mile'
  return `About ${Math.round(m).toLocaleString('en-US')} miles`
}
