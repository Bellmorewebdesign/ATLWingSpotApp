// ATL Wing Spot menu, copied from the website repository.
//
// Source: Bellmorewebdesign/ATLwingSpot, app/src/data/menu.js (itself generated
// from menu-items.json, ATL's published menu listing, with ATL's November 2026
// corrections applied). Names, descriptions, categories and the photo for each
// dish are copied as-is. Photos are the website's own files from
// app/public/assets/menu/, resized to 1100px wide WebP for the phone.
//
// There is deliberately NO price field: the website publishes no prices, and
// prices can vary by location. Guests see prices on Snackpass when they order.
//
// image: null means the website has no correct photo of that dish yet; the app
// shows a branded "no photo" tile rather than a lookalike.

/** A bundled image: the module id `require('…png')` returns. */
export type StaticImage = number

export type MenuCategoryId =
  | 'starters'
  | 'wings'
  | 'boneless'
  | 'tenders'
  | 'waffles'
  | 'quesadillas'
  | 'wraps'
  | 'sandwiches'
  | 'fries'
  | 'desserts'
  | 'drinks'
  | 'extras'

export interface MenuCategory {
  id: MenuCategoryId
  label: string
}

export interface MenuItem {
  id: string
  category: MenuCategoryId
  name: string
  /** One line for the menu card, condensed from the description. Omitted when the description is already short. */
  short?: string
  /** The website's full description, shown when the card is tapped. */
  description: string
  image: StaticImage | null
}

export const MENU_CATEGORIES: MenuCategory[] = [
  { id: 'starters', label: "Starters" },
  { id: 'wings', label: "Wings" },
  { id: 'boneless', label: "Boneless Wings" },
  { id: 'tenders', label: "Saucy Tenders" },
  { id: 'waffles', label: "Chicken N' Waffles" },
  { id: 'quesadillas', label: "Quesadillas" },
  { id: 'wraps', label: "Wraps" },
  { id: 'sandwiches', label: "Burgers & Sandwiches" },
  { id: 'fries', label: "Fries N Munchies" },
  { id: 'desserts', label: "Desserts N Shakes" },
  { id: 'drinks', label: "Beverages" },
  { id: 'extras', label: "Extras" },
]

export const MENU_ITEMS: MenuItem[] = [

  // Starters
  {
    id: "mac-n-cheese-bites",
    category: 'starters',
    name: "Mac N Cheese Bites",
    short: "Crispy outside, creamy mac and cheese inside.",
    description:
      "Bite-sized golden treats with a crispy exterior and a creamy, cheesy mac and cheese center.",
    image: require('../../assets/images/menu/mac-n-cheese-bites-e1746183930370.webp'),
  },
  {
    id: "cajun-fried-corn",
    category: 'starters',
    name: "Cajun Fried Corn",
    short: "Fried corn on the cob in Cajun rub, with ranch.",
    description:
      "Our fan-favorite Cajun fried corn. Juicy ears of corn on the cob fried till golden and tossed in our famous Cajun rub. Served with ranch.",
    image: require('../../assets/images/menu/cajun-fried-corn.webp'),
  },
  {
    id: "crispy-coconut-shrimp",
    category: 'starters',
    name: "Crispy Coconut Shrimp",
    description:
      "Crispy coconut shrimp, served with Thai chili sauce.",
    image: require('../../assets/images/menu/7fa67d84-4eb6-44ee-b868-fd74d7cbf451-retina-large.webp'),
  },
  {
    id: "mozzarella-sticks-5",
    category: 'starters',
    name: "Mozzarella Sticks (5)",
    description:
      "Five mozzarella sticks, served with marinara sauce.",
    image: require('../../assets/images/menu/mozzarella-sticks.webp'),
  },

  // Wings
  {
    id: "bone-in-wings-combo",
    category: 'wings',
    name: "Bone-In Wings Combo",
    short: "6 or 10 wings with a side, drink and dip.",
    description:
      "Our classic bone-in wings, always fresh, never frozen. Choose from a wide selection of flavors. Served with your choice of side, beverage and dip. Comes as a 6-piece or a 10-piece.",
    image: require('../../assets/images/menu/6pc-bone-in-wings-combo-meal.webp'),
  },
  {
    id: "bone-in-wings",
    category: 'wings',
    name: "Bone-In Wings",
    short: "Your choice of flavor, with celery and a dip.",
    description:
      "Our classic bone-in wings, always fresh, never frozen. Choose from a wide selection of flavors. Served with celery and your choice of dip. Order 4, 6, 10, 20, 50 or 100 pieces.",
    image: require('../../assets/images/menu/wings-e1746184196401.webp'),
  },

  // Boneless Wings
  {
    id: "boneless-wings-combo",
    category: 'boneless',
    name: "Boneless Wings Combo",
    short: "6 or 10 boneless with a side, drink and dip.",
    description:
      "Our fan-favorite boneless wings, now in a combo. Fresh, never frozen white-meat chicken, hand breaded and fried till golden brown. Served with your choice of sauce, side, beverage and dip. Comes as a 6-piece or a 10-piece.",
    image: require('../../assets/images/menu/6pc-boneless-wings-combo.webp'),
  },
  {
    id: "boneless-wings",
    category: 'boneless',
    name: "Boneless Wings",
    short: "Hand-breaded white meat. Pick a sauce and dip.",
    description:
      "Our fan-favorite boneless wings. Fresh, never frozen white-meat chicken, hand breaded and fried till golden brown. Choose your sauce and dip. Order 4, 6, 10, 20, 50 or 100 pieces.",
    image: require('../../assets/images/menu/4-boneless-wings.webp'),
  },

  // Saucy Tenders
  {
    id: "saucy-tenders",
    category: 'tenders',
    name: "Saucy Tenders",
    short: "Jumbo tenders, tossed or sauce on the side.",
    description:
      "Hand-breaded jumbo tenders. Pick your favorite sauce and have them tossed, or with the sauce on the side. Order 3, 5, 10, 20, 50 or 100 pieces.",
    image: require('../../assets/images/menu/10-jumbo-tenders.webp'),
  },
  {
    id: "tender-combo",
    category: 'tenders',
    name: "Tender Combo",
    short: "3 or 5 jumbo tenders with a side and drink.",
    description:
      "Hand-breaded jumbo tenders, tossed or with the sauce on the side. Served with your choice of side and drink. Comes as a 3-piece or a 5-piece.",
    image: require('../../assets/images/menu/3pc-tender-combo.webp'),
  },

  // Chicken N' Waffles
  {
    id: "chicken-n-waffles",
    category: 'waffles',
    name: "Chicken N' Waffles",
    short: "Three tenders over a warm waffle, with syrup.",
    description:
      "Three crispy chicken tenders served over a warm waffle topped with powdered sugar. Syrup on the side.",
    image: require('../../assets/images/menu/chicken-n-waffles.webp'),
  },
  {
    id: "oreo-chicken-n-waffles",
    category: 'waffles',
    name: "Oreo Chicken N' Waffles",
    short: "Three tenders with a crispy Oreo waffle.",
    description:
      "Three hand-breaded chicken tenders served with a crispy Oreo waffle topped with powdered sugar and chocolate syrup. Syrup on the side.",
    image: require('../../assets/images/menu/client-oreo-chicken-n-waffles.webp'),
  },
  {
    id: "fruity-pebbles-chicken-n-waffles",
    category: 'waffles',
    name: "Fruity Pebbles Chicken N' Waffles",
    short: "Three tenders with a Fruity Pebbles waffle.",
    description:
      "Three hand-breaded chicken tenders served with a crispy Fruity Pebbles waffle topped with powdered sugar and strawberry syrup. Syrup on the side.",
    image: require('../../assets/images/menu/client-fruity-pebbles-chicken-n-waffles.webp'),
  },
  {
    id: "cinnamon-toast-crunch-chicken-n-waffles",
    category: 'waffles',
    name: "Cinnamon Toast Crunch Chicken N' Waffles",
    short: "Three tenders with a Cinnamon Toast Crunch waffle.",
    description:
      "Three hand-breaded chicken tenders served with a crispy Cinnamon Toast Crunch waffle topped with powdered sugar and caramel syrup. Syrup on the side.",
    image: require('../../assets/images/menu/cinnamon-toast-crunch-chicken-n-waffles.webp'),
  },
  {
    id: "waffle",
    category: 'waffles',
    name: "Waffle",
    short: "The original, with powdered sugar and syrup.",
    description:
      "The OG. Our original waffle topped with powdered sugar, no chicken. Served with syrup on the side.",
    image: require('../../assets/images/menu/client-waffle-og.webp'),
  },
  {
    id: "oreo-waffle",
    category: 'waffles',
    name: "Oreo Waffle",
    short: "Topped with Hershey's syrup and more Oreos.",
    description:
      "Crispy Oreo waffle topped with Hershey's syrup, powdered sugar and more Oreos. No chicken.",
    image: require('../../assets/images/menu/oreo-waffle.webp'),
  },
  {
    id: "fruity-pebbles-waffle",
    category: 'waffles',
    name: "Fruity Pebbles Waffle",
    short: "Topped with strawberry syrup and more cereal.",
    description:
      "Crispy Fruity Pebbles waffle topped with strawberry syrup, powdered sugar and more Fruity Pebbles. No chicken.",
    image: require('../../assets/images/menu/fruity-pebbles-waffle.webp'),
  },
  {
    id: "cinnamon-toast-crunch-waffle",
    category: 'waffles',
    name: "Cinnamon Toast Crunch Waffle",
    short: "Topped with caramel syrup and more cereal.",
    description:
      "Crispy Cinnamon Toast Crunch waffle topped with caramel syrup, powdered sugar and more Cinnamon Toast Crunch. No chicken.",
    image: require('../../assets/images/menu/cinnamon-toast-crunch-waffle.webp'),
  },

  // Quesadillas
  {
    id: "chipotle-chicken-quesadilla",
    category: 'quesadillas',
    name: "Chipotle Chicken Quesadilla",
    short: "Crispy chicken, chipotle sauce, cheddar, ranch.",
    description:
      "Crispy boneless chicken topped with our housemade chipotle sauce, cheddar cheese and ranch.",
    image: require('../../assets/images/menu/chipotle-chicken-quesadilla-scaled.webp'),
  },
  {
    id: "cheddar-cheese-quesadilla",
    category: 'quesadillas',
    name: "Cheddar Cheese Quesadilla",
    short: "Melted cheddar, with sour cream.",
    description:
      "Melted cheddar cheese in a pressed tortilla. Served with sour cream.",
    image: require('../../assets/images/menu/cheddar-cheese-quesadilla.webp'),
  },
  {
    id: "crispy-buffalo-chicken-quesadilla",
    category: 'quesadillas',
    name: "Crispy Buffalo Chicken Quesadilla",
    short: "Buffalo chicken and cheddar, with ranch.",
    description:
      "Crispy buffalo chicken and cheddar cheese topped with ranch. Served with ranch on the side.",
    image: require('../../assets/images/menu/crispy-buffalo-chicken-quesadilla.webp'),
  },

  // Wraps
  {
    id: "honey-mustard-wrap",
    category: 'wraps',
    name: "Honey Mustard Wrap",
    short: "Crispy chicken, cheddar and honey mustard.",
    description:
      "Crispy boneless chicken topped with cheddar cheese, lettuce, tomatoes and honey mustard, wrapped to go.",
    image: require('../../assets/images/menu/client-honey-mustard-wrap.webp'),
  },
  {
    id: "buffalo-ranch-chicken-wrap",
    category: 'wraps',
    name: "Buffalo Ranch Chicken Wrap",
    short: "Crispy buffalo chicken with ranch.",
    description:
      "Crispy buffalo chicken topped with lettuce, tomatoes and ranch dressing, wrapped to go.",
    image: require('../../assets/images/menu/client-buffalo-ranch-chicken-wrap.webp'),
  },
  {
    id: "chipotle-chicken-wrap",
    category: 'wraps',
    name: "Chipotle Chicken Wrap",
    short: "Crispy chicken, chipotle sauce and cheddar.",
    description:
      "Crispy chicken topped with chipotle sauce, lettuce, tomatoes and cheddar cheese, wrapped to go.",
    image: require('../../assets/images/menu/chipotle-chicken-wrap.webp'),
  },

  // Burgers & Sandwiches
  {
    id: "chipotle-chicken-sandwich",
    category: 'sandwiches',
    name: "Chipotle Chicken Sandwich",
    short: "Crispy chicken and chipotle sauce on brioche.",
    description:
      "Crispy chicken on a brioche bun topped with chipotle sauce, lettuce and tomato.",
    image: require('../../assets/images/menu/chipotle-chicken-sandwich.webp'),
  },
  {
    id: "chicken-deluxe",
    category: 'sandwiches',
    name: "Chicken Deluxe",
    short: "Fried chicken and American cheese on brioche.",
    description:
      "Fried chicken, American cheese, mayo, lettuce and tomato on a brioche bun.",
    image: require('../../assets/images/menu/chicken-deluxe.webp'),
  },

  // Fries N Munchies
  {
    id: "waffle-fries",
    category: 'fries',
    name: "Waffle Fries",
    description:
      "Golden waffle fries. Order a small or a large.",
    image: require('../../assets/images/menu/client-waffle-fries.webp'),
  },
  {
    id: "cheese-fries",
    category: 'fries',
    name: "Cheese Fries",
    description:
      "Golden fries topped with melted cheddar cheese.",
    image: require('../../assets/images/menu/client-cheese-fries.webp'),
  },
  {
    id: "battered-onion-rings",
    category: 'fries',
    name: "Battered Onion Rings",
    short: "Crispy and golden-battered.",
    description:
      "Crispy, golden-battered onion rings, perfectly seasoned for a delightful crunch.",
    image: require('../../assets/images/menu/client-battered-onion-rings.webp'),
  },
  {
    id: "buffalo-ranch-loaded-waffle-fries",
    category: 'fries',
    name: "Buffalo Ranch Loaded Waffle Fries",
    short: "With crispy chicken, buffalo sauce and ranch.",
    description:
      "Waffle fries loaded up with crispy chicken, buffalo sauce and ranch.",
    image: require('../../assets/images/menu/client-buffalo-ranch-loaded-waffle-fries.webp'),
  },
  {
    id: "chipotle-loaded-waffle-fries",
    category: 'fries',
    name: "Chipotle Loaded Waffle Fries",
    short: "With crispy chicken, chipotle sauce and ranch.",
    description:
      "Waffle fries loaded up with crispy chicken, chipotle sauce and ranch.",
    image: null,
  },
  {
    id: "hot-honey-loaded-waffle-fries",
    category: 'fries',
    name: "Hot Honey Loaded Waffle Fries",
    short: "With crispy chicken, hot honey and ranch.",
    description:
      "Waffle fries loaded up with crispy chicken, hot honey and ranch.",
    image: null,
  },
  {
    id: "sweet-potato-fries",
    category: 'fries',
    name: "Sweet Potato Fries",
    description:
      "Sweet potato fries. Order a small or a large.",
    image: require('../../assets/images/menu/sweet-potato-fries.webp'),
  },
  {
    id: "bbq-loaded-waffle-fries",
    category: 'fries',
    name: "BBQ Loaded Waffle Fries",
    short: "With crispy chicken, pineapple BBQ and ranch.",
    description:
      "Waffle fries loaded up with crispy chicken, pineapple BBQ sauce and ranch.",
    image: require('../../assets/images/menu/bbq-loaded-waffle-fries.webp'),
  },

  // Desserts N Shakes
  {
    id: "milkshake",
    category: 'desserts',
    name: "Milkshake",
    short: "Reese's, Oreo Blast, vanilla and more.",
    description:
      "Shake it up with one of our fan-favorite milkshakes. Choose from flavors like Reese's, Fruity Pebbles, Oreo Blast and Cinnamon Toast Crunch, or keep it classic with Hershey's Chocolate, Vanilla or Strawberry Shortcake.",
    image: require('../../assets/images/menu/milkshake.webp'),
  },
  {
    id: "fried-oreos",
    category: 'desserts',
    name: "Fried Oreos",
    short: "Battered, fried and dusted with powdered sugar.",
    description:
      "Golden, crispy battered Oreos dusted with powdered sugar, offering a delightful blend of crunch and sweetness.",
    image: require('../../assets/images/menu/fried-oreos.webp'),
  },
  {
    id: "funnel-cake-fries-15",
    category: 'desserts',
    name: "Funnel Cake Fries (15)",
    short: "Fifteen, dusted with powdered sugar.",
    description:
      "Fifteen crispy funnel cake fries, lightly dusted with powdered sugar for a sweet, crunchy treat.",
    image: require('../../assets/images/menu/funnel-cake-fries.webp'),
  },

  // Beverages
  {
    id: "soda",
    category: 'drinks',
    name: "Soda",
    short: "Fountain, can or bottle.",
    description:
      "Fountain, can or bottle. The range covers Pepsi and Diet Pepsi, Orange Crush, Ginger Ale, Mountain Dew Baja Blast, Brisk Iced Tea, Country Time lemonade and Sunny D Fruit Punch, and varies by format.",
    image: require('../../assets/images/menu/bottled-soda.webp'),
  },
  {
    id: "gatorade",
    category: 'drinks',
    name: "Gatorade",
    short: "Thirst quencher, no caffeine.",
    description:
      "A crisp, satisfying taste to quench thirst and energize without caffeine.",
    image: require('../../assets/images/menu/gatorade.webp'),
  },
  {
    id: "bottled-water",
    category: 'drinks',
    name: "Bottled Water",
    description:
      "Pure and refreshing bottled water.",
    image: require('../../assets/images/menu/client-bottled-water.webp'),
  },

  // Extras
  {
    id: "ranch-cup",
    category: 'extras',
    name: "Ranch Cup",
    short: "A side of ATL Wing Spot ranch.",
    description:
      "Every hero needs a sidekick. Our ATL Wing Spot ranch is the perfect addition to any wing or munchie order.",
    image: require('../../assets/images/menu/client-ranch-cup.webp'),
  },
  {
    id: "blue-cheese-cup",
    category: 'extras',
    name: "Blue Cheese Cup",
    description:
      "A cup of blue cheese dip.",
    image: require('../../assets/images/menu/client-blue-cheese-cup.webp'),
  },
  {
    id: "extra-sauce-cup",
    category: 'extras',
    name: "Extra Sauce Cup",
    short: "A side of your favorite sauce.",
    description:
      "Add a side cup of your favorite sauce, from right across the sauce board.",
    image: require('../../assets/images/menu/client-extra-sauce-cup.webp'),
  },
  {
    id: "cheese-sauce-cup",
    category: 'extras',
    name: "Cheese Sauce Cup",
    description:
      "A cup of nacho cheese sauce.",
    image: require('../../assets/images/menu/cheese-sauce-cup.webp'),
  },
  {
    id: "celery",
    category: 'extras',
    name: "Celery",
    short: "Crisp, fresh-cut stalks.",
    description:
      "Crisp celery stalks, freshly cut and ready as a refreshing side or snack.",
    image: require('../../assets/images/menu/celery.webp'),
  },
]
