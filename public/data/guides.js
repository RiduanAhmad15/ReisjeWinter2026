// City guides (v2.2): the 10 quick-pick cities, with coordinates for the 3-day forecast,
// "hidden gems & local secrets" and kebab / halal picks near the sights.
// Gem: [emoji, name, what it is, local tip, map search]
// Kebab: [name, near which sight, address, halal status]
// Collected December 2026. Opening hours change over Christmas: check before you go.
// Halal status repeats what the listing says; always confirm on the spot.

export const GUIDE_ORDER = ['vienna', 'munich', 'frankfurt', 'cologne', 'utrecht', 'amsterdam', 'groningen', 'brussels', 'ghent']; // 3 × 3 grid (Den Haag guide still at #guide/denhaag)

export const GUIDES = {
  vienna: {
    lat: 48.21, lon: 16.37, tagline: 'Imperial palaces, coffeehouses and cosy Christmas lanes.',
    gems: [
      ['🐠', 'Haus des Meeres (flak tower)', 'An aquarium and tropical house built inside a WWII anti-aircraft tower in Mariahilf.', 'Go up to the rooftop café for one of the best free-feeling views over the city. Warm inside on a freezing day.', 'Haus des Meeres Wien'],
      ['🎄', 'Spittelberg Christmas market', 'Small market in the cobbled Biedermeier lanes of the 7th district, with crafts instead of mass souvenirs.', 'Locals prefer it to the big Rathaus market. Best after dark; 5 minutes from MuseumsQuartier.', 'Spittelberg Christkindlmarkt Wien'],
      ['☕', 'Café Sperl', 'A 19th-century coffeehouse with billiard tables, marble tables and newspapers on wooden holders.', 'Calmer than Café Central, no queue. Order a Melange and apple strudel and stay as long as you like: that is the Viennese way.', 'Café Sperl Wien'],
      ['🪜', 'Strudlhofstiege', 'An elegant Art Nouveau outdoor staircase (1910) in the 9th district, made famous by a novel.', 'Lovely with fresh snow and at dusk when the lanterns are lit. Combine with Liechtenstein Palace nearby.', 'Strudlhofstiege Wien'],
      ['🚇', 'Otto Wagner pavilions, Karlsplatz', 'Two green-and-gold Jugendstil station pavilions from the old city railway.', 'Free to admire outside; the view from here to Karlskirche is a classic photo.', 'Otto Wagner Pavillon Karlsplatz'],
      ['🕯️', 'Zentralfriedhof', 'Vienna’s huge central cemetery with the graves of Beethoven, Schubert, Brahms and a Mozart memorial.', 'Atmospheric and very quiet in winter. Tram 71 or 11 from the city; group 32A is the musicians’ corner.', 'Zentralfriedhof Ehrengräber 32A']
    ],
    kebab: [
      ['Kebabhaus Operngasse', 'Naschmarkt / Karlsplatz', 'Operngasse 26, Wien', 'Long-time Naschmarkt classic; halal status not listed: ask'],
      ['Türkis Mariahilf', 'MuseumsQuartier / Mariahilfer Straße', 'Mariahilfer Straße, Wien', 'Owners Muslim; halal (alcohol served)'],
      ['Döner’ci', 'Favoriten (tram 6)', 'Quellenstraße 171, Wien', 'Halal sign displayed'],
      ['Reumannplatz area', 'Favoriten, U1 terminus', 'Reumannplatz, 1100 Wien', 'Vienna’s densest cluster of halal döner, Afghan and Syrian places']
    ]
  },
  munich: {
    lat: 48.14, lon: 11.58, tagline: 'Bavarian capital: old-town squares, palaces, markets and the Alps on clear days.',
    gems: [
      ['⛪', 'Dreifaltigkeitskirche', 'A small Baroque church with a magnificent ceiling fresco, tucked into Pacellistraße.', 'The tourist office suggests it as a quieter alternative to the crowded Asamkirche.', 'Dreifaltigkeitskirche München'],
      ['🏄', 'Eisbach wave', 'A standing river wave at the edge of the Englischer Garten where surfers ride even in winter.', 'Watch from the bridge by Haus der Kunst. Then walk on to the Monopteros hill for the snowy park view.', 'Eisbachwelle München'],
      ['🏛️', 'Justizpalast glass dome', 'The Palace of Justice by Karlsplatz has a grand stairway hall under a glass roof.', 'Locals love the morning light through the glass ceiling. Open on weekdays; you pass a security check.', 'Justizpalast München'],
      ['🐟', 'Viktualienmarkt fish roll', 'The daily food market next to Marienplatz.', 'Grabbing a Fischsemmel from Fisch Witte is part of the local Saturday routine: a safe halal-friendly snack.', 'Fisch Witte Viktualienmarkt'],
      ['🌳', 'Finanzgarten', 'A small, little-known park between the Hofgarten and the Englischer Garten.', 'Quiet path for the walk from the Residenz to the Eisbach.', 'Finanzgarten München'],
      ['🦁', 'Lions of the Residenz', 'Bronze lions with shields at the palace entrance on Residenzstraße.', 'Locals still rub the lion shields for luck as they walk past.', 'Residenz München Löwen Residenzstraße'],
      ['🗼', 'Alter Peter tower', 'The tower of St Peter’s, the oldest parish church, right by Marienplatz.', 'About 300 steps; on a clear, cold day you can see the Alps. Small fee.', 'Alter Peter München']
    ],
    kebab: [
      ['Sindbad', 'Hauptbahnhof / Karlsplatz', 'Schwanthalerstraße 2, München', 'Fully halal, no alcohol; charcoal shish kebab'],
      ['Sultan Backparadies', 'Karlsplatz (Stachus)', 'Goethestraße 40, München', 'Halal signs; fully halal, no alcohol ✅ Turkish bakery & restaurant'],
      ['Istanbul', 'Hauptbahnhof', 'Landwehrstraße 8, München', 'Halal sign; certified halal, has a prayer room ✅'],
      ['Tarboosh', 'Goetheplatz / Hbf south', 'Paul-Heyse-Straße 23, München', 'Halal sign; fully halal, no alcohol ✅ shawarma & falafel'],
      ['Westends Best Döner', 'Westend (S-Bahn Heimeranplatz)', 'Trappentreustraße 17, München', 'Listed halal-certified; famous fresh-baked bread, often a queue'],
      ['Bosporus', 'Sendlinger Tor', 'Schillerstraße 34, München', 'Staff say halal; certificate on file (issue report under review)']
    ]
  },
  frankfurt: {
    lat: 50.11, lon: 8.68, tagline: 'Skyline city with a rebuilt old town and the river Main.',
    gems: [
      ['🥬', 'Kleinmarkthalle', 'The covered market hall behind the cathedral: fruit, cheese, spices and Frankfurt’s green herb mix.', 'Locals shop here; go before noon. Easy place for fresh fruit and nuts.', 'Kleinmarkthalle Frankfurt'],
      ['🏯', 'Chinese Garden, Bethmannpark', 'A real Chinese garden with a pavilion and pond, hidden in a small park east of the centre.', 'Peaceful and free; check opening hours in winter.', 'Chinesischer Garten Bethmannpark'],
      ['🌴', 'Palmengarten', 'Botanical garden with big tropical glasshouses.', 'Perfect for a warm hour on a grey day; the tropicarium feels like Singapore.', 'Palmengarten Frankfurt'],
      ['🌉', 'Eiserner Steg at blue hour', 'The iron footbridge across the Main between Römerberg and Sachsenhausen.', 'Best skyline photo in town just after sunset (about 16:30 in December).', 'Eiserner Steg Frankfurt'],
      ['🐓', 'Brickegickel on the Alte Brücke', 'A golden rooster on a crucifix on the Old Bridge, tied to a local legend about the devil.', 'Ask the kids to spot it; read the legend on the way.', 'Brickegickel Alte Brücke Frankfurt'],
      ['🏙️', 'Main Tower platform', 'Open-air viewing platform about 200 m high.', 'The only skyscraper platform open to the public. Closed in storms, ice or strong wind.', 'Main Tower Frankfurt']
    ],
    kebab: [
      ['Central Grill', 'Hauptbahnhof / your hotel', 'Münchener Straße 17, Frankfurt', 'Staff confirmed halal; listed fully halal'],
      ['Lahore Kebab House', 'Hauptbahnhof', 'Münchener Straße 39, Frankfurt', 'Owners Muslim, halal confirmed'],
      ['Yam Yam Döner', 'Zeil / cathedral', 'Holzgrabenstraße 11, Frankfurt', 'Halal sign; fully halal ✅']
    ]
  },
  cologne: {
    lat: 50.94, lon: 6.96, tagline: 'The cathedral city on the Rhine, with Roman roots and lively quarters.',
    gems: [
      ['🔭', 'KölnTriangle platform', 'A viewing deck on the Deutz side, straight across from the cathedral.', 'Cheaper and calmer than the cathedral tower, with the whole skyline in view. Walk over the Hohenzollern Bridge to get there.', 'KölnTriangle'],
      ['🔒', 'Hohenzollern Bridge locks', 'Thousands of love locks on the railway bridge fence.', 'Bring a small padlock with your family name and the date: a lovely trip souvenir.', 'Hohenzollernbrücke'],
      ['🖼️', 'Kolumba', 'The archdiocese art museum, built over the ruins of a bombed Gothic church.', 'Quiet, beautiful light, and few tourists. Closed Tuesdays.', 'Kolumba Köln'],
      ['👃', 'Tünnes & Schäl statue', 'Two bronze figures of Cologne’s favourite comic characters, near Groß St. Martin.', 'Rub Tünnes’s nose for luck: it is shiny from all the hands.', 'Tünnes und Schäl Denkmal Köln'],
      ['🧚', 'Heinzelmännchen fountain', 'A fountain telling the legend of the little elves who secretly did the city’s work at night.', 'Near Früh am Dom; the Heinzels’ Wintermärchen Christmas market is named after them.', 'Heinzelmännchenbrunnen Köln'],
      ['🛍️', 'Belgian Quarter', 'Streets named after Belgian towns, full of indie shops, cafés and concept stores.', 'Where young locals shop. Brüsseler Platz is the heart.', 'Belgisches Viertel Köln']
    ],
    kebab: [
      ['Öz Urfali', 'Hauptbahnhof (north side)', 'Weidengasse 35, Köln', 'Halal sign; no alcohol ✅ charcoal grill'],
      ['Halet Al Sham', 'Cathedral / Neumarkt', 'An St. Agatha 33, Köln', 'Halal; no alcohol ✅'],
      ['Weidengasse & Eigelstein', 'Hauptbahnhof (north side)', 'Weidengasse, Köln', 'A whole street of Turkish grills and bakeries']
    ]
  },
  utrecht: {
    lat: 52.09, lon: 5.12, tagline: 'Canals with wharf cellars, the Dom tower and a young student vibe.',
    gems: [
      ['🏺', 'DOMunder', 'A guided trip underneath Dom Square through 2,000 years of Roman and medieval remains.', 'Book a slot; you explore with a torch. Great for kids.', 'DOMunder Utrecht'],
      ['🌿', 'Pandhof', 'The cloister garden between the Dom church and the university hall.', 'Hidden through a small door: a quiet green square with gothic arches.', 'Pandhof Domkerk Utrecht'],
      ['🎵', 'Museum Speelklok', 'Musical clocks, barrel organs and street organs that are played live on tours.', 'Kids love it. Inside a medieval church on Steenweg.', 'Museum Speelklok Utrecht'],
      ['🔤', 'De Letters van Utrecht', 'A never-ending poem carved letter by letter into stones along the Oudegracht wharf.', 'A new stone is added every week. Look down as you walk along the canal.', 'Letters van Utrecht Oudegracht'],
      ['🐰', 'Miffy traffic light', 'Utrecht is Miffy’s home town: a pedestrian light on Lange Viestraat shows Miffy.', 'Fun photo for the family; Nijntje Museum is nearby.', 'Nijntje stoplicht Lange Viestraat Utrecht'],
      ['🛶', 'Wharf cellars of the Oudegracht', 'Old storage cellars at water level, now cafés and restaurants.', 'Walk down the steps to the wharf: it is a different, quieter city below the street.', 'Oudegracht werf Utrecht']
    ],
    kebab: [
      ['Levantine', 'Lombok, 15 min west of the station', 'Moskeeplein 87, Utrecht', 'Certified halal; no alcohol ✅'],
      ['Kanaalstraat', 'Lombok', 'Kanaalstraat, Utrecht', 'Street of halal grills, butchers and Moroccan/Turkish bakeries'],
      ['Comptoir Libanais', 'Utrecht Centraal / your hotel', 'Catharijne Esplanade 49, Utrecht', 'Menu states halal (alcohol served)']
    ]
  },
  amsterdam: {
    lat: 52.37, lon: 4.90, tagline: 'Canals, gabled houses and island neighbourhoods.',
    gems: [
      ['⛴️', 'Free ferry to Noord', 'Free GVB ferries leave from behind Centraal Station across the IJ.', 'Take the Buiksloterweg ferry (3 min) for the Eye and A’DAM Lookout, or the longer NDSM ferry for street art.', 'GVB veer Centraal Buiksloterweg'],
      ['🕊️', 'Begijnhof', 'A hidden courtyard of almshouses from the 14th century, with Amsterdam’s oldest wooden house.', 'Enter quietly through the door off the Spui; residents still live here.', 'Begijnhof Amsterdam'],
      ['⛪', 'Our Lord in the Attic', 'A complete secret church in the attic of a canal house, from when Catholic worship was hidden.', 'One of the city’s most surprising museums; book a time slot.', 'Ons Lieve Heer op Solder'],
      ['📚', 'OBA library top floor', 'The central public library next to Centraal has a free café terrace on the top floor.', 'Free panoramic view over the old town: locals’ secret viewpoint.', 'OBA Oosterdok Amsterdam'],
      ['🛶', 'Brouwersgracht', 'Often called the prettiest canal: old warehouses, houseboats and bikes.', 'Quiet morning walk from Centraal; join it up with the Jordaan.', 'Brouwersgracht Amsterdam'],
      ['🧺', 'Albert Cuyp Market', 'The city’s busiest street market in De Pijp (closed Sundays).', 'Fresh stroopwafels made in front of you; Bazar, in a former church on the market, serves halal Middle Eastern food.', 'Albert Cuypmarkt']
    ],
    kebab: [
      ['Döner Palace', 'Westerkerk / Anne Frank House', 'Rozengracht 89, Amsterdam', 'Halal sign; fully halal, no alcohol ✅'],
      ['Grillroom Shoarma Hilal', 'Jordaan / Westerkerk', 'Rozengracht 154, Amsterdam', 'Listed halal'],
      ['Istanbul', 'Centraal Station', 'Nieuwendijk 51, Amsterdam', 'Halal certificate displayed; fully halal ✅'],
      ['Meram', 'Centraal Station', 'Amsterdam Centrum', 'Halal, alcohol-free Turkish chain ✅'],
      ['Bazar', 'Albert Cuyp Market, De Pijp', 'Albert Cuypstraat 182, Amsterdam', 'Halal Turkish, Middle Eastern & North African dishes']
    ]
  },
  denhaag: {
    lat: 52.08, lon: 4.30, tagline: 'Seat of government, royal palaces and the beach at Scheveningen.',
    gems: [
      ['🖼️', 'Panorama Mesdag', 'A 120 m circular painting of Scheveningen in 1881 that surrounds you completely.', 'Stand on the dune platform and the painting feels real. Quick and memorable visit.', 'Panorama Mesdag'],
      ['🛍️', 'De Passage', 'The oldest covered shopping arcade in the Netherlands (1885), glass-roofed and elegant.', 'Warm, pretty shortcut between the Binnenhof and the shopping streets.', 'De Passage Den Haag'],
      ['♾️', 'Escher in Het Paleis', 'M.C. Escher’s impossible staircases and illusions, in a former royal winter palace.', 'Look up at the crystal chandeliers: each one is a playful design.', 'Escher in Het Paleis'],
      ['🌅', 'Scheveningen pier at sunset', 'The beach and pier in winter, with the big Ferris wheel.', 'Sunset is around 16:30 in December. Windy: bring hats and gloves.', 'Pier Scheveningen'],
      ['📸', 'Hofvijver view', 'The pond in front of the Binnenhof parliament buildings.', 'The classic photo is from the Korte Vijverberg side; lovely when lit up at night.', 'Hofvijver Den Haag'],
      ['🧺', 'Haagse Markt', 'One of the largest open-air markets in Europe (Mon, Wed, Fri, Sat).', 'Many halal butchers, Turkish and Moroccan stalls: good for snacks and fruit.', 'Haagse Markt']
    ],
    kebab: [
      ['Kaniway', 'Grote Markt / Chinatown', 'Raamstraat 7a, Den Haag', 'Owners Muslim; fully halal, no alcohol ✅ (Uyghur noodles)'],
      ['Amier Restaurant', 'Binnenhof', 'Korte Poten 28a, Den Haag', 'Listed as serving halal'],
      ['Halal Burgers & Chicken', 'Den Haag HS station', 'Stationsweg 47, Den Haag', 'Halal sign; no alcohol ✅'],
      ['Haagse Markt stalls', 'Haagse Markt', 'Herman Costerstraat, Den Haag', 'Many halal grills and butchers on market days']
    ]
  },
  groningen: {
    lat: 53.22, lon: 6.57, tagline: 'A lively student city in the north with hidden courtyards.',
    gems: [
      ['🏙️', 'Forum rooftop', 'The Forum cultural centre has a free rooftop terrace with a view across the old town.', 'Take the escalators all the way up; free, warm inside and open late.', 'Forum Groningen'],
      ['🏡', 'Hidden hofjes', 'Almshouse courtyards such as the Pepergasthuis and the Sint Anthonygasthuis, hidden behind gates.', 'Quietly step inside: tiny gardens and centuries-old houses in the middle of the city.', 'Pepergasthuis Groningen'],
      ['🔔', 'Martinitoren', 'The 97 m tower, nicknamed d’Olle Grieze (the old grey one).', 'Climb it on a clear day for the whole flat north to the horizon.', 'Martinitoren'],
      ['🎨', 'Groninger Museum', 'A colourful, wild-looking museum building floating in the canal by the station.', 'Even the building alone is worth a look on the walk from the station.', 'Groninger Museum'],
      ['🕍', 'Folkingestraat', 'A street of independent shops and cafés that was the old Jewish quarter, with a restored synagogue.', 'One of the city’s nicest streets for browsing.', 'Folkingestraat Groningen'],
      ['🌳', 'Noorderplantsoen', 'A winding city park on the old ramparts.', 'Locals’ favourite walk; frosty mornings are beautiful.', 'Noorderplantsoen Groningen']
    ],
    kebab: [
      ['Nazar Supermarkt', 'North of Grote Markt', 'Boterdiep 49B, Groningen', 'Halal sign; fully halal supermarket and butcher'],
      ['Oosterstraat grills', 'Grote Markt / Oosterstraat', 'Oosterstraat, Groningen', 'Turkish snack bars here list halal; ask at the counter']
    ]
  },
  brussels: {
    lat: 50.85, lon: 4.35, tagline: 'Grand squares, Art Nouveau, comic murals and chocolate.',
    gems: [
      ['🎻', 'Musical Instruments Museum (MIM)', 'In the Art Nouveau Old England building, with headphones that play each instrument.', 'The top-floor café has one of the best views over Brussels.', 'MIM Brussels Old England'],
      ['🌇', 'Mont des Arts', 'A terraced garden and stairs between the upper and lower town.', 'Stand at the top at dusk: the town hall spire and the city lights in one view.', 'Mont des Arts Brussels'],
      ['🧸', 'Place du Jeu de Balle flea market', 'A daily morning flea market in the Marolles, a proper local neighbourhood.', 'Best from 7:00 to 11:00; fun to browse old toys, comics and crockery.', 'Place du Jeu de Balle'],
      ['🖍️', 'Comic-strip mural walk', 'Dozens of big comic murals on house walls around the old centre.', 'Turn it into a treasure hunt for the kids; maps at the tourist office.', 'Brussels comic book route'],
      ['👧', 'Jeanneke Pis', 'The little-known “sister” of Manneken Pis, hidden at the end of a narrow alley.', 'Impasse de la Fidélité, off Rue des Bouchers.', 'Jeanneke Pis Brussels'],
      ['🌀', 'Horta Museum', 'Victor Horta’s own Art Nouveau house, with curving iron and stained glass.', 'Book a slot; closed Mondays. Halal options around Châtelain nearby.', 'Horta Museum Brussels']
    ],
    kebab: [
      ['Lafeh', 'Grand-Place', 'Rue de la Fourche 2, Brussels', 'Listed halal; quick shawarma'],
      ['Le Nil – La Bourse', 'Bourse / Grand-Place', 'Near the Bourse, Brussels', 'Listed halal'],
      ['Caspian', 'Grand-Place', 'Central Brussels', 'Listed halal; Persian kebabs'],
      ['Chaussée de Haecht / Saint-Josse', 'North of the centre', 'Saint-Josse-ten-Noode, Brussels', 'Street full of Turkish grills and bakeries']
    ]
  },
  ghent: {
    lat: 51.05, lon: 3.72, tagline: 'A medieval city of towers, canals and lights.',
    gems: [
      ['🎨', 'Werregarenstraat (Graffiti Street)', 'A narrow lane where street art is legal and changes almost weekly.', 'Just off the Hoogpoort, near the town hall.', 'Werregarenstraatje Gent'],
      ['🌉', 'Sint-Michielsbrug', 'The bridge with the view of Ghent’s three towers in a row.', 'Come back after dark: the city’s lighting plan makes the old town glow.', 'Sint-Michielsbrug Gent'],
      ['🏚️', 'Patershol', 'A maze of tiny medieval lanes behind the castle, once a poor quarter, now full of restaurants.', 'Wander without a map; it is small and very photogenic.', 'Patershol Gent'],
      ['💣', 'Dulle Griet', 'A huge 15th-century red cannon on the edge of the Vrijdagmarkt.', 'Kids love its size; the Vrijdagmarkt square is a short walk away.', 'Dulle Griet Gent'],
      ['🥖', 'Sleepstraat', 'Ghent’s “Little Turkey” street with halal bakeries and grills.', 'Grab warm pide or simit here: cheap, fresh and halal.', 'Sleepstraat Gent'],
      ['🏰', 'Gravensteen battlements', 'The Count’s castle in the middle of town.', 'Climb to the roof walk for a view over the rooftops and canals.', 'Gravensteen Gent']
    ],
    kebab: [
      ['Pizza Gülhan', 'Gravensteen / Patershol', 'Sleepstraat 12, Gent', 'Owners Muslim; halal confirmed'],
      ['Eat’n Joy', 'Korenmarkt', 'Kammerstraat 5, Gent', 'Owners Muslim; fully halal, no alcohol ✅'],
      ['Sleepstraat bakeries', 'Gravensteen', 'Sleepstraat, Gent', 'Turkish halal bakeries and grills along the street']
    ]
  }
};
