// Halal and halal-friendly food, city by city. Collected in December 2026 from Zabihah listings, city guides
// and restaurant sites. Halal status is what the listing says (certificate seen, owner/staff confirmation, etc.).
// Always confirm on the spot: ownership, suppliers and menus change.
// Each place: [name, cuisine, address, status, note]
export const HALAL_TIPS = [
  ['🔎 Check on the spot', 'Look for a halal certificate in the window, and ask “Is the meat halal?” (Dutch: “Is het vlees halal?”, German: “Ist das Fleisch halal?”, French: “La viande est halal ?”).'],
  ['📱 Apps', 'Zabihah and HalalTrip show nearby halal restaurants and prayer spaces; filter by “fully halal” and “no alcohol” if that matters to you.'],
  ['🍺 Alcohol', 'Some places listed as halal still serve alcohol (marked below). Fully halal, alcohol-free places are marked ✅.'],
  ['🎄 Christmas markets', 'Most sausages contain pork and Glühwein is alcoholic. Safer picks: roasted nuts, chestnuts, crêpes, waffles, potato pancakes (ask about the frying fat), fries, fish, Kinderpunsch or hot chocolate.'],
  ['🕌 Prayer', 'Zabihah and HalalTrip also list mosques and prayer spaces. Train stations and airports (Schiphol, Frankfurt) have meditation/prayer rooms.'],
  ['🗓️ Holidays', 'Many small restaurants close or shorten hours on 24–26 Dec. Your Amsterdam suites (24–26 Dec) have a kitchen; a halal butcher or supermarket is a good backup.']
];

export const HALAL = [
  { city: 'frankfurt', intro: 'Münchener Straße, two minutes from your hotel and Frankfurt Hbf, is lined with halal restaurants and grocers.', places: [
    ['Lahore Kebab House', 'Pakistani / Indian', 'Münchener Str. 39, Frankfurt', 'Owners Muslim, halal confirmed', 'Nihari, halwa puri, naan, chai. Popular, so expect a short wait.'],
    ['Du Liban – Libanon Restaurant', 'Lebanese', 'Weserstraße 17, Frankfurt', 'Listed as halal', 'Mixed grills and mezze, near the station; takes reservations.'],
    ['Central Grill', 'Turkish', 'Münchener Str. 17, Frankfurt', 'Staff confirmed halal; listed fully halal', 'Quick kebab plates.'],
    ['Yam Yam Döner', 'Middle Eastern', 'Holzgrabenstraße 11, Frankfurt', 'Halal sign displayed; fully halal ✅', 'Near the Zeil and the cathedral: handy on the old-town day.']] },
  { city: 'cologne', intro: 'Halal places cluster on Weidengasse/Eigelstein (north of the station), around Neumarkt and in the old town. On 18 Dec, Venloer Straße in Ehrenfeld (by the Central Mosque) is lined with Turkish and Arabic restaurants: check for halal signs.', places: [
    ['Halet Al Sham', 'Syrian / Arabic', 'An St. Agatha 33, Köln', 'Halal; no alcohol ✅', 'Between the cathedral and Neumarkt. Mon–Sat 11:00–22:00 (closed Sundays).'],
    ['Hayati', 'Middle Eastern', 'Severinstraße 52c, Köln', 'Halal certificate on file ✅', 'South old town.'],
    ['Öz Urfali', 'Turkish charcoal grill', 'Weidengasse 35, Köln', 'Halal sign displayed; no alcohol ✅', 'North of the station, open late.'],
    ['Beirut Restaurant', 'Lebanese', 'Buttermarkt 3, Köln', 'Listed partially halal; alcohol served', 'In the old town near Heumarkt.'],
    ['Al Salam', 'Lebanese, sharing plates', 'Eifelplatz 4, Köln', 'Listed as halal; alcohol served', 'Smarter sit-down dinner, Tue–Sat from 17:00; book on OpenTable.'],
    ['Istanbul Pizzeria & Kebaphaus', 'Turkish & pizza', 'Marzellenstraße 9, Köln', 'Listed halal on Zabihah', 'Quick and casual, a few minutes from the cathedral and Hbf.']] },
  { city: 'mainz', intro: 'Look for Turkish and Arabic places with halal signs around Mainz Hbf and Bahnhofstraße; or eat in Frankfurt (Münchener Straße) before or after.', places: [] },
  { city: 'aachen', intro: 'Several halal options a short walk from the cathedral.', places: [
    ['Mc Damas', 'Syrian, homemade', 'Templergraben 29, Aachen', 'Owners Muslim; fully halal, no alcohol ✅', 'Small and friendly; Sat 12:00–23:00.'],
    ['Taj Mahal', 'Indian / Pakistani', 'Weberstraße 2, Aachen', 'Menu states halal; no alcohol ✅', 'Family-run; good for a sit-down dinner before the train.'],
    ['Mo', 'Burgers & sandwiches', 'Franzstraße 15, Aachen', 'Advertises halal', 'Fast option near the centre, daily 11:00–22:00.']] },
  { city: 'monschau', intro: 'No halal-certified restaurants were found in Monschau. Plan lunch around fish, vegetarian dishes, waffles and crêpes, or eat a proper halal meal in Aachen before or after.', places: [] },
  { city: 'bonn', intro: 'Look for Turkish and Arabic places with halal signs around Bonn Hbf and the pedestrian streets; Zabihah and HalalTrip list current options.', places: [] },
  { city: 'utrecht', intro: 'There is a halal Lebanese restaurant right beside your hotel at Catharijne Esplanade.', places: [
    ['Comptoir Libanais', 'Lebanese', 'Catharijne Esplanade 49, Utrecht', 'Menu states halal; listed fully halal (alcohol served)', 'Next to the Crowne Plaza: easy arrival-day dinner.'],
    ['India Port', 'Indian', 'Oudegracht aan de Werf 144, Utrecht', 'Staff confirmed halal (alcohol served)', 'In a wharf cellar on the Oudegracht.'],
    ['Levantine', 'Middle Eastern / Turkish', 'Moskeeplein 87, Utrecht', 'Certified halal; no alcohol ✅', 'In the Lombok area, about 15 min walk west of the station.'],
    ['Petit Restaurant Royal', 'Moroccan', 'Kanaalstraat 83, Utrecht', 'Staff confirmed halal; no alcohol ✅', 'Kanaalstraat has many halal shops and bakeries.']] },
  { city: 'denhaag', intro: 'Options near the Binnenhof and the stations.', places: [
    ['Amier Restaurant', 'Lebanese', 'Korte Poten 28a, Den Haag', 'Listed as serving halal', 'A few steps from the Binnenhof: good for lunch on 21 Dec.'],
    ['Kaniway', 'Uyghur', 'Raamstraat 7a, Den Haag', 'Owners Muslim; fully halal, no alcohol ✅', 'Hand-pulled noodles; opens 12:30.'],
    ['Halal Burgers & Chicken', 'Burgers & chicken', 'Stationsweg 47, Den Haag', 'Halal sign; no alcohol ✅', 'Near Den Haag HS station.']] },
  { city: 'brussels', intro: 'Brussels is one of the easiest capitals in Western Europe for halal food, including near the Grand-Place and around Brussels-Midi by your hotel. YOOMA lists a halal breakfast option.', places: [
    ['Le Nil – La Bourse', 'Egyptian', 'Near the Bourse / Grand-Place', 'Listed halal', 'Shawarma and grilled chicken, generous portions.'],
    ['Caspian', 'Iranian', 'Near the Grand-Place', 'Listed halal', 'Kebabs and Persian stews.'],
    ['Lafeh', 'Shawarma', 'Rue de la Fourche 2, Brussels', 'Listed halal', 'Quick lunch two minutes from the Grand-Place.'],
    ['Chilli Dansaert', 'Indo-Pakistani', 'Dansaert quarter, central Brussels', 'Listed halal', 'Near Sainte-Catherine; open 11:00–24:00. Check the exact address in Zabihah.']] },
  { city: 'ghent', intro: 'Sleepstraat (near Gravensteen and Patershol) is Ghent’s street of Turkish halal bakeries and restaurants.', places: [
    ['Eat’n Joy', 'Turkish, pasta & burgers', 'Kammerstraat 5, Gent', 'Owners Muslim; fully halal, no alcohol ✅', 'Central, near Sint-Pietersnieuwstraat.'],
    ['Lebanon Restaurant', 'Lebanese', 'Rodelijvekensstraat 1, Gent', 'Staff confirmed halal (alcohol served)', 'Near the Patershol.'],
    ['Pizza Gülhan', 'Turkish pide & pizza', 'Sleepstraat 12, Gent', 'Owners Muslim; halal confirmed', 'Sleepstraat also has halal bakeries for a quick snack.']] },
  { city: 'amsterdam', intro: 'Halal places are easy to find near Leidseplein, the canal ring and Centraal; De Pijp and Amsterdam-West have many more.', places: [
    ['Maximus Halal Steakhouse', 'Steakhouse', 'Max Euweplein 27-29, Amsterdam', 'Listed halal', 'By Leidseplein, near Museumplein: good for Christmas Day dinner (book).'],
    ['Middl.Eat', 'Middle Eastern', 'Reguliersdwarsstraat 21, Amsterdam', 'Listed halal', 'Central, near the Bloemenmarkt.'],
    ['Halal Fried Chicken', 'Fried chicken', 'Keizersgracht 391A, Amsterdam', 'Halal sign; no alcohol ✅', 'Canal ring, near the Nine Streets.'],
    ['Istanbul', 'Turkish', 'Nieuwendijk 51, Amsterdam', 'Halal certificate displayed; fully halal ✅', 'Opposite Centraal Station.'],
    ['Crystal', 'Grill & shawarma', 'Leidsestraat, Amsterdam', 'Halal sign displayed', 'Just off the Prinsengracht.']] },
  { city: 'delft', intro: 'Few halal places in Delft’s old centre: eat lunch in Den Haag on 21 Dec, or dinner in Utrecht or Leiden afterwards.', places: [
    ['Dhaba', 'Indian / Pakistani', 'Brassersplein 1, Delft', 'Halal certificate displayed (alcohol served)', 'About 2–3 km from the centre (Technopolis area); check Christmas opening.']] },
  { city: 'zwolle', intro: 'For the café stop, choose fish, vegetarian dishes or pastries, or take a halal lunch from Amsterdam.', places: [] },
  { city: 'groningen', intro: 'Fewer halal restaurants in the centre than in the bigger cities. A halal supermarket is close by for supplies.', places: [
    ['Nazar Supermarkt', 'Halal supermarket', 'Boterdiep 49B, Groningen', 'Halal sign; fully halal', 'Turkish, Moroccan and Asian products, fresh halal meat. About 10 min walk north of the Grote Markt.']] },
  { city: 'leiden', intro: 'Halal take-aways cluster on Steenstraat and Stationsweg, on the walk from Leiden Centraal into town.', places: [
    ['Eethuis Ak-Al', 'Turkish', 'Stationsweg 18, Leiden', 'Halal certificate displayed; no alcohol ✅', 'Right by Leiden Centraal, daily 11:00–22:00.'],
    ['Selera Anda', 'Indonesian', 'Steenstraat 31, Leiden', 'Halal sign; no alcohol ✅', 'Small café-style; has a prayer space.'],
    ['Burger ’n Shake', 'Burgers', 'Steenstraat 22, Leiden', 'Meat from a certified halal butcher', ''],
    ['India Way', 'Indian', 'Vrouwenkerkkoorstraat 7, Leiden', 'Staff confirmed halal', 'Sit-down dinner in the centre.']] },
  { city: 'rotterdam', intro: 'Rotterdam has many halal restaurants; the Markthal food stalls include halal options.', places: [
    ['Meram', 'Turkish', 'Branches in Rotterdam and Amsterdam', 'Halal, alcohol-free chain ✅', 'Said to be the first alcohol-free restaurant in the Netherlands.']] },
  { city: 'eindhoven', intro: 'The city tourist office lists around 20 halal and halal-friendly places.', places: [
    ['Dadawan', 'Dumplings, bowls, sushi', 'Eindhoven centre', 'Halal dishes clearly marked', 'Partly halal menu.'],
    ['Sojubar', 'Korean fried chicken', 'Kerkstraat, Eindhoven', 'Halal chicken; not the whole menu', '']] },
  { city: 'munich', intro: 'Around the Hauptbahnhof (Landwehrstraße, Schwanthalerstraße, Goethestraße) there are many halal grills and bakeries, a few minutes from Karlsplatz and the old town.', places: [
    ['Sindbad', 'Turkish charcoal grill', 'Schwanthalerstraße 2, München', 'Staff confirmed halal; fully halal, no alcohol ✅', 'Shish kebab grilled over charcoal; near Karlsplatz.'],
    ['Sultan Backparadies', 'Turkish bakery & restaurant', 'Goethestraße 40, München', 'Halal signs; fully halal, no alcohol ✅', 'Close to Karlsplatz (Stachus).'],
    ['Istanbul', 'Turkish', 'Landwehrstraße 8, München', 'Halal sign; certified halal ✅', 'Has a prayer room.'],
    ['Tarboosh', 'Shawarma & falafel', 'Paul-Heyse-Straße 23, München', 'Halal sign; fully halal, no alcohol ✅', 'Also serves ful mudammas.'],
    ['Lal Qila', 'Indian / Pakistani', 'München', 'Owners Muslim; fully halal meat (alcohol served)', 'Sit-down dinner; check the address in Zabihah.']] },
  { city: 'vienna', intro: 'Vienna has more than 100 halal restaurants, mostly outside the 1st district (Favoriten, Ottakring, Rudolfsheim). Near the sights:', places: [
    ['Türkis Mariahilf', 'Turkish grill', 'Mariahilfer Straße 31, Wien', 'Owners Muslim; halal (alcohol served)', 'On the main shopping street near MuseumsQuartier.'],
    ['Der Wiener Deewan', 'Pakistani buffet', 'Liechtensteinstraße 10, Wien', 'Halal sign displayed', '“Eat what you like, pay what you like”; near U2 Schottentor; closed Sundays.'],
    ['Schesch Besch', 'Central Asian / Middle Eastern', 'Schwarzenbergstraße 4, Wien', 'Halal sign displayed (alcohol served)', 'Inside the 1st district.']] }
];
