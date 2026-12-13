// Travel cards: quick, swipeable cards of scenic spots and places to go, city by city.
// Card fields: name, emoji, what (one line), best (when to go), tip, q (map search), photo (Wikipedia search), place (id of a full place card, optional).
// Opening hours change over Christmas and New Year: check before you go.
const C = (name, emoji, what, best, tip, q, photo = q, place = null) => ({ name, emoji, what, best, tip, q, photo, place });
const S = (land, ...a) => ({ ...C(...a), land }); // stadium card with its country

export const COUNTRIES = [
  { id: 'de', name: 'Germany', flag: '🇩🇪', decks: ['frankfurt', 'cologne', 'bonn', 'aachen', 'munich'] },
  { id: 'nl', name: 'Netherlands', flag: '🇳🇱', decks: ['utrecht', 'amsterdam', 'groningen', 'eindhoven', 'denhaag', 'delft', 'rotterdam', 'maastricht'] },
  { id: 'be', name: 'Belgium', flag: '🇧🇪', decks: ['brussels', 'ghent'] },
];

export const DECKS = [
  { id: 'frankfurt', name: 'Frankfurt', flag: '🇩🇪', country: 'de', note: 'Skyline city on the Main river, with a rebuilt half-timbered old town.', cards: [
    C('Römerberg & Ostzeile', '🏘️', 'Half-timbered houses facing the Römer city hall: the classic Frankfurt photo.', 'Morning light, or after dark when the market glows', 'The Christmas tree here is one of the tallest in Germany.', 'Römerberg Frankfurt', 'Römerberg Frankfurt', 'roemerberg'),
    C('Eiserner Steg at blue hour', '🌉', 'Iron footbridge with the best view of the skyline over the Main.', 'Just after sunset (around 16:30 in December)', 'Walk across to Sachsenhausen for apple-wine taverns and quiet streets.', 'Eiserner Steg Frankfurt', 'Eiserner Steg', 'mainriver'),
    C('Main Tower viewing deck', '🏙️', 'Open-air platform about 200 m up, the only skyscraper deck open to the public.', 'Clear afternoons; closes in storms', 'Expect airport-style security; buy tickets at the door.', 'Main Tower Frankfurt', 'Main Tower Frankfurt'),
    C('Neue Altstadt lanes', '🧱', 'Rebuilt old-town lanes between the cathedral and Römerberg.', 'Any time; prettiest with Christmas lights', 'Look for the Goldene Waage, the most ornate house.', 'Neue Altstadt Frankfurt', 'Neue Altstadt Frankfurt', 'neuealtstadt'),
    C('Kleinmarkthalle', '🥨', 'Covered food market loved by locals: fruit, bread, spices and snacks.', 'Late morning on weekdays and Saturdays; closed Sundays', 'Good stop for fresh fruit and pastries near the old town.', 'Kleinmarkthalle Frankfurt', 'Kleinmarkthalle'),
    C('Palmengarten', '🌴', 'Botanical garden with big heated glasshouses: tropical warmth on a cold day.', 'Daytime; winter light shows in some years', 'Nice break for children when it is wet outside.', 'Palmengarten Frankfurt', 'Palmengarten'),
  ] },
  { id: 'cologne', name: 'Cologne', flag: '🇩🇪', country: 'de', note: 'Cathedral city on the Rhine, famous for its many Christmas markets.', cards: [
    C('Cologne Cathedral', '⛪', 'UNESCO Gothic giant; climb 533 steps of the south tower for the view.', 'Morning, before the crowds', 'Free to enter outside services; the tower needs a ticket.', 'Kölner Dom', 'Cologne Cathedral', 'koelnerdom'),
    C('Hohenzollern Bridge', '🔒', 'Railway bridge covered in love locks, with the cathedral behind it.', 'Sunset or after dark', 'Best photo is from the far (Deutz) bank of the Rhine.', 'Hohenzollern Bridge Cologne', 'Hohenzollern Bridge', 'hohenzollern'),
    C('KölnTriangle deck', '🔭', 'Viewing platform with the classic cathedral-and-river panorama.', 'Late afternoon into blue hour', 'Cheaper and quicker than the cathedral tower, with no stairs.', 'KölnTriangle', 'KölnTriangle', 'koelntriangle'),
    C('Rhine promenade & Fischmarkt', '🌊', 'Colourful old houses and Groß St. Martin along the river.', 'Morning or golden hour', 'Walk south to the Chocolate Museum in about 15 minutes.', 'Fischmarkt Köln', 'Groß St. Martin', 'grossmartin'),
    C('Chocolate Museum', '🍫', 'Chocolate history with a working production line and a tasting fountain.', 'Weekday mornings are calmer', 'Check the ingredients before eating samples.', 'Schokoladenmuseum Köln', 'Chocolate Museum Cologne', 'schokomuseum'),
    C('Rheinauhafen crane houses', '🏗️', 'Three upside-down-L buildings on the old harbour: modern Cologne.', 'Daylight walk', 'Combine with the Chocolate Museum, which is next door.', 'Kranhäuser Köln', 'Kranhaus Köln', 'rheinauhafen'),
  ] },
  { id: 'bonn', name: 'Bonn', flag: '🇩🇪', country: 'de', note: 'Beethoven’s birthplace and the old West German capital, 20–30 minutes from Cologne.', cards: [
    C('Beethoven-Haus', '🎹', 'The house where Beethoven was born, with his instruments and manuscripts.', 'Mornings', 'Small rooms, so go early to avoid queues.', 'Beethoven-Haus Bonn', 'Beethoven House', 'beethovenhaus'),
    C('Bonn Minster & Münsterplatz', '⛪', 'Romanesque minster on the square where the Christmas market sits.', 'Late afternoon, as the lights come on', 'The market usually ends a few days before Christmas.', 'Bonner Münster', 'Bonn Minster', 'bonnmarket'),
    C('Old Town Hall (Altes Rathaus)', '🏛️', 'Pink-and-gold rococo town hall on the Markt.', 'Any time', 'Many famous visitors have waved from its staircase.', 'Altes Rathaus Bonn', 'Altes Rathaus Bonn'),
    C('Rhine promenade', '🌊', 'Riverside walk with views to the Siebengebirge hills.', 'Clear afternoons', 'Continue to the Alter Zoll bastion for the best view.', 'Alter Zoll Bonn', 'Alter Zoll Bonn'),
    C('Museum Mile', '🖼️', 'House of History, Art Museum and a natural history museum on one tram line.', 'Rainy days', 'The House of History (Haus der Geschichte) is free.', 'Haus der Geschichte Bonn', 'Haus der Geschichte'),
  ] },
  { id: 'aachen', name: 'Aachen', flag: '🇩🇪', country: 'de', note: 'Charlemagne’s city near the Dutch and Belgian borders.', cards: [
    C('Aachen Cathedral', '👑', 'Charlemagne’s chapel, Germany’s first UNESCO site, with a glowing gold mosaic dome.', 'Mornings, before tour groups', 'Pay a small fee at the door for a photo permit.', 'Aachener Dom', 'Aachen Cathedral', 'aachendom'),
    C('Cathedral Treasury', '💎', 'Bust of Charlemagne, the Cross of Lothair and royal relics.', 'Pair with the cathedral', 'It is one of Europe’s richest church treasuries.', 'Domschatzkammer Aachen', 'Aachen Cathedral Treasury', 'domschatz'),
    C('Markt & Town Hall', '🏛️', 'Gothic town hall built on Charlemagne’s palace, with the Christmas market below.', 'After dark for the lights', 'Look for the Karlsbrunnen fountain in front.', 'Aachen Rathaus', 'Aachen Town Hall', 'aachenrathaus'),
    C('Elisenbrunnen', '♨️', 'Columned pavilion with warm sulphur spring water you can touch.', 'Any time', 'It smells of eggs: that is the sulphur, and it is normal.', 'Elisenbrunnen Aachen', 'Elisenbrunnen', 'printen'),
    C('Printen tasting', '🍪', 'Aachen’s spiced gingerbread biscuits, sold all over the old town.', 'Christmas market season', 'Nobis and Klein are two well-known bakeries.', 'Aachener Printen', 'Aachener Printen'),
  ] },
  { id: 'munich', name: 'Munich', flag: '🇩🇪', country: 'de', note: 'Bavaria’s capital: palaces, markets, a famous Christmas market and Alpine views on clear days. About 3 h 30 min by ICE from Frankfurt.', cards: [
    C('Marienplatz & Glockenspiel', '🕰️', 'The main square, with the Neues Rathaus and its mechanical figures that dance in the tower.', 'Glockenspiel plays at 11:00 and 12:00 (also 17:00 in summer)', 'Climb the Rathaus tower (lift) or St Peter’s church (stairs) for the square from above.', 'Marienplatz München', 'Marienplatz'),
    C('Munich Christkindlmarkt', '🎄', 'One of Germany’s oldest Christmas markets, around Marienplatz and Kaufingerstraße.', 'Late afternoon into the evening; usually ends 24 Dec', 'The Kripperlmarkt nativity market sits next to it.', 'Christkindlmarkt Marienplatz München', 'Munich Christmas market'),
    C('Viktualienmarkt', '🧺', 'Daily open-air food market with fruit, bread, honey and spices.', 'Late morning; closed Sundays', 'Grab fresh fruit and pastries; ask stalls about ingredients.', 'Viktualienmarkt', 'Viktualienmarkt'),
    C('Frauenkirche', '⛪', 'Twin onion-domed towers, the symbol of Munich.', 'Daytime', 'Look for the “Devil’s Footstep” in the floor by the entrance.', 'Frauenkirche München', 'Frauenkirche Munich'),
    C('Residenz', '👑', 'Former royal palace of the Bavarian rulers with a huge treasury.', 'Rainy days; allow 2–3 hours', 'The Antiquarium hall is the highlight.', 'Residenz München', 'Munich Residenz'),
    C('English Garden & Eisbach wave', '🏄', 'Huge city park where surfers ride a standing river wave, even in winter.', 'Daylight, near the Haus der Kunst', 'Watching the surfers is free; dress warmly.', 'Eisbachwelle München', 'Eisbach (Munich)'),
    C('Nymphenburg Palace', '🏰', 'Baroque summer palace with frozen canals and big gardens.', 'Daytime; tram 17', 'Check winter opening times for the park buildings.', 'Schloss Nymphenburg', 'Nymphenburg Palace'),
    C('Olympiapark & BMW Welt', '🏎️', '1972 Olympic park with a tent roof, plus BMW’s free showroom next door.', 'Afternoon; U3 to Olympiazentrum', 'BMW Welt is free and great for car fans.', 'BMW Welt München', 'BMW Welt'),
  ] },
  { id: 'utrecht', name: 'Utrecht', flag: '🇳🇱', country: 'nl', note: 'Canal city with unique two-level wharves and the Netherlands’ tallest church tower.', cards: [
    C('Dom Tower climb', '🗼', '465 steps up 112 m: the tallest church tower in the Netherlands.', 'Guided climbs only; book online', 'Not for small children or anyone afraid of narrow stairs.', 'Domtoren Utrecht', 'Dom Tower of Utrecht', 'domtoren'),
    C('Oudegracht wharves', '🛶', 'Canal with cellars and cafés at water level, below the street.', 'Evening, with lights reflected in the water', 'Walk the lower wharf from Bakkerbrug to the Weesbrug.', 'Oudegracht Utrecht', 'Oudegracht', 'oudegracht'),
    C('Pandhof cloister', '🌿', 'Quiet medieval cloister garden next to the Dom church.', 'Daytime; it closes at dusk', 'A peaceful 10 minutes away from the crowds.', 'Pandhof Utrecht', 'Pandhof', 'pandhof'),
    C('Nieuwegracht', '🌙', 'Calmer, leafier canal lined with grand old houses.', 'Golden hour', 'Better for quiet photos than the Oudegracht.', 'Nieuwegracht Utrecht', 'Nieuwegracht', 'nieuwegracht'),
    C('Museum Speelklok', '🎶', 'Musical clocks and street organs that play for you.', 'Guided demonstrations run through the day', 'Great with children; tours are in Dutch and English.', 'Museum Speelklok', 'Museum Speelklok', 'speelklok'),
  ] },
  { id: 'brussels', name: 'Brussels', flag: '🇧🇪', country: 'be', note: 'Belgium’s capital: grand squares, chocolate and comic murals. French and Dutch are both spoken.', cards: [
    C('Grand-Place by night', '✨', 'Gilded guildhalls around one of Europe’s most beautiful squares.', 'After dark, when the light show runs', 'Come back in the morning to see the details without crowds.', 'Grand-Place Brussels', 'Grand-Place', 'grandplace'),
    C('Galeries Royales Saint-Hubert', '🍫', 'Glass-roofed 1840s arcade full of chocolatiers.', 'Any time, and dry in rain', 'Neuhaus opened its first shop here.', 'Galeries Royales Saint-Hubert', 'Galeries Royales Saint-Hubert', 'galeries'),
    C('Mont des Arts view', '🌇', 'Garden steps with a view down to the town-hall spire.', 'Sunset', 'Best photo is from the top of the steps looking downhill.', 'Mont des Arts', 'Mont des Arts', 'montdesarts'),
    C('Sablon chocolatiers', '🎁', 'Elegant square with Wittamer, Marcolini and other top chocolate shops.', 'Afternoon', 'Good place to buy chocolate gifts to take home.', 'Place du Grand Sablon', 'Grand Sablon', 'sablon'),
    C('Atomium', '⚛️', 'A giant model of an iron crystal built for Expo 58, with a view from the top sphere.', 'Clear days', 'About 25 minutes by metro line 6 to Heysel.', 'Atomium', 'Atomium', 'atomium'),
    C('Comic strip murals', '🎨', 'Tintin and other comic heroes painted on walls around the centre.', 'Daylight', 'Make it a treasure hunt for the children.', 'Comic Book Route Brussels', 'Brussels Comic Book Route', 'comicmurals'),
  ] },
  { id: 'ghent', name: 'Ghent', flag: '🇧🇪', country: 'be', note: 'Medieval canal city with towers, a castle and a lively student vibe.', cards: [
    C('Graslei & Korenlei', '📸', 'Guild houses mirrored in the Leie river: Ghent’s postcard view.', 'Blue hour, from St Michael’s Bridge', 'St Michael’s Bridge shows all three towers in a row.', 'Graslei Gent', 'Graslei', 'graslei'),
    C('Gravensteen castle', '🏰', 'A real 12th-century moated castle in the middle of town.', 'Opening time', 'Climb to the roof for views over the old town.', 'Gravensteen', 'Gravensteen', 'gravensteen'),
    C('Belfry tower', '🔔', '91 m tower with a lift to the top and the old bells.', 'Late afternoon', 'The lift makes it easy for everyone.', 'Belfort Gent', 'Belfry of Ghent', 'belfry'),
    C('St Bavo’s Cathedral', '🐑', 'Home of the Van Eyck “Ghent Altarpiece” (Adoration of the Mystic Lamb).', 'Mornings', 'There is a ticket for the altarpiece visitor centre with an AR tour.', 'Sint-Baafskathedraal', 'St Bavo Cathedral', 'stbavo'),
    C('Patershol lanes', '🕯️', 'Cobbled medieval lanes behind the castle with cosy restaurants.', 'Evening stroll', 'Atmospheric and quiet: a good place to wander.', 'Patershol Gent', 'Patershol', 'patershol'),
  ] },
  { id: 'amsterdam', name: 'Amsterdam', flag: '🇳🇱', country: 'nl', note: 'UNESCO canal ring, museums and winter light art.', cards: [
    C('Reguliersgracht seven bridges', '🌉', 'Line up seven arched bridges in a single photo.', 'Night, when the bridges are lit', 'Stand on the Herengracht corner looking along Reguliersgracht.', 'Reguliersgracht Herengracht Amsterdam', 'Reguliersgracht', 'reguliersgracht'),
    C('Amsterdam Light Festival', '💡', 'Light artworks over the canals, seen by boat or on foot.', 'After 17:00', 'Book an evening boat early; the walking route is free.', 'Amsterdam Light Festival', 'Amsterdam Light Festival', 'lightfest'),
    C('A’DAM Lookout', '🎢', 'Rooftop deck across the IJ river, with the edge swing “Over the Edge”.', 'Sunset', 'Take the free ferry from behind Centraal Station.', 'A’DAM Lookout', 'A’DAM Tower', 'adamlookout'),
    C('Jordaan & Nine Streets', '🧣', 'Narrow canals, tiny shops and cosy cafés.', 'Late morning', 'Pick up apple cake at Winkel 43 near the Noordermarkt.', 'Negen Straatjes Amsterdam', 'De Negen Straatjes', 'ninestreets'),
    C('Rijksmuseum', '🖼️', 'Rembrandt’s Night Watch and the Dutch Golden Age.', 'Book a morning time slot', 'Walk through the bike tunnel under the building.', 'Rijksmuseum', 'Rijksmuseum', 'rijks'),
    C('Begijnhof', '🤫', 'A hidden courtyard of almshouses, including Amsterdam’s oldest wooden house.', 'Daytime; please keep quiet', 'Residents live here, so no loud groups.', 'Begijnhof Amsterdam', 'Begijnhof Amsterdam', 'begijnhof'),
  ] },
  { id: 'groningen', name: 'Groningen', flag: '🇳🇱', country: 'nl', note: 'Lively student city in the north, very bike-friendly.', cards: [
    C('Martinitoren climb', '🗼', 'The city’s 97 m landmark tower, with views to the flat northern countryside.', 'Clear afternoons', 'Hours are short in winter, so check before you go.', 'Martinitoren', 'Martinitoren', 'martinitoren'),
    C('Forum rooftop', '🏢', 'Free roof terrace on a striking cultural building, next to the Grote Markt.', 'Sunset', 'Take the escalators all the way to the top.', 'Forum Groningen', 'Forum Groningen', 'forum'),
    C('Groninger Museum', '🎨', 'Colourful, wild modern building on the water facing the station.', 'Daytime', 'The building is as much fun as the art inside.', 'Groninger Museum', 'Groninger Museum', 'groningermuseum'),
    C('Prinsentuin', '🌿', 'Small hidden Renaissance garden behind the Prinsenhof.', 'Daytime', 'Has a quiet tea room in season.', 'Prinsentuin Groningen', 'Prinsenhof Groningen', 'prinsentuin'),
    C('Noorderplantsoen', '🌳', 'Winding city park on the old fortifications, loved by students.', 'A morning walk', 'Ten minutes’ walk north of the centre.', 'Noorderplantsoen', 'Noorderplantsoen'),
  ] },
  { id: 'eindhoven', name: 'Eindhoven', flag: '🇳🇱', country: 'nl', note: 'Design and technology city, the home of Philips and PSV.', cards: [
    C('Strijp-S', '🏭', 'Old Philips factories turned into design shops, food halls and street art.', 'Afternoon', 'Look for the light installations on the buildings after dark.', 'Strijp-S Eindhoven', 'Strijp-S', 'strijps'),
    C('Philips Museum', '💡', 'Where Philips began, in its first light-bulb factory.', 'Daytime', 'Hands-on exhibits that children enjoy.', 'Philips Museum Eindhoven', 'Philips Museum', 'philipsmuseum'),
    C('Van Abbemuseum', '🖼️', 'Modern and contemporary art: Picasso, Kandinsky, Chagall.', 'Daytime', 'Close to the centre and an easy rainy-day stop.', 'Van Abbemuseum', 'Van Abbemuseum', 'vanabbe'),
    C('Evoluon', '🛸', 'A 1966 flying-saucer-shaped building: Eindhoven’s retro icon.', 'Photo stop', 'Usually only open for events, but the outside is the point.', 'Evoluon Eindhoven', 'Evoluon'),
    C('Stratumseind & Markt', '☕', 'Café streets and squares in the centre.', 'Evening', 'Busy at weekends; quieter on weekday afternoons.', 'Markt Eindhoven', 'Eindhoven Markt'),
  ] },
  { id: 'denhaag', name: 'Den Haag', flag: '🇳🇱', country: 'nl', note: 'The Hague: royal city of parliament and the Peace Palace, with a beach.', cards: [
    C('Binnenhof & Hofvijver', '🏛️', 'Parliament buildings reflected in the court pond.', 'Golden hour', 'Parts are under long-term renovation; the pond view still works.', 'Hofvijver Den Haag', 'Binnenhof', 'binnenhof'),
    C('Mauritshuis', '🖼️', 'Girl with a Pearl Earring and other Dutch masterpieces in a small palace.', 'Book a morning slot', 'Compact: about 1.5 hours is enough.', 'Mauritshuis', 'Mauritshuis', 'mauritshuis'),
    C('Peace Palace', '🕊️', 'Home of the International Court of Justice.', 'Daytime; visitor centre outside', 'Only the visitor centre is open on most days.', 'Vredespaleis', 'Peace Palace', 'peacepalace'),
    C('Madurodam', '🏘️', 'The whole Netherlands in miniature.', 'Daytime; check winter opening', 'Fun for all ages; allow 2 hours.', 'Madurodam', 'Madurodam', 'madurodam'),
    C('Scheveningen at sunset', '🌅', 'North Sea beach, pier and promenade.', 'Sunset (about 16:30 in December)', 'Wrap up warm: it is very windy in winter.', 'Scheveningen Pier', 'Scheveningen', 'scheveningen'),
  ] },
  { id: 'delft', name: 'Delft', flag: '🇳🇱', country: 'nl', note: 'Small canal town of Vermeer and blue Delftware.', cards: [
    C('Markt square', '⛪', 'Nieuwe Kerk facing the city hall across one big square.', 'Morning', 'Climb the Nieuwe Kerk tower for the view, if open.', 'Markt Delft', 'Markt Delft', 'delftmarkt'),
    C('Oude Kerk', '🗼', 'The leaning “Old Jan” tower, where Vermeer is buried.', 'Daytime', 'The tower leans about 2 m: spot it from the canal.', 'Oude Kerk Delft', 'Oude Kerk Delft', 'oudekerk'),
    C('Royal Delft', '🏺', 'The last 17th-century Delftware factory, with hand painting to watch.', 'Daytime', 'Good for gifts; check Christmas opening.', 'Royal Delft', 'Royal Delft', 'royaldelft'),
    C('Oostpoort', '🏰', 'Fairytale twin-towered city gate with a drawbridge.', 'Golden hour', 'About 10 minutes’ walk from the Markt.', 'Oostpoort Delft', 'Oostpoort', 'oostpoort'),
    C('Canal walk', '🛶', 'Quiet canals like the Oude Delft, with old merchant houses.', 'Any time', 'Lovely with Christmas lights after dark.', 'Oude Delft canal', 'Oude Delft'),
  ] },
  { id: 'rotterdam', name: 'Rotterdam', flag: '🇳🇱', country: 'nl', note: 'Bold modern architecture and Europe’s biggest port.', cards: [
    C('Markthal', '🥕', 'A huge arched food hall with a giant painted ceiling.', 'Lunch time', 'Many food stalls, so check for halal options.', 'Markthal Rotterdam', 'Markthal', 'markthal'),
    C('Cube Houses', '🧊', 'Tilted yellow cube homes; you can visit a show cube.', 'Daytime', 'Right next to the Markthal.', 'Kubuswoningen', 'Cube houses', 'cubehouses'),
    C('Erasmus Bridge', '🌉', 'The white “Swan” bridge with a skyline backdrop.', 'Blue hour', 'Best seen from the Kop van Zuid side.', 'Erasmusbrug', 'Erasmusbrug', 'erasmusbrug'),
    C('Euromast', '🗼', 'Tower with a 360° view over the port and the city.', 'Clear afternoons', 'The rotating Euroscoop cabin goes to the top.', 'Euromast', 'Euromast'),
    C('Depot Boijmans', '🪞', 'A mirrored bowl-shaped art storehouse with a free rooftop forest.', 'Daytime', 'Book a time slot; the roof has great views.', 'Depot Boijmans Van Beuningen', 'Depot Boijmans Van Beuningen'),
  ] },
  { id: 'maastricht', name: 'Maastricht', flag: '🇳🇱', country: 'nl', note: 'Southern Dutch city on the Maas with a Burgundian, almost Belgian feel. About 2 h 30 min from Amsterdam or 1 h by bus/train from Aachen.', cards: [
    C('Vrijthof square', '🎄', 'Grand square with two churches; it hosts the “Magisch Maastricht” Christmas market.', 'After dark in December', 'The Ferris wheel gives views over the old town.', 'Vrijthof Maastricht', 'Vrijthof'),
    C('Boekhandel Dominicanen', '📚', 'A bookshop inside a 13th-century Gothic church.', 'Daytime', 'Often called one of the world’s most beautiful bookshops.', 'Boekhandel Dominicanen', 'Boekhandel Dominicanen'),
    C('Sint Servaasbrug', '🌉', 'The oldest bridge in the Netherlands, crossing the Maas.', 'Sunset', 'Walk across to the Wyck district for cafés.', 'Sint Servaasbrug', 'Sint Servaasbrug'),
    C('Helpoort & city walls', '🏰', 'The oldest surviving city gate in the Netherlands, with a wall walk.', 'Daytime', 'Follow the walls south through the park.', 'Helpoort Maastricht', 'Helpoort'),
    C('Fort Sint Pieter & caves', '🕯️', 'Hilltop fort and man-made marl caves with guided tours.', 'Book a tour time', 'Caves stay about 10 °C all year; bring a jacket.', 'Fort Sint Pieter Maastricht', 'Fort Sint Pieter'),
  ] },
  { id: 'stadiums', name: 'Soccer stadiums', flag: '⚽', country: 'sg', note: 'Stadium tours and club museums along the route. In late December the German, Dutch and Belgian leagues usually take a winter break, and tours often close 24–26 Dec and 1 Jan, so check fixtures and tour times on each club’s website.', cards: [
    S('nl', 'Johan Cruijff ArenA (Ajax)', '⚽', 'Ajax’s home and the Dutch national stadium, with a roof that closes.', 'Daily tours (book online)', 'Metro 50 or 54 to Strandvliet or a train to Amsterdam Bijlmer ArenA.', 'Johan Cruijff ArenA', 'Johan Cruijff ArenA'),
    S('nl', 'De Kuip (Feyenoord)', '🔴', 'Rotterdam’s legendary bowl, famous for its noisy atmosphere.', 'Tours on set days', 'Train to Rotterdam Stadion on match days, or a bus/tram from Centraal.', 'De Kuip Rotterdam', 'De Kuip'),
    S('nl', 'Philips Stadion (PSV)', '🔴', 'Right in the middle of Eindhoven, with the PSV museum and fan shop.', 'Check tour days', 'About 10 minutes’ walk from Eindhoven Centraal.', 'Philips Stadion Eindhoven', 'Philips Stadion'),
    S('de', 'RheinEnergieStadion (1. FC Köln)', '🐐', 'Cologne’s stadium, home of the club with the billy-goat mascot Hennes.', 'Tours most weekends', 'Tram 1 to RheinEnergieStadion.', 'RheinEnergieStadion', 'RheinEnergieStadion'),
    S('de', 'Deutsche Bank Park (Eintracht Frankfurt)', '🦅', 'Eintracht’s stadium in the woods, with the Eintracht Frankfurt Museum.', 'Tours and museum most days', 'S-Bahn S7/S8/S9 to Stadion, about 10 minutes from Hbf.', 'Deutsche Bank Park Frankfurt', 'Deutsche Bank Park'),
    S('de', 'Signal Iduna Park (Dortmund)', '🟡', 'Germany’s biggest stadium and its famous “Yellow Wall”, plus the Borusseum museum.', 'Book tours ahead', 'About 1 h 10 min by train from Cologne: an optional day trip.', 'Signal Iduna Park Dortmund', 'Westfalenstadion'),
    S('be', 'Lotto Park (RSC Anderlecht)', '🟣', 'Belgium’s most successful club, in a park in west Brussels.', 'Check tour days', 'Metro 5 to Saint-Guidon.', 'Lotto Park Anderlecht', 'Constant Vanden Stock Stadium'),
    S('de', 'Allianz Arena (FC Bayern Munich)', '🔴', 'The glowing inflatable-panel stadium of Bayern, with the FC Bayern Museum.', 'Tours most days; book ahead', 'U6 to Fröttmaning, then about 15 minutes’ walk.', 'Allianz Arena', 'Allianz Arena'),
    S('nl', 'Stadion Galgenwaard (FC Utrecht)', '🔴', 'Compact, steep-sided stadium close to the centre.', 'Match days; tours are rare', 'Bus from Utrecht Centraal, about 15 minutes.', 'Stadion Galgenwaard', 'Stadion Galgenwaard'),
  ] },
];

