// Turns a US ZIP code, town or city into a point on the map, and measures how
// far each shop is from it. Data: src/data/places.ts (generated; see
// scripts/build-places.mjs). Everything runs on the phone, offline.

import { SHOP_COORDS, TOWNS, ZIPS } from '../data/places'
import type { Location } from '../data/locations'

export interface Point {
  lat: number
  lon: number
}

export interface Place extends Point {
  /** How the place is shown back to the guest: "11566" or "Merrick, NY". */
  label: string
}

export interface Ranked {
  location: Location
  miles: number
}

/** Every US state (and DC) by code, so "Newark NJ" and "Newark, New Jersey" both work. */
const US_STATES: Record<string, string> = {
  AL: 'Alabama', AK: 'Alaska', AZ: 'Arizona', AR: 'Arkansas', CA: 'California', CO: 'Colorado',
  CT: 'Connecticut', DE: 'Delaware', DC: 'District of Columbia', FL: 'Florida', GA: 'Georgia',
  HI: 'Hawaii', ID: 'Idaho', IL: 'Illinois', IN: 'Indiana', IA: 'Iowa', KS: 'Kansas', KY: 'Kentucky',
  LA: 'Louisiana', ME: 'Maine', MD: 'Maryland', MA: 'Massachusetts', MI: 'Michigan', MN: 'Minnesota',
  MS: 'Mississippi', MO: 'Missouri', MT: 'Montana', NE: 'Nebraska', NV: 'Nevada', NH: 'New Hampshire',
  NJ: 'New Jersey', NM: 'New Mexico', NY: 'New York', NC: 'North Carolina', ND: 'North Dakota',
  OH: 'Ohio', OK: 'Oklahoma', OR: 'Oregon', PA: 'Pennsylvania', RI: 'Rhode Island', SC: 'South Carolina',
  SD: 'South Dakota', TN: 'Tennessee', TX: 'Texas', UT: 'Utah', VT: 'Vermont', VA: 'Virginia',
  WA: 'Washington', WV: 'West Virginia', WI: 'Wisconsin', WY: 'Wyoming',
}

/** Lowercase, no accents or punctuation, single spaces. */
export const norm = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()

// Short forms people type for the words the postal service spells out.
const LONG_FORM: Record<string, string> = {
  st: 'saint', ste: 'sainte', mt: 'mount', ft: 'fort', pt: 'point',
  n: 'north', s: 'south', e: 'east', w: 'west',
}
const townKey = (s: string) =>
  norm(s)
    .replace(/^the /, '')
    .split(' ')
    .map((w) => LONG_FORM[w] ?? w)
    .join(' ')

const STATE_BY_NAME = new Map(Object.entries(US_STATES).map(([code, name]) => [norm(name), code]))

/** "nj" or "new jersey" -> "NJ". Null when the text isn't exactly a state. */
export function stateCode(text: string): string | null {
  const t = norm(text)
  if (t.length === 2 && US_STATES[t.toUpperCase()]) return t.toUpperCase()
  return STATE_BY_NAME.get(t) ?? null
}

export const usStateName = (code: string) => US_STATES[code] ?? code

// ---------- decoding the generated tables (lazily, on first use) ----------

const decode = (s: string): Point => ({
  lat: parseInt(s.slice(0, 3), 36) / 100 + 17,
  lon: parseInt(s.slice(3, 6), 36) / 100 - 180,
})

let zipLines: Map<string, string> | null = null
function zipTable() {
  if (!zipLines) {
    zipLines = new Map()
    for (const line of ZIPS.split('\n')) zipLines.set(line.slice(0, 3), line.slice(3))
  }
  return zipLines
}

interface Town extends Point {
  name: string
  key: string
  state: string
}

let townList: Town[] | null = null
let townIndex: Map<string, Town[]> | null = null
function towns() {
  if (!townList || !townIndex) {
    townList = []
    townIndex = new Map()
    for (const line of TOWNS.split('\n')) {
      const state = line.slice(0, 2)
      for (const row of line.slice(2).split('|')) {
        const name = row.slice(0, -6)
        const t: Town = { name, state, key: townKey(name), ...decode(row.slice(-6)) }
        townList.push(t)
        const same = townIndex.get(t.key)
        if (same) same.push(t)
        else townIndex.set(t.key, [t])
      }
    }
  }
  return { list: townList, index: townIndex }
}

// ---------- lookups ----------

/** The centre of a five-digit ZIP, or null if the ZIP isn't a real one. */
export function zipPoint(zip: string): Point | null {
  const rows = zipTable().get(zip.slice(0, 3))
  if (!rows) return null
  const tail = zip.slice(3)
  for (let i = 0; i < rows.length; i += 8) {
    if (rows.slice(i, i + 2) === tail) return decode(rows.slice(i + 2, i + 8))
  }
  return null
}

const R = 3958.8 // mean earth radius, miles
const rad = (d: number) => (d * Math.PI) / 180
export function milesBetween(a: Point, b: Point) {
  const dLat = rad(b.lat - a.lat)
  const dLon = rad(b.lon - a.lon)
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLon / 2) ** 2
  return 2 * R * Math.asin(Math.min(1, Math.sqrt(h)))
}

/** Every shop with a known position, nearest first. */
export function rankByDistance(all: Location[], from: Point): Ranked[] {
  return all
    .filter((l) => SHOP_COORDS[l.id])
    .map((location) => {
      const [lat, lon] = SHOP_COORDS[location.id]
      return { location, miles: milesBetween(from, { lat, lon }) }
    })
    .sort((a, b) => a.miles - b.miles)
}

const nearestShopMiles = (all: Location[], p: Point) => rankByDistance(all, p)[0]?.miles ?? Infinity

/**
 * Splits "newark nj" / "newark, new jersey" into the town and the state.
 * The state is only taken off when something is left in front of it.
 */
function splitState(text: string): { town: string; state: string | null } {
  const words = norm(text).split(' ')
  for (let n = Math.min(3, words.length - 1); n >= 1; n--) {
    const code = stateCode(words.slice(-n).join(' '))
    if (code) return { town: words.slice(0, -n).join(' '), state: code }
  }
  return { town: words.join(' '), state: null }
}

/**
 * The town or city the guest means. Exact names win; otherwise (from three
 * letters on) the start of a name, so results show while they type. When a
 * name is in several states ("Hicksville", "Newark"), the one nearest a shop
 * is taken, and the label says which, so "newark de" can correct it.
 */
export function findTown(all: Location[], text: string): { place: Place; exact: boolean } | null {
  const { town, state } = splitState(text)
  const key = townKey(town)
  if (!key) return null
  const { list, index } = towns()
  const inState = (t: Town) => !state || t.state === state

  let exact = true
  let found = (index.get(key) ?? []).filter(inState)
  if (!found.length && key.length >= 3) {
    exact = false
    found = list.filter((t) => t.key.startsWith(key) && inState(t))
  }
  if (!found.length) return null

  let best = found[0]
  let bestMiles = Infinity
  for (const t of found) {
    const d = nearestShopMiles(all, t)
    // On a tie (same distance) the shorter name is the likelier one.
    if (d < bestMiles - 0.01 || (Math.abs(d - bestMiles) <= 0.01 && t.name.length < best.name.length)) {
      best = t
      bestMiles = d
    }
  }
  return { place: { label: `${best.name}, ${best.state}`, lat: best.lat, lon: best.lon }, exact }
}

/** The middle of a state (the mean of its towns), for "ohio" or "maryland". */
export function statePoint(code: string): Point | null {
  const inState = towns().list.filter((t) => t.state === code)
  if (!inState.length) return null
  return {
    lat: inState.reduce((s, t) => s + t.lat, 0) / inState.length,
    lon: inState.reduce((s, t) => s + t.lon, 0) / inState.length,
  }
}

/** "Under a mile", "4 mi", "about 410 mi": never more precise than a ZIP centre allows. */
export function formatMiles(miles: number): string {
  if (miles < 1) return 'Under 1 mi'
  if (miles < 100) return `${Math.round(miles)} mi`
  return `About ${Math.round(miles / 10) * 10} mi`
}
