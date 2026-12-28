# ATL Wing Spot — mobile app (first draft)

React Native + Expo (SDK 58) + Expo Router + TypeScript. Runs in **Expo Go** on iPhone;
no native build is needed.

Three tabs:

| Tab | What it does |
| --- | --- |
| **Home** | Logo, brand facts, food photo, **Order Now** and **View Menu**, your saved location, and favorite dishes that link into the menu. |
| **Menu** | All 45 dishes in 12 categories, with category chips that jump to each section. Big photo and one line per dish; tap a dish for the full description. |
| **Order** | Every location on one page. Enter a **town or ZIP code** to see the closest ones with approximate distance. Tap a location for hours, **Order Now** (opens that location's Snackpass link in Safari), **Directions** (Apple Maps on iOS) and **Call**. The location you order from is saved and shown first next time. |

Not included: login, accounts, checkout, payments, loyalty, push notifications, backend.

---

## Preview on your iPhone (Windows PowerShell)

### One-time setup

1. Install **Node.js 22 LTS** from https://nodejs.org (accept the defaults), then open a **new** PowerShell window.
2. On the iPhone, install **Expo Go** from the App Store. It must support **SDK 58**
   (update Expo Go if it says the project is incompatible).
3. Clone the repo and install dependencies:

```powershell
git clone https://github.com/Bellmorewebdesign/ATLWingSpotApp.git
```

```powershell
cd ATLWingSpotApp
```

```powershell
npm ci
```

If PowerShell says *"running scripts is disabled on this system"* when you run `npm` or `npx`, run this once and try again:

```powershell
Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned
```

### Start the app (same Wi-Fi)

Your PC and iPhone must be on the **same Wi-Fi network**.

```powershell
npx expo start
```

A QR code appears in the terminal. Open the iPhone **Camera** app, point it at the QR code, and tap the banner to open it in Expo Go.
If Windows Firewall asks whether Node.js may use the network, allow it on **Private networks**.

### Tunnel fallback (different networks, guest Wi-Fi, or the QR code times out)

```powershell
npx expo start --tunnel
```

The first time, Expo may ask to install `@expo/ngrok`; answer **Y**. Then scan the new QR code. Tunnel mode is slower but works across networks.

### If something looks stale

```powershell
npx expo start --clear
```

### Checks

```powershell
npx tsc --noEmit
```

```powershell
npx expo install --check
```

```powershell
npx expo-doctor
```

---

## Project layout

```
src/
  app/                        Expo Router routes (each file is a screen)
    _layout.tsx               fonts, splash, safe area, saved-location provider
    (tabs)/_layout.tsx        the three bottom tabs
    (tabs)/(home)/index.tsx   Home
    (tabs)/menu/index.tsx     Menu
    (tabs)/order/index.tsx    Order: search, location cards
  data/
    brand.ts                  ordering URL, tagline, facts, featured dishes
    menu.ts                   menu categories + items
    locations.ts              shops, coming-soon cities, states, order links
    places.json               US towns and ZIP codes (generated, see below)
  components/                 Button, LocationCard, HoursList, MenuItemRow
  lib/                        links (maps/phone), search, nearest (town/ZIP distance), saved location (AsyncStorage)
  theme/                      colours, fonts, spacing, header style
assets/images/                logo + food photos (from the website)
```

## Where the content came from

Everything is copied from the website repository `Bellmorewebdesign/ATLwingSpot`. Nothing was invented.

| App file | Website source |
| --- | --- |
| `src/data/menu.ts` | `app/src/data/menu.js` (built from `menu-items.json`) |
| `src/data/locations.ts` | `app/src/data/locations.js` (`LOCATIONS`, `COMING_SOON`, `STATES`), cross-checked against the published `locations/index.html` |
| `src/data/brand.ts` | `app/src/data/site.js` (`ORDER_URL`, social links), `components/Hero.jsx` (tagline, facts), `components/CraveTrack.jsx` (featured dish copy), `ATL-Wing-Spot-Opus-Redesign-Pack/03_VERIFIED_FACTS.json` (price note) |
| `src/data/places.json` | Not from the website. Public US ZIP data, built by `scripts/build-places.mjs` (sources listed there) |
| `src/theme/index.ts` | `app/src/styles/tokens.css` (brand cyan `#29c1db`, orange `#f47c20`, cream) |
| `assets/images/brand/logo.png` | `app/public/assets/brand/atl-wing-spot-logo.png` |
| `assets/images/menu/*`, `assets/images/food/*` | `app/public/assets/menu/*`, `app/public/assets/food/*`, resized to WebP for the phone |
| `assets/icon.png`, `adaptive-icon.png`, `favicon.png`, `splash-icon.png` | The official logo, `app/public/assets/brand/atl-wing-spot-logo.png`, centered; icon background is white |
| Fonts | Anton + Manrope (the website's fonts), from the `@expo-google-fonts` packages |

## Updating content

- **Ordering links.** Each location has its own Snackpass link (supplied by ATL Wing Spot,
  December 2026) in `src/data/locations.ts`, as `order: { url: '…', scope: 'shop' }`.
  Nutley does not have one yet, so it uses ATL's main Snackpass page
  (`scope: 'brand'`) and its card on the Order page asks the customer to select Nutley there.
  When Nutley's link arrives, set it like the others. Set `order: null` to show
  ordering as unavailable.
- **Phones and hours.** Set `phone: null` to hide the Call button. Set `hours: null` to show "Hours not listed". Hours keep the website's format (`'Sun–Thu 10:30am–midnight · Fri–Sat 10:30am–1am'`); the app shows them as rows such as "Sun - Thu   10:30 AM - 12 AM".
- **Menu.** Edit `src/data/menu.ts`. There is no price field: the website doesn't publish prices. `description` is the
  website's text; `short` is the one line on the card, condensed from it.
- **New locations.** Add the shop to `src/data/locations.ts`. The town/ZIP search picks it up from its ZIP code.

## How "closest" works

The search runs on the phone, with no server, and never asks for the customer's GPS position. Distances are straight
lines between the middle of the customer's town or ZIP and the middle of the shop's ZIP, so they are shown as
"About 3 miles". They are not driving distances.
