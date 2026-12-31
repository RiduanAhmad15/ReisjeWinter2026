// The Story tab: the journey so far, told chapter by chapter. Add a chapter as each day is done.
// scene = drawing in story-art.js · dates = the days the chapter covers (a chapter shows once its last day is ticked as done)
export const STORY_INTRO = {
  title: 'A Winter Tale of the RIDZQ Travellers',
  lead: 'Sixteen days, four countries and a great many trains. This is our winter journey across Germany, the Netherlands, Belgium and a little of France, written as it happened.'
};

export const CHAPTERS = [
  { towns: ['Frankfurt','Mainz'], scene: 'frankfurt', dates: ['2026-12-16', '2026-12-17'], title: 'The Night Flight & the Lock Bridge',
    text: [
      'It began, as the best journeys do, at night. We left Singapore on SQ330 and woke to a grey German morning, landing at Frankfurt just before eleven.',
      'There was no time to sleep it off. Bags dropped at the hotel, we took the train to Mainz for its cathedral and Christmas market and a late lunch of Korean chicken. Back in Frankfurt we wandered the Zeil, the Römerberg stalls and the river, and ended on the Eiserner Steg, the bridge heavy with lovers’ padlocks.'
    ] },
  { towns: ['Frankfurt','Köln'], scene: 'koln', dates: ['2026-12-18'], title: 'A Run by the Main, a Cathedral by the Rhine',
    text: [
      'Morning started with a run along the river Main, past the Museum Embankment, the Römer, the old city tower and the glass towers of the banks, finishing at the station for breakfast.',
      'We stopped at the Camii mosque, bought halal pizza for the road and boarded the ICE to Cologne. By afternoon the twin spires of the Kölner Dom stood over us, the Hohenzollern Bridge glittered with its own locks, and the Christmas markets glowed into the night.'
    ] },
  { towns: ['Bonn','Koblenz'], scene: 'koblenz', dates: ['2026-12-19'], title: 'Beethoven, Haribo & a Cable Car over the Rhine',
    text: [
      'We were out of Köln by twenty past seven. Bonn gave us breakfast at a bakery, Beethoven on his plinth and, at the Old Town Hall, couples stepping out newly married. There were bargains at TK Maxx, sweets at the Haribo store and lunch at a fish place.',
      'Then on to Koblenz, where a cable car carried us high over the Rhine to the fortress of Ehrenbreitstein. From the top we could see the rivers meet. We walked the old town, took the train home and finished the day, as travellers must, with laundry.'
    ] },
  { towns: ['Utrecht','Schiphol','Leiden'], scene: 'welcome', dates: ['2026-12-20'], title: 'A Surprise at Schiphol',
    text: [
      'We said goodbye to Germany and rolled into Utrecht by lunchtime. At half past two came the best moment of the trip so far: a surprise welcome at Schiphol.',
      'Together at last, we went to Leiden and De Vink for an early dinner, then strolled through the Leiden Christmas market under the canal lights before heading back to Utrecht.'
    ] },
  { towns: ['Utrecht','Leiden','Delft'], scene: 'delft', dates: ['2026-12-21'], title: 'Domes, Towers & a Thai Supper',
    text: [
      'Breakfast at seven, then two slow hours in Utrecht’s old town. By half past one we were in Leiden again at De Vink, and by half past two in Delft.',
      'We visited the Sultan Ahmet Mosque, wandered the old town and its canals, stopped for coffee at Illy and ate at The Best Thai Food. The evening ended back in Utrecht with shopping at Hoog Catharijne.'
    ] },
  { towns: ['Rotterdam','Brussels','Lille'], scene: 'brussels', dates: ['2026-12-22'], title: 'Three Countries in a Day',
    text: [
      'We left Utrecht after coffee at Java and travelled by way of Rotterdam to Brussels. Lunch was fries by the Grand-Place, with its gilded guild houses, then a wander through the Winter Wonders market.',
      'Not content with one country, we caught a train to Lille in France for its Christmas market, dinner at Krousty Bowl and shopping at Westfield. Then back to Brussels to sleep.'
    ] },
  { towns: ['Dinant','Gent','Brussels'], scene: 'dinant', dates: ['2026-12-23'], title: 'The Town Beneath the Cliff',
    text: [
      'An early start and a delayed two-hour train brought us to Dinant, the little town on the Meuse that sits beneath its cliff and citadel. We explored and had lunch there.',
      'By three we were in Gent, taking the tram from Sint-Pieters into a centre of spires and gabled houses, with time for shopping and coffee. That evening, back in Brussels, we saw the Winter Wonders lights, the Galeries Royales Saint-Hubert and the gardens of the Royal Palace, and were home by ten.'
    ] },
  { towns: ['Brussels','Amsterdam'], scene: 'amsterdam', dates: ['2026-12-24', '2026-12-25'], title: 'Christmas in Amsterdam',
    text: [
      'On Christmas Eve we ran past the Royal Palace and the park in Brussels one last time, checked out before noon and took the train north to Amsterdam. That evening we went to the Rijksmuseum and the Christmas market on Museumplein.',
      'Christmas Day was slow and gentle. We had a late start, lunch at Centraal and a walk through the quiet holiday streets, then rested at the hotel before an afternoon stroll around Amsterdam Zuid.'
    ] },
  { towns: ['Amsterdam','Groningen'], scene: 'groningen', dates: ['2026-12-26'], title: 'A Farewell & a Ferris Wheel',
    text: [
      'The day began with goodbyes, as we saw our first group of loved ones off to the airport. After coffee at Laundryboy in Zuid, we took the long train north to Groningen.',
      'We met at the Grote Markt and checked in at The Market Hotel. After an Indonesian dinner at Dapoer Djamber we explored the winter market, rode the Ferris wheel above the rooftops and finished at the Forum.'
    ] },
  { towns: ['Groningen','Zwolle','Leiden','Amsterdam'], scene: 'zwolle', dates: ['2026-12-27'], title: 'The Gate at Zwolle',
    text: [
      'After breakfast and a last morning walk through Groningen, we checked out at eleven and broke the journey south at Zwolle. There we explored the old Hanseatic town and had lunch at House of Kopi, a taste of Indonesia.',
      'By half past four we were back at De Vink in Leiden, and by half past six we had checked in at nhow RAI in Amsterdam for the final chapter.'
    ] },
  { towns: ['Amsterdam', 'Zandvoort'], scene: 'zandvoort', dates: ['2026-12-28'], title: 'Sea Wind, a Silent Circuit & the Lights of Museumplein',
    text: [
      'After breakfast at Doner Company we took the train to Zandvoort and walked the beach in a cold, fierce North Sea wind. Behind the dunes lay Circuit Zandvoort, home of the Dutch Grand Prix, quiet now after its final Formula 1 race that August.',
      'Back in the city there was halal pizza at Centraal, then a visit to the Johan Cruijff ArenA and its gift shops. After dinner at Eazie and coffee at Lebkov & Sons we went back to Museumplein for the Moco garden and the ice rink, and the night ended at the RAI winter festival, right by our hotel.'
    ] },
  { towns: ['Amsterdam', 'Schiphol'], scene: 'books', dates: ['2026-12-29'], title: 'Two Farewells & a Hunt for Books',
    text: [
      'The day began with a goodbye at Schiphol. Our eldest, who had lived here for five months on exchange, flew home first. Then we took the train to the Bloemenmarkt on the Singel. It was open, but winter had left it short of flowers and the shops were still shut, so we found coffee and went hunting for bookshops. The Dutch books were decorated to another level, far beyond their English editions. At Van Stapele there was no queue for once, and the kids loved the cookies.',
      'After a rest at lunch, Poyito served some of the best chicken of the trip, in portions far too big for the three of us left. A quick metro ride took us into town for souvenirs: HEMA, pindakaas and the Gen Z stores. In the evening we went back to Schiphol to see our second daughter off on her late flight home via Doha, then had a quiet café supper at nhow and an early night.'
    ] },
  { towns: ['Amsterdam', 'Schiphol'], scene: 'rain', dates: ['2026-12-30'], title: 'Rain, a Ship’s Graveyard & the Last Bookmark',
    text: [
      'Our last morning greeted us with heavy rain. We checked out early, ran for the train and arrived at Schiphol drenched. On the way I read one of the five books bought on this trip, a family tradition, and learned that Schiphol may mean “ship hole”, from the ships said to have been lost here when this land was still a great lake.',
      'There was time for last-minute shopping, more pindakaas and some bookmarks to keep the stories in. And so, fifteen days after it began, our winter journey across Europe came to an end.'
    ] },
  { towns: ['Singapore'], scene: 'home', dates: ['2026-12-31'], title: 'Homeward, Through the Bumps',
    text: [
      'The last leg was a bumpy one, with turbulence much of the way, but we enjoyed it all the same. Around us were many fellow passengers who were also coming home for the new year.',
      'We touched down in Singapore half an hour early, before six in the morning, into the warm air of home on the last day of the year. Fifteen days, four countries, two farewells, five new books and more trains than we could count: the winter tale was complete.'
    ] }
];
