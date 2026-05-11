import React, { useState, useMemo, useEffect, useRef } from 'react';
import { 
  MapPin, Clock, Euro, Car, Bus, Train, Navigation, 
  Globe, Search, Star, Info, Map as MapIcon, X, Video, 
  Mountain, Palmtree, Utensils, Bike, Tent, Compass, Tag, Gem,
  MapPinned, LayoutGrid
} from 'lucide-react';

// --- VELIKA PODATKOVNA BAZA AKTIVNOSTI (40 aktivnosti) ---
const initialActivities = [
  {
    id: 1,
    title: 'Zipline Bovec (Učja)',
    titleEn: 'Zipline Bovec (Učja Canyon)',
    category: 'Adrenalin',
    budgetCategory: 'Srednje',
    basePrice: 65,
    premiumPrice: 120,
    duration: '2-3 ure',
    durationEn: '2-3 hours',
    transport: ['Avto', 'Avtobus'],
    imageUrl: '/image_cdd87a.jpg', // TVOJA LOKALNA SLIKA!
    description: 'Spustite se po najdaljšem zipline parku v Evropi nad kanjonom reke Učje. Nepozabna adrenalinska izkušnja s tremi različnimi jeklenicami.',
    descriptionEn: 'Descend down the longest zipline park in Europe above the Učja river canyon. An unforgettable adrenaline experience with three different cables.',
    premiumDescription: 'Privatni spust z osebnim inštruktorjem, profesionalnimi fotografijami in VIP prevozom do starta.',
    premiumDescriptionEn: 'Private descent with a personal instructor, professional photos, and VIP transport to the start.',
    lat: 46.3376,
    lng: 13.5516,
    videoUrl: 'https://www.youtube.com/embed/zHkE_z-f9X0',
    nearby: ['Gostilna Letni Vrt', 'Kajak center Bovec', 'Slap Boka']
  },
  {
    id: 2,
    title: 'Rafting na reki Soči',
    titleEn: 'Soca River Rafting',
    category: 'Avantura',
    budgetCategory: 'Srednje',
    basePrice: 55,
    premiumPrice: 95,
    duration: '3 ure',
    durationEn: '3 hours',
    transport: ['Avto', 'Avtobus'],
    imageUrl: 'https://images.unsplash.com/photo-1533651180995-bb9a44e99ee7?auto=format&fit=crop&w=800&q=80',
    description: 'Adrenalinski spust po smaragdni reki Soči. Primerno za začetnike in izkušene. Vključuje vso opremo in lokalnega vodnika.',
    descriptionEn: 'Adrenaline descent down the emerald Soča river. Suitable for beginners and experienced rafters. Includes all equipment and local guide.',
    premiumDescription: 'Privatni čoln samo za vašo skupino z vključenim piknikom ob reki in GoPro posnetki.',
    premiumDescriptionEn: 'Private boat just for your group with included riverside picnic and GoPro footage.',
    lat: 46.3242,
    lng: 13.5512,
    videoUrl: 'https://www.youtube.com/embed/3b1y8Dq-QkQ',
    nearby: ['Gostilna pod lipo', 'Kamp Polovnik']
  },
  {
    id: 3,
    title: 'Ogled Postojnske jame',
    titleEn: 'Postojna Cave Tour',
    category: 'Jamarstvo',
    budgetCategory: 'Nizkocenovno',
    basePrice: 30,
    premiumPrice: 150,
    duration: '2 uri',
    durationEn: '2 hours',
    transport: ['Avto', 'Avtobus', 'Vlak'],
    imageUrl: 'https://images.unsplash.com/photo-1627498457715-db1415df8a51?auto=format&fit=crop&w=800&q=80',
    description: 'Svetovno znana kraška jama, ki jo raziščete z vlakcem in peš. Oglejte si kapnike in edinstveno človeško ribico.',
    descriptionEn: 'World-famous karst cave explored by train and on foot. See the stalactites and the unique olm (human fish).',
    premiumDescription: 'Zasebni ogled jame z jamarjem izven rednih poti (treking) in obisk skritih rovov.',
    premiumDescriptionEn: 'Private cave tour with a caver off the regular paths (trekking) and visiting hidden tunnels.',
    lat: 45.7830,
    lng: 14.2038,
    videoUrl: 'https://www.youtube.com/embed/XqE_c5n-78A',
    nearby: ['Predjamski grad', 'Restavracija Proteus']
  },
  {
    id: 4,
    title: 'Degustacija vin v Brdih',
    titleEn: 'Wine Tasting in Goriška Brda',
    category: 'Kulinarika',
    budgetCategory: 'Srednje',
    basePrice: 45,
    premiumPrice: 120,
    duration: '4 ure',
    durationEn: '4 hours',
    transport: ['Avto', 'Lastni prevoz'],
    imageUrl: 'https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?auto=format&fit=crop&w=800&q=80',
    description: 'Spoznajte slovensko Toskano. Degustacija 5 lokalnih vin z narezkom domačih mesnin in sirov v priznani kleti.',
    descriptionEn: 'Meet the Slovenian Tuscany. Tasting of 5 local wines with a platter of homemade meats and cheeses in a renowned cellar.',
    premiumDescription: 'VIP degustacija z vinogradnikom osebno, ogled kleti in večerja s 5 hodi.',
    premiumDescriptionEn: 'VIP tasting with the winemaker personally, cellar tour and 5-course dinner.',
    lat: 45.9961,
    lng: 13.5323,
    videoUrl: '',
    nearby: ['Razgledni stolp Gonjače', 'Dvorec Gredič']
  },
  {
    id: 5,
    title: 'Pohod na Triglav (2 dni)',
    titleEn: 'Mount Triglav Hike (2 days)',
    category: 'Pohodništvo',
    budgetCategory: 'Luksuzno',
    basePrice: 180,
    premiumPrice: 280,
    duration: '2 dni',
    durationEn: '2 days',
    transport: ['Avto', 'Avtobus'],
    imageUrl: 'https://images.unsplash.com/photo-1543328226-724bc99bc7b5?auto=format&fit=crop&w=800&q=80',
    description: 'Osvojite najvišji vrh Slovenije (2864m) z izkušenim planinskim vodnikom. Vključeno spanje v koči in oprema.',
    descriptionEn: 'Conquer the highest peak of Slovenia (2864m) with an experienced mountain guide. Includes hut sleep and equipment.',
    premiumDescription: 'Zasebni gorski vodnik 1-na-1, vključena vsa hrana in izposoja vrhunske opreme.',
    premiumDescriptionEn: 'Private mountain guide 1-on-1, all food included and premium equipment rental.',
    lat: 46.3783,
    lng: 13.8366,
    videoUrl: '',
    nearby: ['Bled', 'Dolina Vrata']
  },
  {
    id: 6,
    title: 'Najem SUPa na Bledu',
    titleEn: 'SUP Rental on Lake Bled',
    category: 'Narava',
    budgetCategory: 'Nizkocenovno',
    basePrice: 15,
    premiumPrice: 50,
    duration: '2 uri',
    durationEn: '2 hours',
    transport: ['Avto', 'Avtobus', 'Vlak'],
    imageUrl: 'https://images.unsplash.com/photo-1502011082531-df1f88701e67?auto=format&fit=crop&w=800&q=80',
    description: 'Najemite SUP in samostojno raziščite Blejsko jezero. Veslajte do otoka in uživajte v razgledu na grad.',
    descriptionEn: 'Rent a SUP and explore Lake Bled independently. Paddle to the island and enjoy the view of the castle.',
    premiumDescription: 'Voden SUP izlet ob sončnem vzhodu z inštruktorjem in zajtrkom na obali.',
    premiumDescriptionEn: 'Guided SUP tour at sunrise with an instructor and breakfast on the shore.',
    lat: 46.3625,
    lng: 14.0938,
    videoUrl: '',
    nearby: ['Blejski Grad', 'Kremšnita pri Parku']
  },
  {
    id: 7,
    title: 'Kolesarjenje Parenzana',
    titleEn: 'Cycling Parenzana Trail',
    category: 'Kolesarstvo',
    budgetCategory: 'Nizkocenovno',
    basePrice: 25,
    premiumPrice: 70,
    duration: '5 ur',
    durationEn: '5 hours',
    transport: ['Avto', 'Avtobus'],
    imageUrl: 'https://images.unsplash.com/photo-1471506480208-91b3a4cc78be?auto=format&fit=crop&w=800&q=80',
    description: 'Kolesarjenje po nekdanji železniški progi ob slovenski obali, skozi tunele in mimo oljčnih nasadov.',
    descriptionEn: 'Cycling along the former railway line on the Slovenian coast, through tunnels and past olive groves.',
    premiumDescription: 'Najem električnega kolesa (E-bike) in lokalni kulinarični postanek (pršut in vino).',
    premiumDescriptionEn: 'Electric bike (E-bike) rental and a local culinary stop (prosciutto and wine).',
    lat: 45.5283,
    lng: 13.6672,
    videoUrl: '',
    nearby: ['Sečoveljske soline', 'Mesto Piran']
  },
  {
    id: 8,
    title: 'Zgodovinski ogled Ljubljane',
    titleEn: 'Ljubljana History Walk',
    category: 'Zgodovina',
    budgetCategory: 'Nizkocenovno',
    basePrice: 15,
    premiumPrice: 60,
    duration: '2 uri',
    durationEn: '2 hours',
    transport: ['Avto', 'Avtobus', 'Vlak'],
    imageUrl: 'https://images.unsplash.com/photo-1558641976-5975dbb13b19?auto=format&fit=crop&w=800&q=80',
    description: 'Spoznajte zgodovino zmajskega mesta. Peš ogled centra, Prešernovega trga in vzpon na Ljubljanski grad.',
    descriptionEn: 'Discover the history of the dragon city. Walking tour of the center, Prešeren Square and ascent to Ljubljana Castle.',
    premiumDescription: 'Privatni vodič z vključeno vožnjo z ladjico in kulinaričnim prigrizkom na tržnici.',
    premiumDescriptionEn: 'Private guide with included boat ride and a culinary snack at the market.',
    lat: 46.0569,
    lng: 14.5058,
    videoUrl: '',
    nearby: ['Odprta kuhna', 'Nebotičnik', 'Tivoli']
  },
  {
    id: 9,
    title: 'Soteskanje (Canyoning) Sušec',
    titleEn: 'Canyoning Sušec',
    category: 'Avantura',
    budgetCategory: 'Srednje',
    basePrice: 60,
    premiumPrice: 110,
    duration: '3 ure',
    durationEn: '3 hours',
    transport: ['Avto', 'Lastni prevoz'],
    imageUrl: 'https://images.unsplash.com/photo-1516480572839-8fcbd3ed82b8?auto=format&fit=crop&w=800&q=80',
    description: 'Skakanje v tolmune, drsenje po naravnih toboganih in plavanje v kristalno čisti vodi. Zabava za vso družino.',
    descriptionEn: 'Jumping into pools, sliding down natural water slides and swimming in crystal clear water. Fun for the whole family.',
    premiumDescription: 'Manjša privatna skupina, snemanje z dronom in prigrizek po končani turi.',
    premiumDescriptionEn: 'Small private group, drone recording and a snack after the tour.',
    lat: 46.3115,
    lng: 13.4981,
    videoUrl: '',
    nearby: ['Bovec', 'Slap Boka']
  },
  {
    id: 10,
    title: 'Opazovanje medvedov v Kočevju',
    titleEn: 'Bear Watching in Kočevje',
    category: 'Narava',
    budgetCategory: 'Luksuzno',
    basePrice: 120,
    premiumPrice: 200,
    duration: '4-5 ur',
    durationEn: '4-5 hours',
    transport: ['Avto'],
    imageUrl: 'https://images.unsplash.com/photo-1530594383401-2a62886477e6?auto=format&fit=crop&w=800&q=80',
    description: 'Iz varne opazovalnice globoko v gozdu boste v naravnem okolju opazovali rjavega medveda in druge divje živali.',
    descriptionEn: 'From a safe observatory deep in the forest, you will observe brown bears and other wildlife in their natural habitat.',
    premiumDescription: 'Spremljava profesionalnega naravovarstvenika, prevoz s terenskim vozilom in nočno opazovanje z IR kamero.',
    premiumDescriptionEn: 'Accompanied by a professional conservationist, 4x4 transport and night observation with an IR camera.',
    lat: 45.6420,
    lng: 14.8624,
    videoUrl: '',
    nearby: ['Kočevsko jezero', 'Pragozd Krokar']
  },
  {
    id: 11,
    title: 'Ogled Škocjanskih jam',
    titleEn: 'Škocjan Caves Tour',
    category: 'Jamarstvo',
    budgetCategory: 'Nizkocenovno',
    basePrice: 24,
    premiumPrice: 80,
    duration: '2.5 ure',
    durationEn: '2.5 hours',
    transport: ['Avto', 'Avtobus'],
    imageUrl: 'https://images.unsplash.com/photo-1549429597-2007802b794f?auto=format&fit=crop&w=800&q=80',
    description: 'Sprehod skozi največji podzemni kanjon v Evropi, ki je pod zaščito Unesca. Osupljiva reka Reka in ogromne podzemne dvorane.',
    descriptionEn: 'Walk through the largest underground canyon in Europe, a UNESCO site. Stunning Reka river and massive underground chambers.',
    premiumDescription: 'Ekskluziven ogled po zaprtih poteh (Martelova dvorana) z jamarskim vodnikom.',
    premiumDescriptionEn: 'Exclusive tour on closed paths (Martel chamber) with a cave guide.',
    lat: 45.6631,
    lng: 13.9892,
    videoUrl: '',
    nearby: ['Lipica', 'Divača']
  },
  {
    id: 12,
    title: 'Pohod po Veliki planini',
    titleEn: 'Velika Planina Hike',
    category: 'Pohodništvo',
    budgetCategory: 'Nizkocenovno',
    basePrice: 20,
    premiumPrice: 60,
    duration: 'Pol dneva',
    durationEn: 'Half day',
    transport: ['Avto', 'Avtobus'],
    imageUrl: 'https://images.unsplash.com/photo-1626017180295-a228fdd642fc?auto=format&fit=crop&w=800&q=80',
    description: 'Vožnja z nihalko na vrh in sprehod med idiličnimi pastirskimi kočami. Poskusite tradicionalni trnič in kislo mleko.',
    descriptionEn: 'Cable car ride to the top and walk among idyllic shepherd huts. Try traditional trnič cheese and sour milk.',
    premiumDescription: 'Pohod z lokalnim pastirjem, delavnica izdelave sira in kosilo v privatni koči.',
    premiumDescriptionEn: 'Hike with a local shepherd, cheese-making workshop, and lunch in a private hut.',
    lat: 46.2974,
    lng: 14.6508,
    videoUrl: '',
    nearby: ['Kamniška Bistrica', 'Dolina Kamniške bele']
  },
  {
    id: 13,
    title: 'Bungee Jumping Solkan',
    titleEn: 'Bungee Jumping Solkan',
    category: 'Adrenalin',
    budgetCategory: 'Srednje',
    basePrice: 70,
    premiumPrice: 100,
    duration: '1 ura',
    durationEn: '1 hour',
    transport: ['Avto', 'Vlak'],
    imageUrl: 'https://images.unsplash.com/photo-1528650743662-793dbb72bc25?auto=format&fit=crop&w=800&q=80',
    description: 'Skok s 55-metrskega Solkanskega mostu naravnost proti smaragdni reki Soči. Edini bungee jumping v Sloveniji.',
    descriptionEn: 'Jump from the 55-meter Solkan bridge straight towards the emerald Soča river. The only bungee jumping in Slovenia.',
    premiumDescription: 'Vključen profesionalni video skoka iz več zornih kotov in majica za spomin.',
    premiumDescriptionEn: 'Included professional video of the jump from multiple angles and a souvenir t-shirt.',
    lat: 45.9786,
    lng: 13.6515,
    videoUrl: '',
    nearby: ['Gostilna Žeja', 'Sveta Gora']
  },
  {
    id: 14,
    title: 'Najstarejša trta v Mariboru',
    titleEn: 'Oldest Vine in Maribor',
    category: 'Kulinarika',
    budgetCategory: 'Nizkocenovno',
    basePrice: 15,
    premiumPrice: 40,
    duration: '1.5 ure',
    durationEn: '1.5 hours',
    transport: ['Avto', 'Vlak', 'Avtobus'],
    imageUrl: 'https://images.unsplash.com/photo-1546198533-3112a6479fcc?auto=format&fit=crop&w=800&q=80',
    description: 'Ogled več kot 400 let stare trte, vpisane v Guinnessovo knjigo rekordov, ter degustacija štajerskih vin v Hiši Stare trte.',
    descriptionEn: 'Visit the over 400-year-old vine, listed in the Guinness Book of Records, and taste Styrian wines in the Old Vine House.',
    premiumDescription: 'Privatna sommelier degustacija premium štajerskih vin s prigrizki.',
    premiumDescriptionEn: 'Private sommelier tasting of premium Styrian wines with snacks.',
    lat: 46.5562,
    lng: 15.6445,
    videoUrl: '',
    nearby: ['Pohorje', 'Mariborski grad']
  },
  {
    id: 15,
    title: 'Gorsko kolesarjenje Krvavec',
    titleEn: 'Mountain Biking Krvavec',
    category: 'Kolesarstvo',
    budgetCategory: 'Srednje',
    basePrice: 45,
    premiumPrice: 90,
    duration: '4 ure',
    durationEn: '4 hours',
    transport: ['Avto'],
    imageUrl: 'https://images.unsplash.com/photo-1575859599299-906d9101fc4e?auto=format&fit=crop&w=800&q=80',
    description: 'Spustite se po urejenih kolesarskih progah Bike Parka Krvavec. Vključuje dnevno karto za žičnico in najem kolesa.',
    descriptionEn: 'Descend down the maintained cycling trails of Bike Park Krvavec. Includes a daily lift pass and bike rental.',
    premiumDescription: 'Najem vrhunskega full-suspension kolesa in osebni inštruktor za spuste.',
    premiumDescriptionEn: 'Rental of a premium full-suspension bike and a personal downhill instructor.',
    lat: 46.2977,
    lng: 14.5323,
    videoUrl: '',
    nearby: ['Cerklje na Gorenjskem', 'Krvavec']
  },
  {
    id: 16,
    title: 'Jadralno padalstvo Bohinj',
    titleEn: 'Paragliding Bohinj',
    category: 'Adrenalin',
    budgetCategory: 'Luksuzno',
    basePrice: 110,
    premiumPrice: 160,
    duration: '2 uri',
    durationEn: '2 hours',
    transport: ['Avto', 'Avtobus'],
    imageUrl: 'https://images.unsplash.com/photo-1506822207399-e93cf8419bf3?auto=format&fit=crop&w=800&q=80',
    description: 'Tandemski polet z Vogla naravnost nad Bohinjsko jezero. Uživajte v ptičji perspektivi Triglavskega narodnega parka.',
    descriptionEn: 'Tandem flight from Vogel straight over Lake Bohinj. Enjoy a bird\'s eye view of the Triglav National Park.',
    premiumDescription: 'Daljši akrobatski polet s snemanjem in šampanjcem po pristanku.',
    premiumDescriptionEn: 'A longer acrobatic flight with recording and champagne upon landing.',
    lat: 46.2555,
    lng: 13.8344,
    videoUrl: '',
    nearby: ['Slap Savica', 'Ribčev Laz']
  },
  {
    id: 17,
    title: 'Lov na tartufe v Istri',
    titleEn: 'Truffle Hunting in Istria',
    category: 'Kulinarika',
    budgetCategory: 'Luksuzno',
    basePrice: 90,
    premiumPrice: 150,
    duration: '3 ure',
    durationEn: '3 hours',
    transport: ['Avto'],
    imageUrl: 'https://images.unsplash.com/photo-1601614397731-030a581e05da?auto=format&fit=crop&w=800&q=80',
    description: 'Podajte se v gozd s profesionalnim lovcem in izkušenimi psi iskalci ter odkrijte skrite tartufe, ki jim sledi okusna degustacija.',
    descriptionEn: 'Head into the forest with a professional hunter and experienced tracking dogs to discover hidden truffles, followed by a tasting.',
    premiumDescription: 'Kosilo s 4 hodi, kjer so sveže najdeni tartufi glavna sestavina vseh jedi.',
    premiumDescriptionEn: 'A 4-course lunch where freshly found truffles are the main ingredient of all dishes.',
    lat: 45.4851,
    lng: 13.7915,
    videoUrl: '',
    nearby: ['Koper', 'Marezige']
  },
  {
    id: 18,
    title: 'Ogled Lipice',
    titleEn: 'Lipica Stud Farm Tour',
    category: 'Zgodovina',
    budgetCategory: 'Nizkocenovno',
    basePrice: 18,
    premiumPrice: 60,
    duration: '2 uri',
    durationEn: '2 hours',
    transport: ['Avto', 'Avtobus'],
    imageUrl: 'https://images.unsplash.com/photo-1599818815124-7c980fc85d77?auto=format&fit=crop&w=800&q=80',
    description: 'Obiščite zibelko belih lipicancev. Ogled najstarejše evropske kobilarne z vključenim ogledom treninga klasične šole jahanja.',
    descriptionEn: 'Visit the cradle of white Lipizzaner horses. Tour of the oldest European stud farm with an included viewing of classical riding training.',
    premiumDescription: 'Zasebna vožnja s kočijo po posestvu in druženje s konji.',
    premiumDescriptionEn: 'Private carriage ride around the estate and interacting with the horses.',
    lat: 45.6669,
    lng: 13.8821,
    videoUrl: '',
    nearby: ['Dolina Glinščice', 'Lokev']
  },
  {
    id: 19,
    title: 'Kajak v rudniku Peca',
    titleEn: 'Underground Kayaking in Peca',
    category: 'Avantura',
    budgetCategory: 'Srednje',
    basePrice: 55,
    premiumPrice: 85,
    duration: '4 ure',
    durationEn: '4 hours',
    transport: ['Avto'],
    imageUrl: 'https://images.unsplash.com/photo-1533575916327-18335f29910c?auto=format&fit=crop&w=800&q=80',
    description: 'Edinstvena izkušnja! Veslanje s kajaki po poplavljenih podzemnih rovih opuščenega rudnika svinca in cinka na Koroškem.',
    descriptionEn: 'Unique experience! Kayaking through flooded underground tunnels of an abandoned lead and zinc mine in Koroška.',
    premiumDescription: 'Dodatna podzemna kolesarska tura po suhih delih rudnika.',
    premiumDescriptionEn: 'Additional underground cycling tour through the dry parts of the mine.',
    lat: 46.5050,
    lng: 14.8510,
    videoUrl: '',
    nearby: ['Gora Peca', 'Mežica']
  },
  {
    id: 20,
    title: 'Sprehod skozi sotesko Vintgar',
    titleEn: 'Vintgar Gorge Walk',
    category: 'Narava',
    budgetCategory: 'Nizkocenovno',
    basePrice: 10,
    premiumPrice: 35,
    duration: '1.5 ure',
    durationEn: '1.5 hours',
    transport: ['Avto', 'Avtobus'],
    imageUrl: 'https://images.unsplash.com/photo-1627473550346-608670b8a2e1?auto=format&fit=crop&w=800&q=80',
    description: 'Slikovit sprehod po lesenih galerijah nad divjo reko Radovno, ki se zaključi pri čudovitem slapu Šum.',
    descriptionEn: 'A picturesque walk on wooden galleries above the wild Radovna river, ending at the beautiful Šum waterfall.',
    premiumDescription: 'Zasebni botanični in geološki ogled z lokalnim vodnikom.',
    premiumDescriptionEn: 'Private botanical and geological tour with a local guide.',
    lat: 46.3916,
    lng: 14.0833,
    videoUrl: '',
    nearby: ['Bled', 'Gostilna Vintgar']
  },
  // NOVIH 20 AKTIVNOSTI:
  {
    id: 21,
    title: 'Ogled Blejskega gradu',
    titleEn: 'Bled Castle Tour',
    category: 'Zgodovina',
    budgetCategory: 'Nizkocenovno',
    basePrice: 17,
    premiumPrice: 55,
    duration: '2 uri',
    durationEn: '2 hours',
    transport: ['Avto', 'Avtobus'],
    imageUrl: 'https://images.unsplash.com/photo-1518182170546-07fb61fa70aa?auto=format&fit=crop&w=800&q=80',
    description: 'Raziščite najstarejši grad v Sloveniji z osupljivim pogledom na jezero. Obiščite grajsko tiskarno in klet.',
    descriptionEn: 'Explore the oldest castle in Slovenia with a stunning view of the lake. Visit the castle printing works and cellar.',
    premiumDescription: 'Vodenje v starinskih kostumih, sabljanje in degustacija penin na grajski terasi.',
    premiumDescriptionEn: 'Guided tour in vintage costumes, fencing and sparkling wine tasting on the castle terrace.',
    lat: 46.3692,
    lng: 14.1009,
    videoUrl: '',
    nearby: ['Kavarna Park', 'Blejski Vintgar']
  },
  {
    id: 22,
    title: 'Pustolovski park Geoss',
    titleEn: 'Adventure Park Geoss',
    category: 'Adrenalin',
    budgetCategory: 'Nizkocenovno',
    basePrice: 22,
    premiumPrice: 45,
    duration: '3 ure',
    durationEn: '3 hours',
    transport: ['Avto'],
    imageUrl: 'https://images.unsplash.com/photo-1544607730-80a5eab663e2?auto=format&fit=crop&w=800&q=80',
    description: 'Premagujte ovire visoko v krošnjah dreves v samem geometričnem središču Slovenije.',
    descriptionEn: 'Overcome obstacles high in the treetops in the very geometric center of Slovenia.',
    premiumDescription: 'Spremljava profesionalnega inštruktorja na najtežjih progah in neomejen spust po največjem ziplinu.',
    premiumDescriptionEn: 'Accompanied by a professional instructor on the hardest routes and unlimited descent on the biggest zipline.',
    lat: 46.1205,
    lng: 14.8143,
    videoUrl: '',
    nearby: ['Središče GEOSS', 'Vače']
  },
  {
    id: 23,
    title: 'Jahanje konj v naravi',
    titleEn: 'Horseback Riding in Nature',
    category: 'Narava',
    budgetCategory: 'Srednje',
    basePrice: 40,
    premiumPrice: 90,
    duration: '2 uri',
    durationEn: '2 hours',
    transport: ['Avto'],
    imageUrl: 'https://images.unsplash.com/photo-1553198590-482f3a61f52b?auto=format&fit=crop&w=800&q=80',
    description: 'Sproščeno jahanje po gozdnih poteh in čez travnike, primerno za začetnike in izkušene jahače.',
    descriptionEn: 'Relaxed horseback riding along forest paths and across meadows, suitable for beginners and experienced riders.',
    premiumDescription: 'Celodnevna terenska ježa z vključenim piknikom in kopanjem s konji v reki.',
    premiumDescriptionEn: 'Full-day trail riding with a picnic and swimming with horses in the river.',
    lat: 46.2234,
    lng: 14.3541,
    videoUrl: '',
    nearby: ['Kranj', 'Šenčur']
  },
  {
    id: 24,
    title: 'Ogled rudnika Idrija',
    titleEn: 'Idrija Mercury Mine Tour',
    category: 'Zgodovina',
    budgetCategory: 'Nizkocenovno',
    basePrice: 20,
    premiumPrice: 50,
    duration: '1.5 ure',
    durationEn: '1.5 hours',
    transport: ['Avto', 'Avtobus'],
    imageUrl: 'https://images.unsplash.com/photo-1605389659020-ea01bc5ea9da?auto=format&fit=crop&w=800&q=80',
    description: 'Spustite se v drugi največji rudnik živega srebra na svetu in doživite težaško življenje rudarjev.',
    descriptionEn: 'Descend into the second largest mercury mine in the world and experience the hard life of miners.',
    premiumDescription: 'Kulinarični rudarski meni z znamenitimi idrijskimi žlikrofi ob koncu ogleda.',
    premiumDescriptionEn: 'Culinary mining menu with the famous Idrija žlikrofi at the end of the tour.',
    lat: 46.0021,
    lng: 14.0264,
    videoUrl: '',
    nearby: ['Grad Gewerkenegg', 'Klavže']
  },
  {
    id: 25,
    title: 'Jadranje ob slovenski obali',
    titleEn: 'Sailing the Slovenian Coast',
    category: 'Avantura',
    budgetCategory: 'Luksuzno',
    basePrice: 150,
    premiumPrice: 350,
    duration: 'Pol dneva',
    durationEn: 'Half day',
    transport: ['Avto', 'Avtobus'],
    imageUrl: 'https://images.unsplash.com/photo-1500051638674-ff996a0ec29e?auto=format&fit=crop&w=800&q=80',
    description: 'Najem jadrnice s skiperjem za raziskovanje Piranskega zaliva in slovenske obale iz morske perspektive.',
    descriptionEn: 'Rent a sailboat with a skipper to explore the Bay of Piran and the Slovenian coast from a sea perspective.',
    premiumDescription: 'Večerna romantična plovba ob sončnem zahodu s postrežbo svežih morskih sadežev in šampanjcem.',
    premiumDescriptionEn: 'Evening romantic sunset cruise serving fresh seafood and champagne.',
    lat: 45.5146,
    lng: 13.5901,
    videoUrl: '',
    nearby: ['Piran', 'Portorož']
  },
  {
    id: 26,
    title: 'Zipline Dolinka (Bled)',
    titleEn: 'Zipline Dolinka (Bled)',
    category: 'Adrenalin',
    budgetCategory: 'Srednje',
    basePrice: 65,
    premiumPrice: 95,
    duration: '2.5 ure',
    durationEn: '2.5 hours',
    transport: ['Avto', 'Avtobus'],
    imageUrl: 'https://images.unsplash.com/photo-1588691524368-84226d790471?auto=format&fit=crop&w=800&q=80',
    description: 'Sedem jeklenic v skupni dolžini 4 km ponuja ekološko naravnano adrenalinsko letenje nad reko Savo Dolinko.',
    descriptionEn: 'Seven steel cables with a total length of 4 km offer an eco-friendly adrenaline flight over the Sava Dolinka river.',
    premiumDescription: 'Privatni inštruktor in vključeni profesionalni GoPro posnetki celotnega poleta.',
    premiumDescriptionEn: 'Private instructor and included professional GoPro footage of the entire flight.',
    lat: 46.3811,
    lng: 14.1169,
    videoUrl: '',
    nearby: ['Blejsko jezero', 'Radovljica']
  },
  {
    id: 27,
    title: 'Kulinarični sprehod v Ljubljani',
    titleEn: 'Ljubljana Food Tour',
    category: 'Kulinarika',
    budgetCategory: 'Srednje',
    basePrice: 75,
    premiumPrice: 130,
    duration: '3.5 ure',
    durationEn: '3.5 hours',
    transport: ['Avto', 'Vlak', 'Avtobus'],
    imageUrl: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=800&q=80',
    description: 'Okušanje tradicionalnih slovenskih jedi v 5 različnih skritih lokalnih restavracijah s spremljavo vin.',
    descriptionEn: 'Tasting traditional Slovenian dishes in 5 different hidden local restaurants paired with wines.',
    premiumDescription: 'Zasebni chef, ki vas vodi na tržnico, nato pa ekskluzivno za vas skuha večerjo.',
    premiumDescriptionEn: 'A private chef guides you to the market, and then exclusively cooks dinner for you.',
    lat: 46.0505,
    lng: 14.5065,
    videoUrl: '',
    nearby: ['Prešernov trg', 'Tromostovje']
  },
  {
    id: 28,
    title: 'Raziskovanje Križne jame z ladjico',
    titleEn: 'Križna Cave Boat Tour',
    category: 'Jamarstvo',
    budgetCategory: 'Srednje',
    basePrice: 55,
    premiumPrice: 110,
    duration: '4 ure',
    durationEn: '4 hours',
    transport: ['Avto'],
    imageUrl: 'https://images.unsplash.com/photo-1563836798-2cb63d76b1f2?auto=format&fit=crop&w=800&q=80',
    description: 'Vožnja s čolnom po podzemnih jezerih v eni izmed najlepših vodnih jam na svetu. Brez električne razsvetljave!',
    descriptionEn: 'Boat ride on underground lakes in one of the most beautiful water caves in the world. No electric lighting!',
    premiumDescription: 'Ekskluzivna 7-urna avantura skozi 20 podzemnih jezer vse do Kalvarije.',
    premiumDescriptionEn: 'Exclusive 7-hour adventure through 20 underground lakes all the way to Calvary.',
    lat: 45.7481,
    lng: 14.4682,
    videoUrl: '',
    nearby: ['Cerknica', 'Cerkniško jezero']
  },
  {
    id: 29,
    title: 'E-Kolesarjenje v Goriških Brdih',
    titleEn: 'E-Biking in Goriška Brda',
    category: 'Kolesarstvo',
    budgetCategory: 'Srednje',
    basePrice: 45,
    premiumPrice: 85,
    duration: 'Pol dneva',
    durationEn: 'Half day',
    transport: ['Avto', 'Avtobus'],
    imageUrl: 'https://images.unsplash.com/photo-1541625602330-2277a4c46182?auto=format&fit=crop&w=800&q=80',
    description: 'Kolesarjenje z električnimi kolesi med vinogradi in slikovitimi vasicami. Premagajte hribe brez napora.',
    descriptionEn: 'Cycling with electric bikes among vineyards and picturesque villages. Conquer hills effortlessly.',
    premiumDescription: 'Voden izlet s postankom pri priznanem vinarju za kosilo in degustacijo.',
    premiumDescriptionEn: 'Guided tour with a stop at a renowned winemaker for lunch and tasting.',
    lat: 45.9965,
    lng: 13.5332,
    videoUrl: '',
    nearby: ['Dobrovo', 'Šmartno']
  },
  {
    id: 30,
    title: 'Skok s padalom (Bovec)',
    titleEn: 'Skydiving in Bovec',
    category: 'Adrenalin',
    budgetCategory: 'Luksuzno',
    basePrice: 220,
    premiumPrice: 320,
    duration: '2 uri',
    durationEn: '2 hours',
    transport: ['Avto', 'Avtobus'],
    imageUrl: 'https://images.unsplash.com/photo-1521685376176-788939b4b0e5?auto=format&fit=crop&w=800&q=80',
    description: 'Sprostite adrenalin pri padalskem tandemskem skoku iz višine 4000 metrov nad Julijskimi Alpami.',
    descriptionEn: 'Release the adrenaline in a tandem skydive from 4000 meters above the Julian Alps.',
    premiumDescription: 'Vključen skok ob sončnem zahodu in snemanje z zunanjim snemalcem padalcem.',
    premiumDescriptionEn: 'Sunset jump included with recording by an external skydiver cameraman.',
    lat: 46.3297,
    lng: 13.5413,
    videoUrl: '',
    nearby: ['Bovec', 'Sotočje Soče in Koritnice']
  },
  {
    id: 31,
    title: 'Pohod po Logarski dolini',
    titleEn: 'Logar Valley Hike',
    category: 'Pohodništvo',
    budgetCategory: 'Nizkocenovno',
    basePrice: 15,
    premiumPrice: 50,
    duration: '3 ure',
    durationEn: '3 hours',
    transport: ['Avto'],
    imageUrl: 'https://images.unsplash.com/photo-1618330999557-41484ce9b775?auto=format&fit=crop&w=800&q=80',
    description: 'Sprehod po pravljični ledeniški dolini, ki se zaključi pri impresivnem 90-metrskem slapu Rinka.',
    descriptionEn: 'A walk through a fairy-tale glacial valley, ending at the impressive 90-meter Rinka waterfall.',
    premiumDescription: 'Vodeni ogled z zeliščarjem in tradicionalno pastirsko kosilo na turistični kmetiji.',
    premiumDescriptionEn: 'Guided tour with an herbalist and a traditional shepherd lunch at a tourist farm.',
    lat: 46.3980,
    lng: 14.6190,
    videoUrl: '',
    nearby: ['Slap Rinka', 'Solčava']
  },
  {
    id: 32,
    title: 'Obisk solin v Sečovljah',
    titleEn: 'Sečovlje Salina Visit',
    category: 'Narava',
    budgetCategory: 'Nizkocenovno',
    basePrice: 12,
    premiumPrice: 40,
    duration: '2 uri',
    durationEn: '2 hours',
    transport: ['Avto', 'Avtobus', 'Kolo'],
    imageUrl: 'https://images.unsplash.com/photo-1565551944837-9d7a2cd534ed?auto=format&fit=crop&w=800&q=80',
    description: 'Spoznajte 700 let staro tradicijo pridelave soli in opazujte edinstvene ptice v krajinskem parku.',
    descriptionEn: 'Learn about the 700-year-old tradition of salt production and observe unique birds in the landscape park.',
    premiumDescription: 'Uporaba solinskih blaten in kopanje v slanici v wellnessu na prostem Lepa Vida.',
    premiumDescriptionEn: 'Use of salt muds and bathing in brine at the Lepa Vida outdoor wellness.',
    lat: 45.4947,
    lng: 13.6169,
    videoUrl: '',
    nearby: ['Portorož', 'Krajinski park Strunjan']
  },
  {
    id: 33,
    title: 'Plezanje v Ospu',
    titleEn: 'Rock Climbing in Osp',
    category: 'Avantura',
    budgetCategory: 'Srednje',
    basePrice: 50,
    premiumPrice: 95,
    duration: 'Pol dneva',
    durationEn: 'Half day',
    transport: ['Avto'],
    imageUrl: 'https://images.unsplash.com/photo-1522163182402-834f871fd851?auto=format&fit=crop&w=800&q=80',
    description: 'Športno plezanje na znameniti kraški steni, ki privablja plezalce z vsega sveta. Primerno za vse ravni.',
    descriptionEn: 'Sport climbing on the famous karst wall that attracts climbers from all over the world. Suitable for all levels.',
    premiumDescription: 'Privatni inštruktor 1-na-1 in izposoja celotne profesionalne plezalne opreme.',
    premiumDescriptionEn: 'Private 1-on-1 instructor and rental of all professional climbing equipment.',
    lat: 45.5683,
    lng: 13.8569,
    videoUrl: '',
    nearby: ['Črni Kal', 'Grad Socerb']
  },
  {
    id: 34,
    title: 'Soteskanje v Fratarici',
    titleEn: 'Canyoning in Fratarica',
    category: 'Adrenalin',
    budgetCategory: 'Luksuzno',
    basePrice: 90,
    premiumPrice: 140,
    duration: '4 ure',
    durationEn: '4 hours',
    transport: ['Avto'],
    imageUrl: 'https://images.unsplash.com/photo-1509937528035-ad76254b0356?auto=format&fit=crop&w=800&q=80',
    description: 'Zahtevno soteskanje z obvezno uporabo vrvi in spuščanjem po osupljivem 48-metrskem slapu Parabola.',
    descriptionEn: 'Demanding canyoning with mandatory use of ropes and rappelling down the stunning 48-meter Parabola waterfall.',
    premiumDescription: 'Najboljša neoprenska oprema, privatni izkušeni gorski vodnik in energijski obroki.',
    premiumDescriptionEn: 'Best neoprene equipment, private experienced mountain guide, and energy meals.',
    lat: 46.3667,
    lng: 13.6001,
    videoUrl: '',
    nearby: ['Log pod Mangartom', 'Mangartsko sedlo']
  },
  {
    id: 35,
    title: 'Ogled bolnice Franja',
    titleEn: 'Franja Partisan Hospital',
    category: 'Zgodovina',
    budgetCategory: 'Nizkocenovno',
    basePrice: 10,
    premiumPrice: 30,
    duration: '2 uri',
    durationEn: '2 hours',
    transport: ['Avto', 'Avtobus'],
    imageUrl: 'https://images.unsplash.com/photo-1584346808722-6b94eb384c5a?auto=format&fit=crop&w=800&q=80',
    description: 'Obiščite skrito partizansko bolnišnico v soteski Pasice, ki je izjemen spomenik humanosti iz 2. svetovne vojne.',
    descriptionEn: 'Visit the hidden partisan hospital in the Pasice gorge, an exceptional monument of humanity from WW2.',
    premiumDescription: 'Voden ogled s kustosem, ki vam zaupa neverjetne in osebne zgodbe ranjencev.',
    premiumDescriptionEn: 'Guided tour with a curator who shares incredible personal stories of the wounded.',
    lat: 46.1554,
    lng: 14.0279,
    videoUrl: '',
    nearby: ['Cerkno', 'Idrija']
  },
  {
    id: 36,
    title: 'Degustacija piva v Laškem',
    titleEn: 'Beer Tasting in Laško',
    category: 'Kulinarika',
    budgetCategory: 'Nizkocenovno',
    basePrice: 25,
    premiumPrice: 50,
    duration: '2 uri',
    durationEn: '2 hours',
    transport: ['Avto', 'Vlak'],
    imageUrl: 'https://images.unsplash.com/photo-1563514755106-9abaf6b8dc83?auto=format&fit=crop&w=800&q=80',
    description: 'Ogled proizvodnje v največji slovenski pivovarni ter degustacija različnih vrst piva s slanim prigrizkom.',
    descriptionEn: 'Tour of production in the largest Slovenian brewery and tasting of various beers with a salty snack.',
    premiumDescription: 'VIP večerja s "Pivovarjevim menijem", kjer je pivo vključeno v vsako jed.',
    premiumDescriptionEn: 'VIP dinner with the "Brewer\'s Menu", where beer is included in every dish.',
    lat: 46.1542,
    lng: 15.2356,
    videoUrl: '',
    nearby: ['Thermana Laško', 'Grad Laško']
  },
  {
    id: 37,
    title: 'Ogled Ptujskega gradu',
    titleEn: 'Ptuj Castle Tour',
    category: 'Zgodovina',
    budgetCategory: 'Nizkocenovno',
    basePrice: 12,
    premiumPrice: 40,
    duration: '2 uri',
    durationEn: '2 hours',
    transport: ['Avto', 'Vlak', 'Avtobus'],
    imageUrl: 'https://images.unsplash.com/photo-1614742784535-33ee60216441?auto=format&fit=crop&w=800&q=80',
    description: 'Sprehod skozi najstarejše mesto v Sloveniji z ogledom impresivnega Ptujskega gradu in zbirke mask (Kurenti).',
    descriptionEn: 'Walk through the oldest city in Slovenia with a tour of the impressive Ptuj Castle and the mask collection (Kurenti).',
    premiumDescription: 'Nočni ogled z baklami in ekskluziven obisk vinske kleti Ptujske kleti z degustacijo.',
    premiumDescriptionEn: 'Night tour with torches and an exclusive visit to the Ptuj wine cellar with tasting.',
    lat: 46.4215,
    lng: 15.8679,
    videoUrl: '',
    nearby: ['Terme Ptuj', 'Ptujsko jezero']
  },
  {
    id: 38,
    title: 'Kolesarjenje v Kranjski Gori',
    titleEn: 'Cycling in Kranjska Gora',
    category: 'Kolesarstvo',
    budgetCategory: 'Nizkocenovno',
    basePrice: 20,
    premiumPrice: 55,
    duration: '3 ure',
    durationEn: '3 hours',
    transport: ['Avto', 'Avtobus'],
    imageUrl: 'https://images.unsplash.com/photo-1541334812379-373809074092?auto=format&fit=crop&w=800&q=80',
    description: 'Izposodite si kolo in se popeljite po čudoviti poti ob reki Savi Dolinki, vse do sosednje Italije.',
    descriptionEn: 'Rent a bike and ride along the beautiful path by the Sava Dolinka river, all the way to neighboring Italy.',
    premiumDescription: 'Najem E-koles in privatni vodnik za kolesarski vzpon na prelaz Vršič.',
    premiumDescriptionEn: 'E-bike rental and a private guide for the cycling ascent to the Vršič pass.',
    lat: 46.4845,
    lng: 13.7857,
    videoUrl: '',
    nearby: ['Jezero Jasna', 'Zelenci']
  },
  {
    id: 39,
    title: 'Obzidje v Piranu',
    titleEn: 'Piran City Walls',
    category: 'Zgodovina',
    budgetCategory: 'Nizkocenovno',
    basePrice: 5,
    premiumPrice: 25,
    duration: '1 ura',
    durationEn: '1 hour',
    transport: ['Avto', 'Avtobus'],
    imageUrl: 'https://images.unsplash.com/photo-1510006766465-98317e0821ab?auto=format&fit=crop&w=800&q=80',
    description: 'Povzpnite se na starodavno mestno obzidje, ki ponuja najlepši razgled na Tartinijev trg in Jadransko morje.',
    descriptionEn: 'Climb the ancient city walls, which offer the most beautiful view of Tartini Square and the Adriatic Sea.',
    premiumDescription: 'Voden sprehod po ozkih ulicah Pirana in pijača ob sončnem zahodu na terasi s pogledom.',
    premiumDescriptionEn: 'Guided walk through the narrow streets of Piran and a sunset drink on a terrace with a view.',
    lat: 45.5285,
    lng: 13.5683,
    videoUrl: '',
    nearby: ['Tartinijev trg', 'Cerkev sv. Jurija']
  },
  {
    id: 40,
    title: 'Nočni pohod z baklami na Tromejo',
    titleEn: 'Night Torch Hike to Tromeja',
    category: 'Pohodništvo',
    budgetCategory: 'Srednje',
    basePrice: 35,
    premiumPrice: 70,
    duration: '4 ure',
    durationEn: '4 hours',
    transport: ['Avto'],
    imageUrl: 'https://images.unsplash.com/photo-1502481851512-e9e2529bfbf9?auto=format&fit=crop&w=800&q=80',
    description: 'Doživite magičen zimski ali poletni nočni pohod na vrh Peč (Tromeja), kjer se stikajo Slovenija, Avstrija in Italija.',
    descriptionEn: 'Experience a magical winter or summer night hike to the top of Peč (Tromeja), where Slovenia, Austria and Italy meet.',
    premiumDescription: 'Vključena topla večerja v planinski koči, kuhano vino in izposoja krpelj (v primeru snega).',
    premiumDescriptionEn: 'Included warm dinner in a mountain hut, mulled wine, and snowshoe rental (in case of snow).',
    lat: 46.5269,
    lng: 13.7144,
    videoUrl: '',
    nearby: ['Rateče', 'Planica']
  }
];

const translations = {
  sl: {
    appTitle: 'Pathfinder',
    searchPlaceholder: 'Išči aktivnosti (npr. Rafting, Bled)...',
    filters: 'Filtri',
    budget: 'Proračun',
    interests: 'Zanimanja',
    transport: 'Prevoz',
    priceLow: 'Nizkocenovno (do 40€)',
    priceMid: 'Srednje (40€ - 80€)',
    priceHigh: 'Luksuzno (nad 80€)',
    from: 'Od',
    premiumToggle: 'Nadgradi v Premium (Privatna tura)',
    bookNow: 'Rezerviraj zdaj',
    close: 'Zapri',
    durationLabel: 'Trajanje',
    transportLabel: 'Možen prevoz',
    viewMap: 'Poglej Mapo',
    hideMap: 'Skrij Mapo',
    openInApp: 'Odpri v Google Maps',
    nearby: 'V bližini priporočamo:',
    upsellPromo: 'Združi 2 aktivnosti in pridobi 10% popust!',
    noResults: 'Ni najdenih aktivnosti za izbrane filtre.',
    videoTab: 'Video predogled',
    dailySpecialTitle: 'Današnja posebna ponudba',
    discountBadge: 'ZNIŽANO -15%',
    showMapBtn: 'Zemljevid',
    showGridBtn: 'Mreža',
    mapInfo: 'Prikazanih'
  },
  en: {
    appTitle: 'Pathfinder',
    searchPlaceholder: 'Search activities (e.g., Rafting, Bled)...',
    filters: 'Filters',
    budget: 'Budget',
    interests: 'Interests',
    transport: 'Transport',
    priceLow: 'Budget (up to 40€)',
    priceMid: 'Medium (40€ - 80€)',
    priceHigh: 'Luxury (over 80€)',
    from: 'From',
    premiumToggle: 'Upgrade to Premium (Private tour)',
    bookNow: 'Book Now',
    close: 'Close',
    durationLabel: 'Duration',
    transportLabel: 'Possible transport',
    viewMap: 'View Map',
    hideMap: 'Hide Map',
    openInApp: 'Open in Google Maps',
    nearby: 'Recommended nearby:',
    upsellPromo: 'Combine 2 activities and get a 10% discount!',
    noResults: 'No activities found for selected filters.',
    videoTab: 'Video preview',
    dailySpecialTitle: "Today's Special Offers",
    discountBadge: 'SALE -15%',
    showMapBtn: 'Map View',
    showGridBtn: 'Grid View',
    mapInfo: 'Showing'
  }
};

const categoriesList = ['Adrenalin', 'Kulinarika', 'Avantura', 'Pohodništvo', 'Jamarstvo', 'Kolesarstvo', 'Zgodovina', 'Narava'];
const transportList = ['Avto', 'Avtobus', 'Vlak', 'Lastni prevoz'];

// KARTICA ZA AKTIVNOST (komponenta za ponovno uporabo)
const ActivityCard = ({ activity, openModal, lang, t, isSpecial = false }) => {
  const currentPrice = isSpecial ? Math.round(activity.basePrice * 0.85) : activity.basePrice;

  return (
    <div 
      onClick={() => openModal(activity, isSpecial)}
      className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden cursor-pointer hover:shadow-lg transition-all group flex flex-col relative transform hover:-translate-y-1"
    >
      <div className="h-40 relative overflow-hidden bg-gray-200">
        <img 
          src={activity.imageUrl} 
          alt={lang === 'sl' ? activity.title : activity.titleEn} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />
        <div className="absolute top-2 right-2 bg-white/90 backdrop-blur text-emerald-800 text-xs font-bold px-2 py-1 rounded shadow">
          {activity.category}
        </div>
        {isSpecial && (
          <div className="absolute top-2 left-2 bg-red-600 text-white text-xs font-extrabold px-2 py-1 rounded shadow-lg animate-pulse flex items-center gap-1">
            <Tag className="w-3 h-3" /> {t.discountBadge}
          </div>
        )}
      </div>
      <div className="p-4 flex flex-col flex-1">
        <h4 className="font-bold text-gray-800 line-clamp-2 mb-2">
          {lang === 'sl' ? activity.title : activity.titleEn}
        </h4>
        <div className="mt-auto space-y-2">
          <div className="flex items-center gap-1 text-sm text-gray-500">
            <Clock className="w-4 h-4" />
            <span>{lang === 'sl' ? activity.duration : activity.durationEn}</span>
          </div>
          <div className="flex items-center justify-between mt-2 pt-2 border-t border-gray-100">
            {isSpecial ? (
               <div className="font-bold text-red-600 flex items-center gap-2">
                 {t.from} {currentPrice}€ <span className="text-gray-400 line-through text-xs font-normal">{activity.basePrice}€</span>
               </div>
            ) : (
               <div className="font-bold text-emerald-600">
                 {t.from} {activity.basePrice}€
               </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};


export default function App() {
  const [lang, setLang] = useState('sl');
  const [searchQuery, setSearchQuery] = useState('');
  
  const [budgetFilters, setBudgetFilters] = useState([]);
  const [categoryFilters, setCategoryFilters] = useState([]);
  const [transportFilters, setTransportFilters] = useState([]);

  const [selectedActivity, setSelectedActivity] = useState(null);
  const [isPremiumSelected, setIsPremiumSelected] = useState(false);
  const [isSpecialSelected, setIsSpecialSelected] = useState(false);
  const [showMap, setShowMap] = useState(false);
  
  const [isMapView, setIsMapView] = useState(false); // NOVO: Preklop za glavni zemljevid

  // Dodane reference za pravi interaktivni zemljevid
  const mapRef = useRef(null);
  const mapInstance = useRef(null);
  const markersLayer = useRef(null);

  const t = translations[lang];

  // LOGIKA ZA DNEVNO PONUDBO (-15%)
  const dailySpecials = useMemo(() => {
    const todayDayIndex = Math.floor(Date.now() / 86400000); 
    const shuffled = [...initialActivities].sort((a, b) => {
      const hashA = (a.id * todayDayIndex) % 100;
      const hashB = (b.id * todayDayIndex) % 100;
      return hashA - hashB;
    });
    return shuffled.slice(0, 4);
  }, []);

  const toggleFilter = (setState, value) => {
    setState(prev => prev.includes(value) ? prev.filter(item => item !== value) : [...prev, value]);
  };

  const isDefaultView = searchQuery === '' && budgetFilters.length === 0 && categoryFilters.length === 0 && transportFilters.length === 0;

  const filteredActivities = useMemo(() => {
    let result = initialActivities.filter(activity => {
      const searchMatch = (activity.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          activity.titleEn.toLowerCase().includes(searchQuery.toLowerCase()));
      
      let budgetMatch = budgetFilters.length === 0;
      if (!budgetMatch) {
        if (budgetFilters.includes('Nizkocenovno') && activity.basePrice <= 40) budgetMatch = true;
        if (budgetFilters.includes('Srednje') && activity.basePrice > 40 && activity.basePrice <= 80) budgetMatch = true;
        if (budgetFilters.includes('Luksuzno') && (activity.basePrice > 80 || activity.premiumPrice > 80)) budgetMatch = true;
      }

      const categoryMatch = categoryFilters.length === 0 || categoryFilters.includes(activity.category);
      const transportMatch = transportFilters.length === 0 || activity.transport.some(tr => transportFilters.includes(tr));

      return searchMatch && budgetMatch && categoryMatch && transportMatch;
    });

    if (isDefaultView && !isMapView) {
      result = result.filter(a => !dailySpecials.find(ds => ds.id === a.id));
    }
    return result;
  }, [searchQuery, budgetFilters, categoryFilters, transportFilters, isDefaultView, dailySpecials, isMapView]);

  const openModal = (activity, isSpecial = false) => {
    setSelectedActivity(activity);
    setIsSpecialSelected(isSpecial);
    setIsPremiumSelected(false);
    setShowMap(false);
  };

  // ZEMLJEVID (Leaflet / OpenStreetMap) LOGIKA
  useEffect(() => {
    if (!isMapView) {
      if (mapInstance.current) {
        mapInstance.current.remove();
        mapInstance.current = null;
        markersLayer.current = null;
      }
      return;
    }

    const renderMarkers = () => {
      if (!mapInstance.current || !window.L) return;
      
      if (markersLayer.current) {
        markersLayer.current.clearLayers();
      } else {
        markersLayer.current = window.L.layerGroup().addTo(mapInstance.current);
      }

      filteredActivities.forEach(act => {
        const isSpecial = dailySpecials.some(ds => ds.id === act.id);
        const color = isSpecial ? '#dc2626' : '#9333ea'; // Rdeča za posebno, vijolična za navadno
        
        // Custom SVG bucika (pin) za zemljevid
        const markerHtml = `<div style="color: ${color}; filter: drop-shadow(0px 4px 4px rgba(0,0,0,0.4)); transform: translate(-50%, -100%); width: 40px; height: 40px; display: flex; justify-content: center; align-items: center; cursor: pointer;">
          <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="currentColor" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3" fill="white"/></svg>
        </div>`;
        
        const icon = window.L.divIcon({
          html: markerHtml,
          className: '',
          iconSize: [0, 0],
        });

        const marker = window.L.marker([act.lat, act.lng], { icon }).addTo(markersLayer.current);
        
        const price = isSpecial ? Math.round(act.basePrice * 0.85) : act.basePrice;
        marker.bindTooltip(`<div style="font-family: sans-serif; text-align: center;"><b>${lang === 'sl' ? act.title : act.titleEn}</b><br/><span style="color: ${isSpecial ? '#dc2626' : '#059669'}; font-weight: bold;">${price}€</span></div>`, { direction: 'top', offset: [0, -40] });
        
        marker.on('click', () => openModal(act, isSpecial));
      });
    };

    const initMap = () => {
      if (!mapRef.current || mapInstance.current) {
        renderMarkers();
        return;
      }
      
      // Inicializacija pravega zemljevida in osredotočenje na Slovenijo
      mapInstance.current = window.L.map(mapRef.current).setView([46.1199, 14.8153], 8);
      
      window.L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors'
      }).addTo(mapInstance.current);

      renderMarkers();
    };

    // Dinamično nalaganje Leaflet knjižnice iz interneta (ne rabiš npm install)
    if (!window.L) {
      const style = document.createElement('link');
      style.rel = 'stylesheet';
      style.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
      document.head.appendChild(style);

      const script = document.createElement('script');
      script.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
      script.onload = initMap;
      document.head.appendChild(script);
    } else {
      initMap();
    }
  }, [isMapView, filteredActivities, lang, dailySpecials]);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans">
      
      {/* HEADER & NAV */}
      <header className="bg-white shadow-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 text-emerald-700 font-bold text-2xl">
            <Mountain className="w-8 h-8" />
            <span className="hidden sm:inline">Pathfinder</span>
          </div>

          <div className="hidden md:flex flex-1 max-w-md mx-6 relative">
            <Search className="absolute left-3 top-2.5 w-5 h-5 text-gray-400" />
            <input 
              type="text" 
              placeholder={t.searchPlaceholder}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition"
            />
          </div>

          <div className="flex items-center gap-2 sm:gap-4">
            {/* GUMB ZA ZEMLJEVID (Vijoličen) */}
            <button 
              onClick={() => setIsMapView(!isMapView)}
              className="flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-purple-600 text-white hover:bg-purple-700 transition font-bold shadow-md transform hover:scale-105"
            >
              {isMapView ? <LayoutGrid className="w-5 h-5" /> : <MapPinned className="w-5 h-5" />}
              <span className="hidden lg:inline">{isMapView ? t.showGridBtn : t.showMapBtn}</span>
            </button>

            <button 
              onClick={() => setLang(lang === 'sl' ? 'en' : 'sl')}
              className="flex items-center gap-2 px-3 py-1.5 rounded-md hover:bg-gray-100 transition font-medium"
            >
              <Globe className="w-5 h-5" />
              {lang.toUpperCase()}
            </button>
          </div>
        </div>
        <div className="md:hidden px-4 pb-3">
          <div className="relative">
             <Search className="absolute left-3 top-2.5 w-5 h-5 text-gray-400" />
            <input 
              type="text" 
              placeholder={t.searchPlaceholder}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8 flex flex-col gap-8">
        
        {/* TOP FILTERS (Glavni filter na sredini) */}
        <div className="bg-white rounded-3xl shadow-sm border border-gray-200 p-6 md:p-10">
          <div className="mb-8">
            <h3 className="text-center text-xl font-extrabold text-gray-800 mb-6 flex justify-center items-center gap-2">
              <Euro className="w-6 h-6 text-emerald-600" />
              {t.budget}
            </h3>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              {[ 
                { id: 'Nizkocenovno', label: t.priceLow, icon: <Euro className="w-7 h-7" /> }, 
                { id: 'Srednje', label: t.priceMid, icon: <div className="flex"><Euro className="w-7 h-7 -mr-3"/><Euro className="w-7 h-7"/></div> }, 
                { id: 'Luksuzno', label: t.priceHigh, icon: <Gem className="w-7 h-7" /> } 
              ].map(b => (
                <button 
                  key={b.id}
                  onClick={() => toggleFilter(setBudgetFilters, b.id)} 
                  className={`flex-1 sm:flex-none sm:w-64 flex flex-col items-center justify-center p-5 md:p-6 rounded-2xl border-2 transition-all duration-300 gap-3 ${
                    budgetFilters.includes(b.id) 
                      ? 'border-emerald-500 bg-emerald-50 text-emerald-800 shadow-md transform md:scale-105' 
                      : 'border-gray-200 hover:border-emerald-300 hover:bg-gray-50 text-gray-600'
                  }`}
                >
                  <div className={`transition-colors ${budgetFilters.includes(b.id) ? 'text-emerald-600' : 'text-gray-400'}`}>
                    {b.icon}
                  </div>
                  <span className="font-bold text-center text-sm md:text-base">{b.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col lg:flex-row gap-8 border-t border-gray-100 pt-8">
            <div className="flex-1">
              <h3 className="font-semibold text-sm text-gray-500 uppercase tracking-wider mb-4 flex items-center gap-2">
                <Compass className="w-4 h-4" /> {t.interests}
              </h3>
              <div className="flex flex-wrap gap-2">
                {categoriesList.map(c => (
                  <button 
                    key={c} 
                    onClick={() => toggleFilter(setCategoryFilters, c)}
                    className={`px-5 py-2.5 rounded-full text-sm font-medium border transition-colors ${
                      categoryFilters.includes(c) ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm' : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50 hover:border-gray-300'
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex-1">
              <h3 className="font-semibold text-sm text-gray-500 uppercase tracking-wider mb-4 flex items-center gap-2">
                <Car className="w-4 h-4" /> {t.transport}
              </h3>
              <div className="flex flex-wrap gap-2">
                {transportList.map(tr => (
                  <button 
                    key={tr} 
                    onClick={() => toggleFilter(setTransportFilters, tr)}
                    className={`px-5 py-2.5 rounded-full text-sm font-medium border transition-colors ${
                      transportFilters.includes(tr) ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm' : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50 hover:border-gray-300'
                    }`}
                  >
                    {tr}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* MAIN CONTENT AREA */}
        <main className="w-full">
          
          {isMapView ? (
            /* ZEMLJEVID (MAP VIEW) */
            <div className="bg-white rounded-3xl p-4 md:p-6 shadow-sm border border-gray-200 animate-fadeIn">
               <div className="flex justify-between items-center mb-4">
                 <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                   <MapIcon className="w-6 h-6 text-purple-600" />
                   {lang === 'sl' ? 'Lokacije aktivnosti' : 'Activity Locations'}
                 </h2>
                 <span className="text-sm font-bold bg-purple-100 text-purple-800 px-3 py-1 rounded-full">
                   {t.mapInfo} {filteredActivities.length}
                 </span>
               </div>
               
               {/* Pravi interaktivni zemljevid (Leaflet/OpenStreetMap) */}
               <div 
                 ref={mapRef}
                 className="w-full h-[500px] sm:h-[650px] rounded-2xl overflow-hidden shadow-inner border-2 border-gray-300 z-0 relative"
               >
                 {/* Map renderira Leaflet preko useEffect-a */}
               </div>
               <p className="text-center text-gray-500 text-xs mt-4 font-medium">
                 *Interaktivni zemljevid. Za podrobnosti kliknite na buciko (pin).
               </p>
            </div>
          ) : (
            /* MREŽA KARTIC (GRID VIEW) */
            <>
              {isDefaultView && (
                <div className="mb-10 bg-gradient-to-br from-yellow-100 via-amber-200 to-orange-300 p-6 sm:p-8 rounded-2xl shadow-lg border border-yellow-300 relative overflow-hidden animate-fadeIn">
                   <div className="absolute -right-10 -top-10 opacity-10">
                     <Star className="w-64 h-64" />
                   </div>
                   <div className="relative z-10">
                     <h2 className="text-2xl sm:text-3xl font-extrabold text-orange-900 mb-6 flex items-center gap-3">
                       <Tag className="w-8 h-8 text-red-600" />
                       {t.dailySpecialTitle}
                     </h2>
                     <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                       {dailySpecials.map(activity => (
                         <ActivityCard key={activity.id} activity={activity} openModal={openModal} lang={lang} t={t} isSpecial={true} />
                       ))}
                     </div>
                   </div>
                </div>
              )}

              {filteredActivities.length === 0 && !isDefaultView ? (
                <div className="text-center py-20 text-gray-500 animate-fadeIn">
                  <Compass className="w-16 h-16 mx-auto mb-4 opacity-50" />
                  <p className="text-lg">{t.noResults}</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 animate-fadeIn">
                  {filteredActivities.map(activity => (
                    <ActivityCard key={activity.id} activity={activity} openModal={openModal} lang={lang} t={t} isSpecial={false} />
                  ))}
                </div>
              )}
            </>
          )}
        </main>
      </div>

      {/* ACTIVITY MODAL */}
      {selectedActivity && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm sm:p-6 overflow-y-auto">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl overflow-hidden flex flex-col my-auto max-h-[90vh]">
            
            <div className="relative h-64 md:h-80 flex-shrink-0 bg-gray-900">
              {selectedActivity.videoUrl && !showMap ? (
                <iframe className="w-full h-full" src={selectedActivity.videoUrl} title="Video" frameBorder="0" allowFullScreen></iframe>
              ) : showMap ? (
                <iframe className="w-full h-full" frameBorder="0" style={{ border: 0 }} src={`https://maps.google.com/maps?q=${selectedActivity.lat},${selectedActivity.lng}&t=&z=13&ie=UTF8&iwloc=&output=embed`} allowFullScreen></iframe>
              ) : (
                <img src={selectedActivity.imageUrl} alt="Activity" className="w-full h-full object-cover opacity-80" />
              )}
              
              <button onClick={() => setSelectedActivity(null)} className="absolute top-4 right-4 bg-black/50 text-white p-2 rounded-full hover:bg-black/80 transition">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto flex-1 flex flex-col md:flex-row gap-8">
              <div className="flex-1 space-y-6">
                <div>
                  <h2 className="text-3xl font-bold text-gray-800 mb-2">
                    {lang === 'sl' ? selectedActivity.title : selectedActivity.titleEn}
                    {isSpecialSelected && <span className="ml-3 inline-block bg-red-600 text-white text-sm px-2 py-1 align-middle rounded-md font-bold">-15%</span>}
                  </h2>
                  <div className="flex flex-wrap gap-4 text-sm text-gray-600 mb-4">
                    <span className="flex items-center gap-1 bg-gray-100 px-3 py-1 rounded-full"><Clock className="w-4 h-4" /> {lang === 'sl' ? selectedActivity.duration : selectedActivity.durationEn}</span>
                    <span className="flex items-center gap-1 bg-gray-100 px-3 py-1 rounded-full"><MapIcon className="w-4 h-4" /> {selectedActivity.category}</span>
                  </div>
                  <p className="text-gray-700 leading-relaxed text-lg">
                    {isPremiumSelected ? (lang === 'sl' ? selectedActivity.premiumDescription : selectedActivity.premiumDescriptionEn) : (lang === 'sl' ? selectedActivity.description : selectedActivity.descriptionEn)}
                  </p>
                </div>

                {selectedActivity.premiumPrice && (
                  <div className="bg-emerald-50 border border-emerald-100 p-4 rounded-xl flex items-center justify-between cursor-pointer" onClick={() => setIsPremiumSelected(!isPremiumSelected)}>
                    <div className="flex items-center gap-3">
                      <Star className={`w-6 h-6 ${isPremiumSelected ? 'text-emerald-500 fill-emerald-500' : 'text-gray-400'}`} />
                      <div>
                        <h4 className="font-bold text-emerald-900">{t.premiumToggle}</h4>
                        <p className="text-sm text-emerald-700">
                           +{isSpecialSelected ? Math.round((selectedActivity.premiumPrice - selectedActivity.basePrice)*0.85) : selectedActivity.premiumPrice - selectedActivity.basePrice}€
                        </p>
                      </div>
                    </div>
                    <div className={`w-12 h-6 rounded-full p-1 transition-colors ${isPremiumSelected ? 'bg-emerald-500' : 'bg-gray-300'}`}>
                      <div className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform ${isPremiumSelected ? 'translate-x-6' : 'translate-x-0'}`}></div>
                    </div>
                  </div>
                )}

                <div className="flex flex-col sm:flex-row gap-4 pt-4">
                  <button className="flex-1 bg-emerald-600 text-white py-3 px-6 rounded-xl font-bold text-lg hover:bg-emerald-700 transition shadow-lg flex justify-center gap-2 items-center">
                    {t.bookNow} - 
                    {isPremiumSelected 
                      ? (isSpecialSelected ? <><span className="text-emerald-100 line-through text-sm">{selectedActivity.premiumPrice}€</span> {Math.round(selectedActivity.premiumPrice * 0.85)}€</> : `${selectedActivity.premiumPrice}€`)
                      : (isSpecialSelected ? <><span className="text-emerald-100 line-through text-sm">{selectedActivity.basePrice}€</span> {Math.round(selectedActivity.basePrice * 0.85)}€</> : `${selectedActivity.basePrice}€`)
                    }
                  </button>
                  <button onClick={() => setShowMap(!showMap)} className="flex items-center justify-center gap-2 bg-gray-100 text-gray-800 py-3 px-6 rounded-xl font-semibold hover:bg-gray-200 transition">
                    <MapIcon className="w-5 h-5" />
                    {showMap ? t.hideMap : t.viewMap}
                  </button>
                </div>
                
                {showMap && (
                   <a href={`https://www.google.com/maps/search/?api=1&query=${selectedActivity.lat},${selectedActivity.lng}`} target="_blank" rel="noreferrer" className="block w-full text-center text-sm text-emerald-600 hover:underline mt-2 flex justify-center items-center gap-1">
                     <Navigation className="w-4 h-4" /> {t.openInApp}
                   </a>
                )}
              </div>

              <div className="w-full md:w-72 flex-shrink-0 space-y-6">
                <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl p-5 text-white shadow-lg relative overflow-hidden">
                   <div className="absolute top-0 right-0 p-4 opacity-20"><Star className="w-16 h-16" /></div>
                   <h4 className="font-bold text-lg mb-2 relative z-10">{t.upsellPromo}</h4>
                   <div className="mt-4 space-y-3 relative z-10">
                     <p className="text-sm text-indigo-100 mb-2">{t.nearby}</p>
                     {selectedActivity.nearby.map((place, idx) => (
                       <div key={idx} className="bg-white/20 rounded-lg p-2 text-sm flex items-center gap-2 backdrop-blur-sm cursor-pointer hover:bg-white/30 transition">
                         <MapPin className="w-4 h-4" /> {place}
                       </div>
                     ))}
                   </div>
                </div>

                <div className="bg-gray-50 border border-gray-200 rounded-xl p-5">
                  <h4 className="font-bold text-gray-800 mb-3">{t.transportLabel}</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedActivity.transport.map(tr => (
                      <span key={tr} className="bg-white border shadow-sm px-3 py-1.5 rounded-md text-sm flex items-center gap-1">
                        {tr === 'Avto' && <Car className="w-4 h-4 text-blue-500" />}
                        {tr === 'Avtobus' && <Bus className="w-4 h-4 text-emerald-500" />}
                        {tr === 'Vlak' && <Train className="w-4 h-4 text-orange-500" />}
                        {tr === 'Lastni prevoz' && <Bike className="w-4 h-4 text-purple-500" />}
                        {tr}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}