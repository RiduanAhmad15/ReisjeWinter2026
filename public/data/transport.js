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
  L('utr-bru', '2026-12-22', '🚄', 'Utrecht', 'Brussels', '10:00', '13:00', 'Utrecht Centraal', 'Brussel-Zuid / Bruxelles-Midi',
    'Usually changes at Rotterdam Centraal (or Amsterdam) onto the Eurocity Direct or Eurostar to Brussels. Get off at Brussels-Midi for the hotel.'),
  L('bru-ghe', '2026-12-23', '🚆', 'Brussels', 'Ghent', '08:30', '09:10', 'Brussel-Zuid / Bruxelles-Midi', 'Gent-Sint-Pieters',
    'Frequent IC trains, about 35 minutes. Then tram 1 to Korenmarkt.'),
  L('ghe-bru', '2026-12-23', '🚆', 'Ghent', 'Brussels', '18:00', '18:40', 'Gent-Sint-Pieters', 'Brussel-Zuid / Bruxelles-Midi',
    'Tram 1 back to Gent-Sint-Pieters first (about 15 minutes).'),
  L('bru-ams', '2026-12-24', '🚄', 'Brussels', 'Amsterdam', '11:30', '15:10', 'Brussel-Zuid / Bruxelles-Midi', 'Amsterdam Centraal',
    'Eurocity Direct or Eurostar. Christmas Eve: book seats and arrive early.'),
  L('ams-sch', '2026-12-26', '🚆', 'Amsterdam', 'Schiphol and back', '09:00', '10:30', 'Amsterdam Zuid', 'Schiphol Airport',
    'Store the main luggage at Schiphol, then train back to Amsterdam Centraal.'),
  L('ams-gro', '2026-12-26', '🚆', 'Amsterdam', 'Groningen', '12:00', '15:00', 'Amsterdam Centraal', 'Groningen',
    'Intercity, usually with a change at Zwolle or Amersfoort; about 2 hours 15 minutes. 26 Dec is a public holiday in the Netherlands: check the NS app.'),
  L('gro-ams', '2026-12-27', '🚆', 'Groningen', 'Amsterdam', '13:00', '15:30', 'Groningen', 'Amsterdam Centraal', ''),
  L('ams-lei-27', '2026-12-27', '🚆', 'Amsterdam', 'Leiden', '16:00', '16:40', 'Amsterdam Centraal', 'Leiden Centraal',
    'Intercity about 35 minutes (also direct from Amsterdam Zuid).'),
  L('lei-ams-27', '2026-12-27', '🚆', 'Leiden', 'Amsterdam', '17:10', '17:50', 'Leiden Centraal', 'Amsterdam Zuid / RAI',
    'For nhow RAI, a train to Amsterdam Zuid or RAI is closer than Centraal.'),
  L('ams-lei-28', '2026-12-28', '🚆', 'Amsterdam', 'Leiden', '12:30', '13:00', 'Amsterdam Zuid', 'Leiden Centraal', ''),
  L('lei-ams-28', '2026-12-28', '🚆', 'Leiden', 'Amsterdam', '18:00', '18:40', 'Leiden Centraal', 'Amsterdam Centraal / Zuid', ''),
  L('ams-sch-30', '2026-12-30', '🚆', 'Amsterdam', 'Schiphol', '09:00', '09:15', 'Amsterdam RAI', 'Schiphol Airport',
    'Then collect luggage at Baggage Storage (10:00) and check in (11:00).'),
  L('flight-home', '2026-12-30', '✈️', 'Amsterdam', 'Singapore', '', '31 Dec', 'Schiphol Airport', 'Changi Airport',
    'Afternoon departure. Add the flight number and gate.')
];
