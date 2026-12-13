// Major transport changes. These are the planned times from the itinerary; edit them in the app
// (they are saved on your phone) or change them here so everyone gets the update.
// Fields: id, date, mode, from, to, depart, arrive, fromStation, toStation, platform, ref, notes
const L = (id, date, mode, from, to, depart, arrive, fromStation, toStation, notes) =>
  ({ id, date, mode, from, to, depart, arrive, fromStation, toStation, platform: '', ref: '', notes });

export const LEGS = [
  L('flight-out', '2026-12-16', '✈️', 'Singapore', 'Frankfurt', '', '09:20 (17 Dec)', 'Changi Airport', 'Frankfurt Airport T1',
    'SQ330. Be at the airport by 23:45.'),
  L('fra-hotel', '2026-12-17', '🚆', 'Frankfurt Airport', 'Frankfurt Hbf', '', '', 'Flughafen Regionalbahnhof', 'Frankfurt (Main) Hbf',
    'S-Bahn S8 or S9, about 12 minutes; then walk about 8 minutes to the hotel.'),
  L('ffm-cgn', '2026-12-18', '🚄', 'Frankfurt', 'Cologne', '12:00', '14:00', 'Frankfurt (Main) Hbf', 'Köln Hbf',
    'ICE; fastest trains take about 1 hour 5 minutes, others longer. Check the DB Navigator app for the platform.'),
  L('cgn-utr', '2026-12-20', '🚄', 'Cologne', 'Utrecht', '11:00', '14:00', 'Köln Hbf', 'Utrecht Centraal',
    'Direct ICE International trains take about 2 hours; otherwise change at Arnhem or Duisburg.'),
  L('cgn-bonn', '2026-12-19', '🚆', 'Cologne', 'Bonn', '09:55', '10:20', 'Köln Hbf', 'Bonn Hbf',
    'RE5, RB26 or RB48, about 20–30 minutes, several per hour. Use a VRS 24-hour ticket for 5 people at the Köln ↔ Bonn fare level (the KölnCard does not cover Bonn).'),
  L('bonn-cgn', '2026-12-19', '🚆', 'Bonn', 'Cologne', '14:00', '14:30', 'Bonn Hbf', 'Köln Hbf', 'Same ticket as the morning.'),
  L('utr-dh', '2026-12-21', '🚆', 'Utrecht', 'Den Haag', '10:45', '11:25', 'Utrecht Centraal', 'Den Haag Centraal',
    'Direct Intercity, about 40 minutes.'),
  L('dh-dlf', '2026-12-21', '🚆', 'Den Haag', 'Delft', '14:45', '14:55', 'Den Haag Centraal', 'Delft',
    'Train about 10 minutes, or tram 1 from the Binnenhof area (about 30 minutes).'),
  L('dlf-utr', '2026-12-21', '🚆', 'Delft', 'Utrecht', '17:15', '18:30', 'Delft', 'Utrecht Centraal',
    'Usually one change at Den Haag HS, Rotterdam or Leiden; about 1 hour 10 minutes. For dinner in Leiden, break the trip there.'),
  L('utr-bru', '2026-12-22', '🚄', 'Utrecht', 'Brussels', '10:00', '13:00', 'Utrecht Centraal', 'Brussel-Zuid / Bruxelles-Midi',
    'Usually changes at Rotterdam Centraal (or Amsterdam) onto the Eurocity Direct or Eurostar to Brussels. Get off at Brussels-Midi for the hotel.'),
  L('bru-ghe', '2026-12-23', '🚆', 'Brussels', 'Ghent', '08:30', '09:10', 'Brussel-Zuid / Bruxelles-Midi', 'Gent-Sint-Pieters',
    'Frequent IC trains, about 35 minutes. Then tram 1 to Korenmarkt.'),
  L('ghe-bru', '2026-12-23', '🚆', 'Ghent', 'Brussels', '18:00', '18:40', 'Gent-Sint-Pieters', 'Brussel-Zuid / Bruxelles-Midi',
    'Tram 1 back to Gent-Sint-Pieters first (about 15 minutes).'),
  L('bru-ams', '2026-12-24', '🚄', 'Brussels', 'Amsterdam', '11:30', '15:10', 'Brussel-Zuid / Bruxelles-Midi', 'Amsterdam Centraal',
    'Eurocity Direct or Eurostar. Christmas Eve: book seats and arrive early.'),
  L('ams-zwo', '2026-12-26', '🚆', 'Amsterdam', 'Zwolle', '10:30', '11:45', 'Amsterdam Zuid', 'Zwolle',
    'Intercity towards Groningen/Leeuwarden via Almere and Lelystad. 26 Dec is a public holiday: check the NS app. Main luggage stays at nhow RAI.'),
  L('zwo-gro', '2026-12-26', '🚆', 'Zwolle', 'Groningen', '13:45', '14:50', 'Zwolle', 'Groningen', 'About 1 hour by Intercity.'),
  L('gro-lei', '2026-12-27', '🚆', 'Groningen', 'Leiden', '13:00', '15:40', 'Groningen', 'Leiden Centraal',
    'Usually via Zwolle and Schiphol, about 2 h 40 min. Check whether Leiden De Vink or Leiden Centraal is nearer the DeVink address.'),
  L('lei-rai-27', '2026-12-27', '🚆', 'Leiden', 'Amsterdam', '16:30', '17:05', 'Leiden Centraal', 'Amsterdam RAI',
    'Via Schiphol; Amsterdam RAI station is about 600 m from nhow. Amsterdam Zuid + metro 52 also works.'),
  L('ams-lei-28', '2026-12-28', '🚆', 'Amsterdam', 'Leiden', '12:30', '13:00', 'Amsterdam Zuid', 'Leiden Centraal', ''),
  L('lei-ams-28', '2026-12-28', '🚆', 'Leiden', 'Amsterdam', '18:00', '18:40', 'Leiden Centraal', 'Amsterdam Centraal / Zuid', ''),
  L('ams-sch-30', '2026-12-30', '🚆', 'Amsterdam', 'Schiphol', '09:00', '09:15', 'Amsterdam RAI', 'Schiphol Airport',
    'All luggage comes with you from the hotel; RAI → Schiphol is about 10 minutes.'),
  L('flight-home', '2026-12-30', '✈️', 'Amsterdam', 'Singapore', '', '31 Dec', 'Schiphol Airport', 'Changi Airport',
    'Afternoon departure. Add the flight number and gate.')
];
