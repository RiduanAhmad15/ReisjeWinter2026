// Basic tourist phrases: 88 each in Dutch and German, in 11 topics of 8.
// Each phrase: [English, phrase, how to say it (rough guide for English speakers)]
export const TOPICS = [
  ['basics', '👋', 'Basics'], ['polite', '🙏', 'Polite & chatting'], ['around', '🚶', 'Getting around'], ['train', '🚆', 'Trains & tickets'],
  ['food', '🥙', 'Food & halal'], ['shop', '🛍️', 'Shopping & money'], ['hotel', '🏨', 'Hotel'], ['places', '📍', 'Places'],
  ['time', '🌨️', 'Time, numbers & weather'], ['help', '🆘', 'Emergency & health'], ['xmas', '🎄', 'Christmas & small talk'],
];

export const PHRASES = {
  nl: { name: 'Dutch', flag: '🇳🇱', voice: 'nl-NL', note: 'Spoken in the Netherlands and Flanders (Ghent; Brussels uses French and Dutch). Most Dutch people speak excellent English, but a “dank je wel” always gets a smile.', topics: {
    basics: [
      ['Hello', 'Hallo / Hoi', 'HAH-loh / hoy'], ['Good morning', 'Goedemorgen', 'KHOO-duh-MOR-khun'], ['Good afternoon', 'Goedemiddag', 'KHOO-duh-MID-dakh'], ['Good evening', 'Goedenavond', 'KHOO-duh-NAH-vont'],
      ['Goodbye', 'Dag / Tot ziens', 'dakh / tot zeens'], ['Yes / No', 'Ja / Nee', 'yah / nay'], ['Please (when asking or handing over)', 'Alstublieft', 'AHL-stuu-bleeft'], ['Thank you', 'Dank je wel', 'DAHNK yuh vel']],
    polite: [
      ['Thank you very much', 'Hartelijk bedankt', 'HAR-tuh-luk buh-DAHNKT'], ['You’re welcome', 'Graag gedaan', 'khrahkh khuh-DAHN'], ['Excuse me', 'Pardon', 'par-DON'], ['Sorry', 'Sorry / Het spijt me', 'SOR-ee / ut SPYT muh'],
      ['Do you speak English?', 'Spreekt u Engels?', 'spraykt uu ENG-uls'], ['I don’t understand', 'Ik begrijp het niet', 'ik buh-KHRAYP ut neet'], ['Can you speak slowly?', 'Kunt u langzaam praten?', 'kunt uu LAHNG-zahm PRAH-tun'], ['My name is …', 'Ik heet …', 'ik hayt']],
    around: [
      ['Where is the station?', 'Waar is het station?', 'vahr is ut stah-SYON'], ['Where is the bus stop?', 'Waar is de bushalte?', 'vahr is duh BUS-hal-tuh'], ['Where is the tram stop?', 'Waar is de tramhalte?', 'vahr is duh TREM-hal-tuh'], ['Is it far?', 'Is het ver?', 'is ut fair'],
      ['Left / Right', 'Links / Rechts', 'links / rekhts'], ['Straight on', 'Rechtdoor', 'rekht-DOHR'], ['Entrance / Exit', 'Ingang / Uitgang', 'IN-khahng / OWT-khahng'], ['Where is the toilet?', 'Waar is het toilet?', 'vahr is ut twah-LET']],
    train: [
      ['A ticket to Amsterdam', 'Een kaartje naar Amsterdam', 'un KAHRT-yuh nahr AHM-ster-dahm'], ['A return ticket', 'Een retourtje', 'un ruh-TOOR-tyuh'], ['Which platform?', 'Welk spoor?', 'velk spohr'], ['Does this train go to Utrecht?', 'Gaat deze trein naar Utrecht?', 'khaht DAY-zuh trayn nahr UU-trekht'],
      ['What time does the train leave?', 'Hoe laat vertrekt de trein?', 'hoo laht fer-TREKT duh trayn'], ['Is this seat free?', 'Is deze plaats vrij?', 'is DAY-zuh plahts fray'], ['Delayed', 'Vertraagd', 'fer-TRAHKHT'], ['Change trains at …', 'Overstappen in …', 'OH-ver-stap-pun in']],
    food: [
      ['Is this halal?', 'Is dit halal?', 'is dit hah-LAHL'], ['Without pork, please', 'Zonder varkensvlees, alstublieft', 'ZON-der VAR-kuns-flays'], ['Without alcohol?', 'Zonder alcohol?', 'ZON-der AL-koh-hol'], ['Is there gelatine in it?', 'Zit er gelatine in?', 'zit er zhuh-lah-TEE-nuh in'],
      ['I am vegetarian', 'Ik ben vegetariër', 'ik ben fay-khuh-TAH-ree-er'], ['A table for six, please', 'Een tafel voor zes, alstublieft', 'un TAH-ful vohr zes'], ['Water, please', 'Water, alstublieft', 'VAH-ter AHL-stuu-bleeft'], ['The bill, please', 'De rekening, alstublieft', 'duh RAY-kuh-ning']],
    shop: [
      ['How much is this?', 'Hoeveel kost dit?', 'hoo-VAYL kost dit'], ['Can I pay by card?', 'Kan ik pinnen?', 'kahn ik PIN-nun'], ['Cash', 'Contant', 'kon-TAHNT'], ['Too expensive', 'Te duur', 'tuh duur'],
      ['I’m just looking', 'Ik kijk alleen even', 'ik kayk ah-LAYN AY-vun'], ['A bag, please', 'Een tasje, alstublieft', 'un TAHS-yuh'], ['Open / Closed', 'Open / Gesloten', 'OH-pun / khuh-SLOH-tun'], ['Receipt', 'Bonnetje', 'BON-nuh-tyuh']],
    hotel: [
      ['I have a reservation', 'Ik heb een reservering', 'ik hep un ray-zer-VAY-ring'], ['Check in', 'Inchecken', 'IN-chek-un'], ['What time is breakfast?', 'Hoe laat is het ontbijt?', 'hoo laht is ut ont-BAYT'], ['The key', 'De sleutel', 'duh SLUR-tul'],
      ['The heating doesn’t work', 'De verwarming doet het niet', 'duh fer-VAR-ming doot ut neet'], ['Can we leave our bags here?', 'Kunnen we onze tassen hier laten?', 'KUN-nun vuh ON-zuh TAHS-sun heer LAH-tun'], ['What is the Wi-Fi password?', 'Wat is het wifi-wachtwoord?', 'vat is ut WEE-fee VAKHT-vohrt'], ['Room', 'Kamer', 'KAH-mer']],
    places: [
      ['Where is …?', 'Waar is …?', 'vahr is'], ['City centre', 'Centrum', 'SEN-trum'], ['Mosque', 'Moskee', 'mos-KAY'], ['Supermarket', 'Supermarkt', 'SUU-per-markt'],
      ['Pharmacy', 'Apotheek', 'ah-poh-TAYK'], ['Christmas market', 'Kerstmarkt', 'KERST-markt'], ['Museum', 'Museum', 'muu-ZAY-um'], ['Map', 'Plattegrond', 'PLAT-tuh-khront']],
    time: [
      ['Today / Tomorrow', 'Vandaag / Morgen', 'fan-DAHKH / MOR-khun'], ['What time is it?', 'Hoe laat is het?', 'hoo laht is ut'], ['Morning / Evening', 'Ochtend / Avond', 'OKH-tunt / AH-vont'], ['When does it open?', 'Hoe laat gaat het open?', 'hoo laht khaht ut OH-pun'],
      ['It is cold', 'Het is koud', 'ut is kowt'], ['It is snowing', 'Het sneeuwt', 'ut SNAY-oot'], ['It is raining', 'Het regent', 'ut RAY-khunt'], ['One, two, three', 'Een, twee, drie', 'ayn, tvay, dree']],
    help: [
      ['Help!', 'Help!', 'help'], ['Call an ambulance', 'Bel een ambulance', 'bel un ahm-buu-LAHN-suh'], ['Police', 'Politie', 'poh-LEET-see'], ['I need a doctor', 'Ik heb een dokter nodig', 'ik hep un DOK-ter NOH-dukh'],
      ['I am lost', 'Ik ben verdwaald', 'ik ben fer-DWAHLT'], ['I have lost my bag', 'Ik ben mijn tas kwijt', 'ik ben mayn tahs kvayt'], ['Emergency number: 112', 'Alarmnummer 112', 'ah-LARM-num-mer, ayn-ayn-tvay'], ['Watch out!', 'Pas op!', 'pahs op']],
    xmas: [
      ['Merry Christmas', 'Vrolijke kerst', 'FROH-luh-kuh kerst'], ['Happy New Year', 'Gelukkig nieuwjaar', 'khuh-LUK-ukh NEE-oo-yahr'], ['Beautiful!', 'Prachtig!', 'PRAKH-tukh'], ['Delicious!', 'Lekker!', 'LEK-ker'],
      ['We are from Singapore', 'Wij komen uit Singapore', 'vay KOH-mun owt SING-ah-pohr'], ['Have a nice day', 'Fijne dag', 'FAY-nuh dakh'], ['Enjoy your meal', 'Eet smakelijk', 'ayt SMAH-kuh-luk'], ['See you later', 'Tot straks', 'tot strahks']],
  } },
  de: { name: 'German', flag: '🇩🇪', voice: 'de-DE', note: 'Spoken in Frankfurt, Cologne, Bonn, Aachen and Munich. English is common in cities, but less so at market stalls.', topics: {
    basics: [
      ['Hello', 'Hallo / Guten Tag', 'HAH-loh / GOO-ten tahk'], ['Good morning', 'Guten Morgen', 'GOO-ten MOR-gen'], ['Good evening', 'Guten Abend', 'GOO-ten AH-bent'], ['Good night', 'Gute Nacht', 'GOO-tuh nahkht'],
      ['Goodbye', 'Tschüss / Auf Wiedersehen', 'chooss / owf VEE-der-zayn'], ['Yes / No', 'Ja / Nein', 'yah / nine'], ['Please', 'Bitte', 'BIT-tuh'], ['Thank you', 'Danke', 'DAHN-kuh']],
    polite: [
      ['Thank you very much', 'Vielen Dank', 'FEE-len dahnk'], ['You’re welcome', 'Gern geschehen', 'gairn guh-SHAY-en'], ['Excuse me', 'Entschuldigung', 'ent-SHOOL-di-goong'], ['Sorry', 'Es tut mir leid', 'es toot meer lite'],
      ['Do you speak English?', 'Sprechen Sie Englisch?', 'SHPREKH-en zee ENG-lish'], ['I don’t understand', 'Ich verstehe nicht', 'ikh fair-SHTAY-uh nikht'], ['Can you speak slowly?', 'Können Sie langsam sprechen?', 'KUR-nen zee LAHNG-zahm SHPREKH-en'], ['My name is …', 'Ich heiße …', 'ikh HY-suh']],
    around: [
      ['Where is the station?', 'Wo ist der Bahnhof?', 'voh ist dair BAHN-hohf'], ['Where is the bus stop?', 'Wo ist die Bushaltestelle?', 'voh ist dee BOOS-hal-tuh-shtel-luh'], ['Where does the tram stop?', 'Wo hält die Straßenbahn?', 'voh helt dee SHTRAH-sen-bahn'], ['Is it far?', 'Ist es weit?', 'ist es vite'],
      ['Left / Right', 'Links / Rechts', 'links / rekhts'], ['Straight on', 'Geradeaus', 'guh-RAH-duh-OWS'], ['Entrance / Exit', 'Eingang / Ausgang', 'INE-gahng / OWS-gahng'], ['Where is the toilet?', 'Wo ist die Toilette?', 'voh ist dee toy-LET-tuh']],
    train: [
      ['A ticket to Cologne', 'Eine Fahrkarte nach Köln', 'EYE-nuh FAHR-kar-tuh nahkh kurln'], ['Return', 'Hin und zurück', 'hin oont tsoo-RUEK'], ['Which platform?', 'Welches Gleis?', 'VEL-khes glice'], ['Does this train go to Bonn?', 'Fährt dieser Zug nach Bonn?', 'fairt DEE-zer tsook nahkh bon'],
      ['When does the train leave?', 'Wann fährt der Zug ab?', 'vahn fairt dair tsook ahp'], ['Is this seat free?', 'Ist dieser Platz frei?', 'ist DEE-zer plahts fry'], ['Delayed', 'Verspätet', 'fair-SHPAY-tet'], ['Change trains', 'Umsteigen', 'OOM-shty-gen']],
    food: [
      ['Is this halal?', 'Ist das halal?', 'ist dahs hah-LAHL'], ['Without pork, please', 'Ohne Schweinefleisch, bitte', 'OH-nuh SHVY-nuh-flysh'], ['Without alcohol?', 'Ohne Alkohol?', 'OH-nuh AL-koh-hol'], ['Is there gelatine in it?', 'Ist da Gelatine drin?', 'ist dah zheh-lah-TEE-nuh drin'],
      ['I am vegetarian', 'Ich bin Vegetarier', 'ikh bin veh-geh-TAH-ree-er'], ['A table for six, please', 'Einen Tisch für sechs, bitte', 'EYE-nen tish fuer zeks'], ['Water, please', 'Wasser, bitte', 'VAH-ser BIT-tuh'], ['The bill, please', 'Die Rechnung, bitte', 'dee REKH-noong']],
    shop: [
      ['How much is this?', 'Wie viel kostet das?', 'vee feel KOS-tet dahs'], ['Can I pay by card?', 'Kann ich mit Karte zahlen?', 'kahn ikh mit KAR-tuh TSAH-len'], ['Cash', 'Bargeld / bar', 'BAR-gelt / bar'], ['Too expensive', 'Zu teuer', 'tsoo TOY-er'],
      ['I’m just looking', 'Ich schaue nur', 'ikh SHOW-uh noor'], ['A bag, please', 'Eine Tüte, bitte', 'EYE-nuh TUE-tuh'], ['Open / Closed', 'Geöffnet / Geschlossen', 'guh-URF-net / guh-SHLOS-sen'], ['Receipt', 'Quittung / Kassenbon', 'KVIT-toong / KAHS-sen-bon']],
    hotel: [
      ['I have a reservation', 'Ich habe eine Reservierung', 'ikh HAH-buh EYE-nuh reh-zer-VEE-roong'], ['Check in', 'Einchecken', 'INE-chek-en'], ['When is breakfast?', 'Wann gibt es Frühstück?', 'vahn gipt es FRUE-shtuek'], ['The key', 'Der Schlüssel', 'dair SHLUE-sel'],
      ['The heating doesn’t work', 'Die Heizung funktioniert nicht', 'dee HY-tsoong foonk-tsyo-NEERT nikht'], ['Can we leave our luggage here?', 'Können wir unser Gepäck hier lassen?', 'KUR-nen veer OON-zer guh-PEK heer LAHS-sen'], ['What is the Wi-Fi password?', 'Wie ist das WLAN-Passwort?', 'vee ist dahs VAY-lahn PAHS-vort'], ['Room', 'Zimmer', 'TSIM-mer']],
    places: [
      ['Where is …?', 'Wo ist …?', 'voh ist'], ['City centre', 'Stadtmitte / Zentrum', 'SHTAHT-mit-tuh / TSEN-troom'], ['Mosque', 'Moschee', 'mo-SHAY'], ['Supermarket', 'Supermarkt', 'ZOO-per-markt'],
      ['Pharmacy', 'Apotheke', 'ah-poh-TAY-kuh'], ['Christmas market', 'Weihnachtsmarkt', 'VY-nahkhts-markt'], ['Museum', 'Museum', 'moo-ZAY-oom'], ['Old town', 'Altstadt', 'AHLT-shtaht']],
    time: [
      ['Today / Tomorrow', 'Heute / Morgen', 'HOY-tuh / MOR-gen'], ['What time is it?', 'Wie spät ist es?', 'vee shpayt ist es'], ['Morning / Evening', 'Morgen / Abend', 'MOR-gen / AH-bent'], ['When does it open?', 'Wann öffnet es?', 'vahn URF-net es'],
      ['It is cold', 'Es ist kalt', 'es ist kahlt'], ['It is snowing', 'Es schneit', 'es shnite'], ['It is raining', 'Es regnet', 'es RAYG-net'], ['One, two, three', 'Eins, zwei, drei', 'ines, tsvy, dry']],
    help: [
      ['Help!', 'Hilfe!', 'HIL-fuh'], ['Call an ambulance', 'Rufen Sie einen Krankenwagen', 'ROO-fen zee EYE-nen KRAHN-ken-vah-gen'], ['Police', 'Polizei', 'po-li-TSY'], ['I need a doctor', 'Ich brauche einen Arzt', 'ikh BROW-khuh EYE-nen artst'],
      ['I am lost', 'Ich habe mich verlaufen', 'ikh HAH-buh mikh fair-LOW-fen'], ['I have lost my bag', 'Ich habe meine Tasche verloren', 'ikh HAH-buh MY-nuh TAH-shuh fair-LOR-en'], ['Emergency number: 112', 'Notruf 112', 'NOHT-roof, ines-ines-tsvy'], ['Watch out!', 'Vorsicht!', 'FOR-zikht']],
    xmas: [
      ['Merry Christmas', 'Frohe Weihnachten', 'FROH-uh VY-nahkh-ten'], ['Happy New Year (before / after midnight)', 'Guten Rutsch! / Frohes neues Jahr', 'GOO-ten rootch / FROH-es NOY-es yahr'], ['Beautiful!', 'Wunderschön!', 'VOON-der-shurn'], ['Delicious!', 'Lecker!', 'LEK-er'],
      ['We are from Singapore', 'Wir kommen aus Singapur', 'veer KOM-men ows ZING-ah-poor'], ['Have a nice day', 'Schönen Tag noch', 'SHUR-nen tahk nokh'], ['Enjoy your meal', 'Guten Appetit', 'GOO-ten ah-peh-TEET'], ['See you later', 'Bis später', 'bis SHPAY-ter']],
  } },
};
