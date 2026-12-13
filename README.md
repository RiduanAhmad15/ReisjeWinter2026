# ReisjeWinter2026

A phone-friendly travel app for the RIDZQ family trip, Winter Europe, 16–31 December 2026:
Frankfurt → Cologne → Utrecht → Brussels (Ghent day trip) → Amsterdam → Groningen → Leiden → Amsterdam.

## What's new in v2.5
- **Darker blue theme** for the main screens (cards stay white for easy reading).
- **City guides as a 3 × 3 grid** of bold buttons at the top of Places and Days (Vienna, Munich, Frankfurt, Cologne, Utrecht, Amsterdam, Groningen, Brussel, Ghent) with a full-width 📸 Photos button. Den Haag was taken off the grid; its guide still opens from `#guide/denhaag`.

## What was new in v2.4
- **Travel cards grouped Country › City › Places:** Germany, Netherlands, Belgium and ⚽ Soccer stadiums (by country). Everything starts collapsed; tap to open. Expand all / Collapse all, search, and day links open straight to that city.
- **Munich** deck (8 cards) and the Allianz Arena stadium card: 91 cards in total.
- **Better cards:** bigger photo, card number (1/8), ☆ My picks (saved on the phone, with a My picks filter) and an “On your plan” date when the place is in your itinerary.
- **88 phrases each in Dutch and German** in 11 topics (basics, trains, food & halal, hotel, emergency, Christmas…), with search and Flip all. Phrases live in `public/data/phrases.js`.

## What was new in v2.3
- **🃏 Travel cards:** 15 swipeable decks with 82 quick cards (photo, what it is, best time, tip, Map / Go buttons) for Frankfurt, Cologne, Bonn, Aachen, Utrecht, Brussels, Ghent, Amsterdam, Groningen, Eindhoven, Den Haag, Delft, Rotterdam, Maastricht (new) and **soccer stadiums** (Ajax, Feyenoord, PSV, 1. FC Köln, Eintracht Frankfurt, Dortmund, Anderlecht, FC Utrecht). Header link **🃏 Cards**, a link on Places, and a link on each day.
- **🗣️ Phrase cards:** 18 basic tourist phrases each in Dutch and German (including “Is this halal?” and “Without pork, please”). Tap to flip, 🔊 to hear it.
- **Weather:** Frankfurt and London added to the Weather tab.
- Edit cards in `public/data/cards.js`.

## What was new in v2.2
- **🧭 City guides** for 10 cities: Vienna, Munich, Frankfurt, Cologne, Utrecht, Amsterdam, Den Haag, Groningen, Brussel and Ghent. Small numbered buttons sit at the top of Days and Places, and there is a City guides link in the header. Each guide shows:
  - the **next 3 days' weather** at the top (Open-Meteo, fetched in advance for all 10 cities and refreshed hourly)
  - **hidden gems & local secrets**, with Map and Go buttons
  - the city's main sights
  - **halal food and kebab places near the sights**
- **📸 Photo gallery:** add photos (several at once) with city, date, spot and caption; filter by city; open a photo to share, save, edit or delete it. Photos are resized and kept privately on the phone (IndexedDB).
- **Works offline:** the app and all place, guide and halal data are saved on the phone after the first visit.
- Munich added (guide + 5 halal places).

## What was new in v2.1
- **My stops & notes on every day:** in any day, tap **➕ Add my stop** to put your own stop into the timeline (time, what, where, note, optional link to a place card). Your stops slot in by time and are highlighted in yellow, with Map, Directions and Edit buttons. Each day also has a **📝 My notes** box.
- **Add to my day** from any place card (pick the day and time).
- **Share this day** sends the day's plan plus your stops and notes as text; on the Days screen, **Share all my notes**, **Copy backup code** and **Paste code** move your notes to another phone.
- Days with your notes show a 📝 badge. Everything is saved on the phone.

## What was new in v2.0
- **Itinerary squeezes:** Aachen & Monschau Christmas day trip (19 Dec), Den Haag day trip with Scheveningen sunset (21 Dec), Christmas Day in Delft (25 Dec), café stop in Zwolle on the way to Groningen (26 Dec), plus Sablon (22 Dec), Winter Paradise at RAI (27 Dec) and Reguliersgracht's seven bridges (29 Dec).
- **More places:** 140 cards — new Cologne (Groß St. Martin, KölnTriangle, Chocolate Museum, Rheinauhafen), Amsterdam (A'DAM Lookout, free ferry & Eye, Reguliersgracht, Nieuwmarkt, Winter Paradise), Brussels (Sablon, Place Poelaert, Atomium, Cinquantenaire, comic murals), Aachen, Monschau, Delft's Oostpoort, and optional Bonn, Rotterdam, Eindhoven, Amersfoort and Vienna.
- **History tab:** 13 city histories with timelines and their place cards.
- **Halal tab:** 42 halal / halal-friendly places across 16 cities, with tips.
- **Weather tab:** live weather and snow check (Open-Meteo) for Amsterdam, Leiden, Utrecht, Groningen, Brussels, Ghent, Cologne and Vienna, plus the winter notes.
- **New look:** snowy white with pastel country colours (Netherlands orange, Germany red, Belgium yellow) and a compact navigation bar.

## Tabs
- **Days**: one card per day; tap for the full timeline, linked place cards, tonight's hotel, the train for that day and the city's winter notes.
- **Places**: 140 place cards (117 on the plan or scenic extras + 23 optional) with a small reference photo (loaded from Wikipedia), what it is, where it is, how to get there from the hotel, what to do, a tip, and Map / Directions buttons. Filter by city or search.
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
- `history.js` – city histories
- `halal.js` – halal food listings

Push to `main` and the site redeploys automatically.

## Deploy
Cloudflare Workers (static assets). The GitHub Action in `.github/workflows/deploy.yml` deploys on every push to `main`.
It needs one repository secret: `CLOUDFLARE_API_TOKEN`. The account ID is in `wrangler.toml`.

Event dates were checked in early December 2026; opening hours over Christmas change, so check on the day.
