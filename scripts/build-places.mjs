/**
 * Builds src/data/places.json, the table behind "enter your town or ZIP code".
 * Only needed if the ZIP data should be refreshed; the app ships the result.
 *
 *   Town names and coordinates: npm zipcodes (BSD, (c) Dav Glass).
 *   Cross-check: npm us-zips (MIT), from the US Census Bureau's ZCTA gazetteer,
 *   used instead where the first source is over 25 miles out or gives several
 *   ZIPs one shared point.
 *
 * Census midpoints are not the first choice because they are the middle of the
 * ZIP's area, not of the town: Babylon 11702 lands in the bay, five miles off.
 *
 * The website's own ZIP source is not used: it gives many Long Island ZIPs one
 * shared county midpoint, which would rank the wrong shop first.
 *
 *   node scripts/build-places.mjs <us-zips/key-value.js> <zipcodes/lib/codes.js>
 *
 * Each line is  Town|ST|<zip:5><lat*100:4><-lon*100:5>...  one 14-character
 * group per ZIP. Two decimals is within half a mile.
 */
import { writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { resolve } from 'node:path'

const require = createRequire(import.meta.url)
const census = new Map(require(resolve(process.argv[2])).map(([z, c]) => [z, c]))
const { codes } = require(resolve(process.argv[3]))

const STATES = new Set(
  'AL AK AZ AR CA CO CT DE DC FL GA HI ID IL IN IA KS KY LA ME MD MA MI MN MS MO MT NE NV NH NJ NM NY NC ND OH OK OR PA RI SC SD TN TX UT VT VA WA WV WI WY'.split(
    ' ',
  ),
)
const sane = (c) => c.latitude >= 18 && c.latitude < 72 && c.longitude > -180 && c.longitude < -65
const group = (zip, c) =>
  zip + String(Math.round(c.latitude * 100)).padStart(4, '0') + String(Math.round(-c.longitude * 100)).padStart(5, '0')

// Census midpoint per 3-digit prefix, to catch bad PO-box coordinates.
const prefix = new Map()
for (const [z, c] of census) {
  const p = prefix.get(z.slice(0, 3)) ?? { n: 0, a: 0, o: 0 }
  ;(p.n++, (p.a += c.latitude), (p.o += c.longitude))
  prefix.set(z.slice(0, 3), p)
}

const towns = new Map()
const add = (city, state, zip, c) => {
  const key = `${city}|${state}|`
  towns.set(key, (towns.get(key) ?? '') + group(zip, c))
}
const stats = { postal: 0, census: 0, poBox: 0, dropped: 0 }
const used = new Map()

// How many real (Census) ZIPs share each postal coordinate.
const point = (c) => `${c.latitude},${c.longitude}`
const shared = new Map()
for (const [zip, z] of Object.entries(codes)) if (census.has(zip)) shared.set(point(z), (shared.get(point(z)) ?? 0) + 1)

const rad = Math.PI / 180
const miles = (a, b) =>
  7917.6 *
  Math.asin(
    Math.sqrt(
      Math.sin(((b.latitude - a.latitude) * rad) / 2) ** 2 +
        Math.cos(a.latitude * rad) *
          Math.cos(b.latitude * rad) *
          Math.sin(((b.longitude - a.longitude) * rad) / 2) ** 2,
    ),
  )
for (const [zip, z] of Object.entries(codes)) {
  if (!STATES.has(z.state)) continue
  const check = census.get(zip)
  let c = z
  if (check && sane(check)) {
    if (shared.get(point(z)) > 3 || !sane(z) || miles(z, check) > 25) {
      c = check
      stats.census++
    } else stats.postal++
  } else {
    const p = prefix.get(zip.slice(0, 3))
    const near = p && Math.abs(p.a / p.n - c.latitude) < 1.5 && Math.abs(p.o / p.n - c.longitude) < 2
    if (!near || !sane(c)) {
      stats.dropped++
      continue
    }
    stats.poBox++
  }
  used.set(zip, c)
  add(z.city, z.state, zip, c)
}
// Names people use that the postal service does not.
for (const [name, test] of [
  ['Manhattan', /^(100|101|102)/],
  ['NYC', /^(100|101|102)/],
  ['Queens', /^(111|113|114|116)/],
]) {
  for (const [zip, c] of used) if (census.has(zip) && test.test(zip)) add(name, 'NY', zip, c)
}

const lines = [...towns].sort(([a], [b]) => (a < b ? -1 : 1)).map(([k, v]) => k + v)
writeFileSync(new URL('../src/data/places.json', import.meta.url), JSON.stringify({ towns: lines.join('\n') }) + '\n')
console.log(stats, lines.length, 'towns')
