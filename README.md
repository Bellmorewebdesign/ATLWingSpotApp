# ATL Wing Spot — mobile app (first draft)

React Native + Expo (SDK 58) + Expo Router + TypeScript. Runs in **Expo Go** on iPhone;
no native build is needed.

Four tabs:

| Tab | What it does |
| --- | --- |
| **Home** | Logo, brand facts, food photo, **Order Now** and **Find a Location**, your saved location, a dish carousel that links into the menu. |
| **Menu** | All 45 dishes in 12 categories, with category chips that jump to each section. |
| **Locations** | Type any US town, city or ZIP code and the closest shops come up first, with distances (works offline; see `scripts/build-places.mjs`). A state like "NJ" lists that state's shops, and shop names, streets and areas like "Long Island" still match. Otherwise shops are grouped by state. Each shop has a detail screen with **Directions** (Apple Maps on iOS) and a **Call** button, shown only when the shop has a phone number. |
| **Order** | Choose a location (saved on the phone), then **Order on Snackpass** opens that shop's own Snackpass ordering page. If a shop has no link, ordering shows as unavailable. |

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
    (tabs)/_layout.tsx        the four bottom tabs
    (tabs)/(home)/index.tsx   Home
    (tabs)/menu/index.tsx     Menu
    (tabs)/locations/         list + [id] detail
    (tabs)/order/             Order + choose (location picker sheet)
  data/
    brand.ts                  ordering URL, tagline, facts, featured dishes
    menu.ts                   menu categories + items
    locations.ts              shops, coming-soon cities, states, order links
    places.ts                 GENERATED: US ZIP and town coordinates for the location search
  components/                 Button, LocationRow, LocationList, MenuItemRow
  lib/                        links (maps/phone), search + places (nearest shops), saved location (AsyncStorage)
scripts/build-places.mjs      regenerates src/data/places.ts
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
| `src/theme/index.ts` | `app/src/styles/tokens.css` (brand cyan `#29c1db`, orange `#f47c20`, cream) |
| `assets/images/brand/logo.png` | `app/public/assets/brand/atl-wing-spot-logo.png` |
| `assets/images/menu/*`, `assets/images/food/*` | `app/public/assets/menu/*`, `app/public/assets/food/*`, resized to WebP for the phone |
| `assets/icon.png` | `app/public/assets/brand/atl-favicon.png` (scaled up from 512 px) |
| Fonts | Anton + Manrope (the website's fonts), from the `@expo-google-fonts` packages |

## Updating content

- **Ordering links.** Each shop's `orderUrl` in `src/data/locations.ts` is its own Snackpass
  page, from ATL's "Snackpass Ordering Links" sheet (December 2026). Nutley isn't on that sheet,
  so it opens ATL's main Snackpass page (`https://order.snackpass.co/atlwingspot`) until its link
  is added. Set `orderUrl: null` to show ordering as unavailable.
- **Location search data.** `src/data/places.ts` is generated. After adding or moving a shop,
  download the public-domain ZIP file named at the top of `scripts/build-places.mjs` and run
  `node scripts/build-places.mjs <path to all_us_zipcodes.csv>` so distances include the new shop.
- **Phones and hours.** Set `phone: null` to hide the Call button. Set `hours: null` to show "Hours not listed".
- **Menu.** Edit `src/data/menu.ts`. There is no price field: the website doesn't publish prices.
