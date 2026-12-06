# ReisjeWinter2026

A phone-friendly travel app for the RIDZQ family trip, Winter Europe, 16–31 December 2026:
Frankfurt → Cologne → Utrecht → Brussels (Ghent day trip) → Amsterdam → Groningen → Leiden → Amsterdam.

## Tabs
- **Days**: one card per day; tap for the full timeline, linked place cards, tonight's hotel, the train for that day and the city's winter notes.
- **Places**: 99 place cards (81 on the plan + 18 optional) with a small reference photo (loaded from Wikipedia), what it is, where it is, how to get there from the hotel, what to do, a tip, and Map / Directions buttons. Filter by city or search.
- **Walks**: a suggested walking route for each area (all compact, a few km), with an embedded Google map of the route, numbered stops, distances and walking times, step-by-step links between stops, and an “Open walking route in Google Maps” button. Each day links to its walk. Edit routes in `public/data/walks.js`.
- **Optional extras**: Den Haag, Delft, Zwolle, Gouda and Zaanse Schans place cards and walks, each with the day it could fit (Places → ⭐ Optional extras, and Walks → Optional day trips).
- **Stay**: the 7 hotels plus the DeVink visit in Leiden, with dates, address, check-in times, nearest station and how to arrive. A notes box per stay (booking ref etc.) is saved on the phone.
- **Transport**: every big move (flights, trains). Tap **Update** to fill in the real times, stations, platform and train number. Updates are saved on the phone; **Share all as text** sends them to the family chat, and **Move my updates** copies them to another phone.
- **Winter**: Christmas markets, light festivals, ice rinks and seasonal tips, city by city.

## Changing the content
Everything lives in `public/data/`:
- `trip.js` – the day plan
- `places.js` – place cards
- `stays.js` – hotels
- `transport.js` – planned journeys (edit here to update the plan for everyone)
- `winter.js` – winter notes
- `walks.js` – walking routes

Push to `main` and the site redeploys automatically.

## Deploy
Cloudflare Workers (static assets). The GitHub Action in `.github/workflows/deploy.yml` deploys on every push to `main`.
It needs one repository secret: `CLOUDFLARE_API_TOKEN`. The account ID is in `wrangler.toml`.

Event dates were checked in early December 2026; opening hours over Christmas change, so check on the day.
