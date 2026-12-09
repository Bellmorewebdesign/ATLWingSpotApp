import type { Location } from '../data/locations'
import { stateName } from './links'

const norm = (s: string) =>
  s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9 ]+/g, ' ')

/**
 * Matches every word of the query against a shop's name, street, city, state
 * (code and full name), ZIP and search-only area words, as word prefixes.
 * "east meadow", "nj", "new jersey", "long island", "115" and "brooklyn ny"
 * all work.
 */
export function searchLocations(all: Location[], query: string): Location[] {
  const words = norm(query).split(/\s+/).filter(Boolean)
  if (!words.length) return all
  return all.filter((l) => {
    const hay = ` ${norm([l.name, l.street, l.city, l.state, stateName(l.state), l.zip, l.area].join(' '))} `
    // Each query word must start a word in the shop's text, so typing
    // "ea" finds East Meadow while "ny" doesn't match "Albany"-style substrings.
    return words.every((w) => hay.includes(` ${w}`))
  })
}
