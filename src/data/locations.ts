// Every open ATL Wing Spot shop, copied from the website repository.
//
// Source: Bellmorewebdesign/ATLwingSpot, app/src/data/locations.js (LOCATIONS,
// COMING_SOON, STATES). Names, addresses, phones and hours are copied as-is.
// The website notes there: addresses match the store list on ATL's Snackpass
// page as of November 2026; phones and hours come from public listings checked
// with the client in November 2026.
//
// Ordering links: each shop's own Snackpass link, supplied by ATL Wing Spot
// in December 2026 (scope: 'shop'). Nutley has no shop link yet, so it uses
// ATL's main Snackpass page (scope: 'brand'), where the guest selects Nutley.
// When Nutley's link arrives, set it the same way as the others. Set
// order: null to show ordering as unavailable for a shop.
//
// phone: null hides the Call button. hours: null shows "Hours not listed".

import { ORDER_URL } from './brand'

export type StateCode = "NY" | "NJ" | "PA" | "TX" | "CA"

export interface OrderLink {
  url: string
  /** 'brand' = ATL's main Snackpass page (guest picks the shop there).
   *  'shop'  = this shop's own Snackpass page. */
  scope: 'brand' | 'shop'
}

export interface Location {
  id: string
  name: string
  street: string
  city: string
  state: StateCode
  zip: string
  /** Extra words the search box matches (borough, county, region). Never shown. */
  area: string
  phone: string | null
  hours: string | null
  /** null = no verified ordering link; the app shows ordering as unavailable. */
  order: OrderLink | null
}

const BRAND_ORDER: OrderLink = { url: ORDER_URL, scope: 'brand' }

export const STATES: { id: StateCode; label: string }[] = [
  { id: "NY", label: "New York" },
  { id: "NJ", label: "New Jersey" },
  { id: "PA", label: "Pennsylvania" },
  { id: "TX", label: "Texas" },
  { id: "CA", label: "California" },
]

export const LOCATIONS: Location[] = [
  {
    id: "east-meadow",
    name: "East Meadow",
    street: "1860 Front St",
    city: "East Meadow",
    state: "NY",
    zip: "11554",
    area: "Long Island, Nassau",
    phone: "(516) 833-9464",
    hours: "Daily 11am–1am",
    order: { url: 'https://snk.co/pos/6843598187f23fd2f5232f19', scope: 'shop' },
  },
  {
    id: "lynbrook",
    name: "Lynbrook",
    street: "97 Broadway",
    city: "Lynbrook",
    state: "NY",
    zip: "11563",
    area: "Long Island, Nassau",
    phone: "(516) 218-2245",
    hours: "Sun–Thu 10:30am–midnight · Fri–Sat 10:30am–1am",
    order: { url: 'https://snk.co/pos/684349f21e7dc4f57051eb6f', scope: 'shop' },
  },
  {
    id: "copiague",
    name: "Copiague",
    street: "854 Montauk Hwy",
    city: "Copiague",
    state: "NY",
    zip: "11726",
    area: "Long Island, Suffolk",
    phone: "(631) 531-5538",
    hours: "Daily 11am–10pm",
    order: { url: 'https://snk.co/pos/68d1cc7df4caca261694e725', scope: 'shop' },
  },
  {
    id: "garden-city-park",
    name: "Garden City Park",
    street: "2441 Jericho Tpke",
    city: "Garden City Park",
    state: "NY",
    zip: "11040",
    area: "Long Island, Nassau",
    phone: "(516) 916-4199",
    hours: "Sun–Thu 10:30am–midnight · Fri–Sat 10:30am–1am",
    order: { url: 'https://snk.co/pos/69bda30cee79edac59ab6a42', scope: 'shop' },
  },
  {
    id: "babylon",
    name: "Babylon",
    street: "14B Railroad Ave",
    city: "Babylon",
    state: "NY",
    zip: "11702",
    area: "Long Island, Suffolk, Babylon Village",
    phone: "(631) 314-4161",
    hours: "Daily 10am–4am",
    order: { url: 'https://snk.co/pos/68cd9910406b31cda99850be', scope: 'shop' },
  },
  {
    id: "north-babylon",
    name: "North Babylon",
    street: "1290 Deer Park Ave",
    city: "North Babylon",
    state: "NY",
    zip: "11703",
    area: "Long Island, Suffolk",
    phone: "(631) 940-8916",
    hours: "Daily 11am–midnight",
    order: { url: 'https://snk.co/pos/69efc48e1517da3e3ef89d78', scope: 'shop' },
  },
  {
    id: "jamaica",
    name: "Jamaica",
    street: "87-17 Lefferts Blvd",
    city: "Jamaica",
    state: "NY",
    zip: "11418",
    area: "Queens, Richmond Hill",
    phone: "(718) 674-6034",
    hours: "Sun–Thu 11am–midnight · Fri–Sat 11am–2am",
    order: { url: 'https://snk.co/pos/68cb68637ac7e4c77fb1ffcd', scope: 'shop' },
  },
  {
    id: "manhattan",
    name: "Manhattan",
    street: "2128 2nd Ave, Front A",
    city: "New York",
    state: "NY",
    zip: "10029",
    area: "Manhattan, East Harlem, NYC",
    phone: "(646) 454-9162",
    hours: "Daily 11am–4am",
    order: { url: 'https://snk.co/pos/69e62abbb63074a62b679e19', scope: 'shop' },
  },
  {
    id: "brooklyn",
    name: "Brooklyn",
    street: "7504 5th Ave",
    city: "Brooklyn",
    state: "NY",
    zip: "11209",
    area: "Bay Ridge, NYC",
    phone: "(718) 887-2060",
    hours: "Daily 11am–1am",
    order: { url: 'https://snk.co/pos/6a4dad34c1c2c7a19cf3e87a', scope: 'shop' },
  },
  {
    id: "jersey-city",
    name: "Jersey City",
    street: "588 West Side Ave",
    city: "Jersey City",
    state: "NJ",
    zip: "07304",
    area: "Hudson County",
    phone: "(201) 356-9139",
    hours: null,
    order: { url: 'https://snk.co/pos/69e2d73adb72c20571b1b1ab', scope: 'shop' },
  },
  {
    id: "linden",
    name: "Linden",
    street: "1600 E St Georges Ave",
    city: "Linden",
    state: "NJ",
    zip: "07036",
    area: "Union County",
    phone: "(609) 689-5201",
    hours: "Daily 11am–midnight",
    order: { url: 'https://snk.co/pos/6a925d0127e0d5e97babdf05', scope: 'shop' },
  },
  {
    id: "south-orange",
    name: "South Orange",
    street: "319 S Orange Ave",
    city: "South Orange Village",
    state: "NJ",
    zip: "07079",
    area: "Essex County, South Orange Avenue",
    phone: "(973) 275-1234",
    hours: "Daily 11am–1am",
    order: { url: 'https://snk.co/pos/69e81a70fd682649f2b73902', scope: 'shop' },
  },
  {
    id: "nutley",
    name: "Nutley",
    street: "287 Franklin Ave",
    city: "Nutley",
    state: "NJ",
    zip: "07110",
    area: "Essex County",
    phone: "(973) 320-2163",
    hours: "Daily 10am–midnight",
    order: BRAND_ORDER,
  },
  {
    id: "pittsburgh",
    name: "Pittsburgh",
    street: "412 Semple St",
    city: "Pittsburgh",
    state: "PA",
    zip: "15213",
    area: "Oakland, Allegheny County",
    phone: "(412) 282-8268",
    hours: "Daily 11am–3am",
    order: { url: 'https://snk.co/pos/6a7e05e8c50b6dbc8dbd1f7c', scope: 'shop' },
  },
  {
    id: "frisco",
    name: "Frisco",
    street: "6363 Dallas Pkwy, Suite 107",
    city: "Frisco",
    state: "TX",
    zip: "75034",
    area: "Dallas, DFW, Collin County",
    phone: "(214) 308-9704",
    hours: "Sun–Thu 10:30am–11pm · Fri–Sat 10:30am–2am",
    order: { url: 'https://snk.co/pos/6a544daa94a77ec79115439f', scope: 'shop' },
  },
  {
    id: "redlands",
    name: "Redlands",
    street: "1755 E Lugonia Ave, Suite 210",
    city: "Redlands",
    state: "CA",
    zip: "92374",
    area: "Inland Empire, San Bernardino County",
    phone: "(909) 321-4746",
    hours: "Sun–Thu 11am–midnight · Fri–Sat 11am–1am",
    order: { url: 'https://snk.co/pos/68ced5a0a8de5812e4e53f26', scope: 'shop' },
  },
]

/** Announced but not open (city and state only, per the website). */
export const COMING_SOON: { city: string; state: string }[] = [
  { city: "Centereach", state: "NY" },
  { city: "Farmingdale", state: "NY" },
  { city: "Sewell", state: "NJ" },
  { city: "Towson", state: "MD" },
  { city: "Greenfield", state: "WI" },
  { city: "Milwaukee", state: "WI" },
]
