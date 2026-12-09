// Brand-level facts and links, copied from the website repository.
//
// Sources (Bellmorewebdesign/ATLwingSpot):
//   ORDER_URL, SOCIAL, BRAND_FACTS  app/src/data/site.js and components/Hero.jsx
//   TAGLINE                         components/Hero.jsx ("Stay saucy.")
//   PRICE_NOTE                      ATL-Wing-Spot-Opus-Redesign-Pack/03_VERIFIED_FACTS.json
//   FEATURED                        components/CraveTrack.jsx (names, lines, photos)
//   HERO_IMAGE                      components/SpreadBand.jsx (alt text)
//
// Only facts the website already publishes belong here.

import type { StaticImage } from './menu'

/** ATL Wing Spot's Snackpass ordering page. The website's only ordering link. */
export const ORDER_URL = 'https://order.snackpass.co/atlwingspot'

export const BRAND_NAME = 'ATL Wing Spot'

export const TAGLINE = 'Stay saucy.'

/** The three brand truths the website's hero leads with. */
export const BRAND_FACTS = ['100% Halal', 'Fresh, never frozen', '25+ sauces'] as const

export const PRICE_NOTE = 'Prices and availability can vary by location.'

export const SOCIAL = {
  instagram: 'https://www.instagram.com/atlwingspot/',
  tiktok: 'https://www.tiktok.com/@atlwingspot',
} as const

export const LOGO: StaticImage = require('../../assets/images/brand/logo.png')

export const HERO_IMAGE = {
  source: require('../../assets/images/food/official-menu-spread.webp') as StaticImage,
  alt: 'A spread of ATL Wing Spot wings, tenders, waffles, fries, sandwiches and shakes',
  aspectRatio: 1200 / 736,
}

export const ORDER_BANNER = {
  source: require('../../assets/images/food/wing-basket-group.webp') as StaticImage,
  alt: 'Four ATL Wing Spot baskets stacked up, each in a different sauce',
  aspectRatio: 1200 / 759,
}

export interface FeaturedDish {
  category: import('./menu').MenuCategoryId
  name: string
  line: string
  image: StaticImage
}

export const FEATURED: FeaturedDish[] = [
  {
    category: 'wings',
    name: 'Bone-In Wings',
    line: "Never frozen. They don't hit the fryer until you order them.",
    image: require('../../assets/images/food/official-bone-in-wings.webp'),
  },
  {
    category: 'boneless',
    name: 'Boneless',
    line: 'All white meat, breaded by hand, and every sauce on the board works on these too.',
    image: require('../../assets/images/food/boneless-basket.webp'),
  },
  {
    category: 'tenders',
    name: 'Saucy Tenders',
    line: 'Jumbo. Ask for them tossed, or with the sauce on the side.',
    image: require('../../assets/images/food/official-saucy-chicken-drip.webp'),
  },
  {
    category: 'fries',
    name: 'Loaded Waffle Fries',
    line: 'Waffle fries under crispy chicken, buffalo sauce and ranch.',
    image: require('../../assets/images/food/loaded-waffle-fries.webp'),
  },
  {
    category: 'waffles',
    name: "Chicken N' Waffles",
    line: 'Fruity Pebbles, Oreo or Cinnamon Toast Crunch on the waffle. Yes, really.',
    image: require('../../assets/images/food/fruity-pebbles-chicken-waffles.webp'),
  },
  {
    category: 'wraps',
    name: 'Wraps',
    line: 'Buffalo ranch, chipotle or honey mustard, wrapped to go.',
    image: require('../../assets/images/food/buffalo-ranch-wrap.webp'),
  },
]
