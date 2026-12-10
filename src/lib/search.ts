import type { Location } from '../data/locations'
import { stateName } from './links'
import { findTown, norm, rankByDistance, stateCode, statePoint, usStateName, zipPoint, type Ranked } from './places'

export type LocationSearch =
  /** Nothing typed: every shop. */
  | { kind: 'all' }
  /** Some digits, not a whole ZIP yet: every shop, and a nudge to finish it. */
  | { kind: 'partial-zip' }
  /** Five digits that aren't a US ZIP. */
  | { kind: 'unknown-zip'; zip: string }
  /** Shops whose own name, town, street, state or area match the words typed. */
  | { kind: 'match'; shops: Location[] }
  /** A ZIP, town, city or state far from any shop: the closest shops to it, nearest first. */
  | { kind: 'near'; place: string; shops: Ranked[] }
  | { kind: 'none' }

// A whole ZIP, or ZIP+4 ("11710-1234").
const ZIP = /^(\d{5})(?:-?\d{4})?$/

/** Past this, a town's nearest shop is so far off that a shop named like it is the better answer. */
const TOWN_TRUST_MILES = 60

/**
 * The closest few: always the nearest shop, then any others that are only a
 * short way further, up to three. From Lynbrook that is three Long Island
 * shops; from Chicago it is Pittsburgh alone, not a list padded with shops
 * a thousand miles away.
 */
function closest(ranked: Ranked[]): Ranked[] {
  const first = ranked[0]
  if (!first) return []
  return ranked.filter((r, i) => i === 0 || (i < 3 && r.miles <= first.miles + 25))
}

/** Each query word must start a word in the shop's own text: "ea" finds East Meadow. */
function matchShops(all: Location[], query: string): Location[] {
  const words = norm(query).split(' ').filter(Boolean)
  return all.filter((l) => {
    const hay = ` ${norm([l.name, l.street, l.city, l.state, stateName(l.state), l.zip, l.area].join(' '))} `
    return words.every((w) => hay.includes(` ${w}`))
  })
}

/**
 * Reads what the guest typed the way the website's finder does, and further:
 *
 *   a five-digit ZIP       -> the closest shops to it (any US ZIP)
 *   some digits            -> every shop, until the ZIP is finished
 *   a state with shops     -> that state's shops ("nj", "texas")
 *   another state          -> the closest shops to it ("ohio", "md")
 *   a town or city         -> the closest shops to it ("merrick", "newark nj")
 *   a shop, street or area -> the shops that match ("long island", "queens")
 *   the start of a town    -> the closest shops to it, while still typing ("merr")
 */
export function searchLocations(all: Location[], query: string): LocationSearch {
  const text = query.trim()
  if (!text) return { kind: 'all' }

  const zip = text.match(ZIP)
  if (zip) {
    const point = zipPoint(zip[1])
    return point ? { kind: 'near', place: zip[1], shops: closest(rankByDistance(all, point)) } : { kind: 'unknown-zip', zip: zip[1] }
  }
  if (/^[\d\s-]+$/.test(text)) return { kind: 'partial-zip' }

  const state = stateCode(text)
  const stateShops = state ? all.filter((l) => l.state === state) : []
  if (stateShops.length) return { kind: 'match', shops: stateShops }
  // A state's whole name means the state, not a small town named after it
  // ("Ohio" is also a village in Illinois).
  const statePlace = state ? statePoint(state) : null
  if (statePlace && norm(text).length > 2) {
    return { kind: 'near', place: usStateName(state!), shops: closest(rankByDistance(all, statePlace)) }
  }

  const shopMatches = matchShops(all, text)
  const town = findTown(all, text)
  if (town?.exact) {
    const ranked = rankByDistance(all, town.place)
    // "Manhattan" is a town in Kansas, but here it means the Manhattan shop.
    if (ranked[0].miles <= TOWN_TRUST_MILES || !shopMatches.length) {
      return { kind: 'near', place: town.place.label, shops: closest(ranked) }
    }
  }
  if (shopMatches.length) return { kind: 'match', shops: shopMatches }

  // A two-letter code for a state without shops ("ct", "md").
  if (statePlace) return { kind: 'near', place: usStateName(state!), shops: closest(rankByDistance(all, statePlace)) }
  if (town) return { kind: 'near', place: town.place.label, shops: closest(rankByDistance(all, town.place)) }
  return { kind: 'none' }
}
