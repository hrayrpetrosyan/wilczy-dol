export type Locale = 'pl' | 'en'

type TranslationMap = Record<string, string>

const pl: TranslationMap = {
  // Header
  'header.brand': 'Tawerna Wilczy Dół',
  'header.navFeast': 'Uczta',
  'header.navPotions': 'Napój',
  'header.navChronicles': 'Kroniki',
  'header.navLair': 'Schronienie',
  'header.secureTable': 'Zarezerwuj stół',

  // Footer
  'footer.tagline': 'W cieniu Wawelu, gdzie ogień nigdy nie gaśnie.',
  'footer.findLair': 'Znajdź legowisko',
  'footer.address': 'ul. Szpitalna 4, 31-024\nStare Miasto, Kraków, Polska',
  'footer.openingBells': 'Dzwon na ucztę',
  'footer.hours': 'Nd - Cz: 12:00 - 23:00\nPt - Sb: 12:00 - 01:00',
  'footer.copyright': '© 1442 - 2024 Tawerna Wilczy Dół. Wszelkie prawa strzeżone przez Koronę.',
  'footer.privacy': 'Prywatność',
  'footer.tavernRules': 'Regulamin karczmy',

  // Home
  'home.legendSince': 'Legenda od średniowiecza',
  'home.heroTitle': 'Wejdź do Wilczego Dołu',
  'home.heroSubtitle': 'Średniowieczna uczta w sercu Krakowa',
  'home.reserveTable': 'Zarezerwuj stół',
  'home.exploreTavern': 'Zwiedź karczmę',
  'home.descendFurther': 'Zejdź głębiej',
  'home.theSetting': 'Sceneria',
  'home.stepIntoEra': 'Wejdź w zapomnianą erę',
  'home.settingDesc': 'Ukryta pod brukiem Starego Miasta, Wilczy Dół to więcej niż karczma. To brama do Krakowa XV wieku, gdzie trzaska ogień na kominku, a zapach pieczonego dzika wypełnia powietrze.',
  'home.authenticRituals': 'Autentyczne rytuały',
  'home.authenticRitualsDesc': 'Tradycyjna polska gościnność tak, jak serwowano ją rycerzom i kupcom.',
  'home.wolfsLegend': 'Legenda Wilka',
  'home.wolfsLegendDesc': 'Każdy kamień w naszej piwnicy skrywa tajemnicę. Każdy kufel miodu opowiada historię przetrwania.',
  'home.awardMedieval': 'Najlepsza koncepcja średniowieczna 2023',
  'home.awardMichelin': 'Michelin Selected Tavern',
  'home.awardHeritage': 'Certyfikowany obiekt dziedzictwa',

  // Reservations
  'reservations.title': 'Zarezerwuj miejsce',
  'reservations.intro': 'Dołącz do nas przy ogniu na ucztę, która rozbrzmiewa w salach historii. Zapewnij sobie miejsce przy naszych długich stołach.',
  'reservations.patronName': 'Imię gościa',
  'reservations.patronPlaceholder': 'Twoje imię',
  'reservations.arrivalDate': 'Data przybycia',
  'reservations.timeOfFeast': 'Godzina uczty',
  'reservations.partySize': 'Wielkość grupy',
  'reservations.guest1': '1 gość',
  'reservations.guests2': '2 gości',
  'reservations.guests4': '4 gości',
  'reservations.guests6': '6+ (bankiet)',
  'reservations.securePlace': 'Zarezerwuj miejsce',
  'reservations.findDen': 'Znajdź legowisko',
  'reservations.findDenIntro': 'W sercu Starego Miasta – podążaj za zapachem pieczeni i dźwiękiem śmiechu.',
  'reservations.minutesFromSquare': '5 minut od Rynku Głównego',
  'reservations.carriageDropoff': 'Możliwość dojazdu powozem',
  'reservations.hoursOfRevelry': 'Godziny biesiady',
  'reservations.monThu': 'Pn - Cz',
  'reservations.friSat': 'Pt - Sb',
  'reservations.sunday': 'Niedziela',
  'reservations.criersPost': 'Wieści z gospody',
  'reservations.spreadWord': 'Rozgłoś wieść',
  'reservations.summonKeeper': 'Wezwij karczmarza',
  'reservations.copyright': '© MCCLXX - MMXXIV Tawerna Wilczy Dół. Wszelkie prawa zastrzeżone. Stworzone w ogniu Krakowa.',

  // Menu
  'menu.scribedBy': 'Spisane przez Wielkiego Karczmarza',
  'menu.greatScroll': 'Wielki zwój menu',
  'menu.hungryWolf': 'Posiłki Głodnego Wilka',
  'menu.hungryWolfDesc': 'Obfite średniowieczne uczty dla dzielnych wojowników i znużonych wędrowców.',
  'menu.viewFeasts': 'Zobacz uczty',
  'menu.puppyMeals': 'Posiłki dla szczeniąt',
  'menu.puppyMealsDesc': 'Delikatne kąski i mniejsze porcje dla młodych giermków i szczeniąt.',
  'menu.viewPupsMenu': 'Zobacz menu dla szczeniąt',
  'menu.potionsCocktails': 'Mikstury i koktajle',
  'menu.potionsCocktailsDesc': 'Tajemnicze trunki, fermentowany miód i spirytuary z księżycowych piwnic.',
  'menu.uncorkPotions': 'Odkorkuj mikstury',
  'menu.echoesOfHall': 'Echa Wielkiej Sali',
  'menu.legendsSpeak': 'Legenda głosi',
  'menu.fromTravelers': 'Od 1240 szlachetnych podróżników',
  'menu.etchLegend': 'Wyryj swoją legendę',
  'menu.joinHallOfFame': 'Dołącz do panteonu',
  'menu.foundInWolfPit': 'Znalazłeś nas w Wilczym Dole?',
  'menu.locatedOldTown': 'W starożytnych uliczkach Starego Miasta.',
  'menu.openMap': 'Otwórz mapę',
  'menu.reserveHall': 'Zarezerwuj salę',
  'menu.yearOfWolf': '© Rok Wilka 2024 • Tawerna Wilczy Dół',
  'menu.byMoonQuote': '„Przy księżycu ucztujemy. Przy słońcu śpimy.”',
  'menu.testimonial1': '„Miód płynie jak rzeka, a pieczony dzik był godny króla. Najlepsza karczma w całym Krakowie!”',
  'menu.testimonial2': '„Atmosfera magiczna. Światło świec i oddanie ekipy tematyce uczyniły nasz wieczór wyjątkowym.”',
  'menu.testimonial3': '„Prawdziwy wilczy dół. Jeśli szukasz autentyczności i najlepszych mikstur – nie szukaj dalej.”',
  'menu.author1': 'Sir Alistair z Sussex',
  'menu.author2': 'Dama Elara',
  'menu.author3': 'Bezimienny łotr',

  // Experience
  'experience.undergroundRealm': 'Podziemne królestwo',
  'experience.heroTitle': 'Zstąp w legendę',
  'experience.heroSubtitle': 'Krakowskie średniowieczne sanktuarium, gdzie historia oddycha, a przygoda czeka.',
  'experience.aboutTitle': 'O doznaniu',
  'experience.about1': 'Wejdź w serce krakowskiego średniowiecznego podziemia. Tu migoczące światło pochodni odsłania świat, w którym historia łączy się z fantazją.',
  'experience.aboutQuote': '„Zstąp w podziemny świat, gdzie monety zastępują gotówkę, a każda wizyta to podróż.”',
  'experience.about2': 'Zapomnij o współczesnym świecie – wymień walutę na karczemne monety i przygotuj się na legendarną noc. Nasze sale gościły podróżników ze wszystkich stron od wieków.',
  'experience.adventurersJoined': 'awanturników dołączyło w tym miesiącu',
  'experience.activeQuests': 'Aktywne questy',
  'experience.available': 'Dostępne',
  'experience.brewPotions': 'Warzenie mikstur',
  'experience.brewPotionsDesc': 'Poznaj alchemię naszych ziołowych trunków pod okiem karczmarza.',
  'experience.axeThrowing': 'Rzut toporem',
  'experience.axeThrowingDesc': 'Sprawdź celność i siłę na kamiennym dziedzińcu. Legenda głosi, że rekord z 1410 r. wciąż nie pobity.',
  'experience.medievalFeast': 'Uczta średniowieczna',
  'experience.medievalFeastDesc': 'Bankiet wielu dań na drewnianych półmiskach. Bez widelców – tylko noże i głód dozwolone.',
  'experience.tavernGames': 'Gry karczemne',
  'experience.tavernGamesDesc': 'Rzuć wyzwanie miejscowym w kości lub karty. Stawiaj monety rozważnie.',
  'experience.rankNovice': 'Nowicjusz',
  'experience.rankWarrior': 'Wojownik',
  'experience.rankNoble': 'Szlachcic',
  'experience.rankGambler': 'Hazardzista',
  'experience.acceptQuest': 'Przyjmij quest',
  'experience.newQuestsInfo': 'Nowe questy co fazę księżyca. Śledź naszego herolda.',
  'experience.viewAllQuests': 'Zobacz wszystkie questy',
  'experience.footerDesc': 'Autentyczne podziemne doznanie w sercu historycznego Krakowa. Odkryj legendy Wilczego Dołu.',
  'experience.info': 'Informacje',
  'experience.ourStory': 'Nasza historia',
  'experience.safetyRules': 'Bezpieczeństwo i regulamin',
  'experience.groupBookings': 'Rezerwacje grupowe',
  'experience.privateEvents': 'Imprezy prywatne',
  'experience.visitUs': 'Odwiedź nas',
  'experience.location': 'Stare Miasto, Kraków, Polska',
  'experience.hours': 'Wt-Nd: 16:00 - do późna\nPn: dzień odpoczynku',
  'experience.footerCopyright': '© 1410-2024 Tawerna Wilczy Dół. Wszelkie prawa zastrzeżone przez Karczmarza.',

  'meta.homeTitle': 'Tawerna Wilczy Dół | Średniowieczna karczma w Krakowie',
  'meta.homeDescription': 'Wejdź do Wilczego Dołu. Średniowieczna uczta w sercu Krakowa. Autentyczne rytuały, legendarne klimaty i najlepsze trunki.',
  'meta.reservationsTitle': 'Zarezerwuj miejsce | Tawerna Wilczy Dół',
  'meta.reservationsDescription': 'Dołącz do nas przy ogniu na ucztę, która rozbrzmiewa w salach historii. Zarezerwuj miejsce przy naszych długich stołach.',
  'meta.menuTitle': 'Wielki zwój menu | Tawerna Wilczy Dół',
  'meta.menuDescription': 'Obfite średniowieczne uczty, delikatne dania dla młodych giermków i tajemnicze mikstury z naszych piwnic.',
  'meta.experienceTitle': 'Doznania i questy | Tawerna Wilczy Dół',
  'meta.experienceDescription': 'Krakowskie średniowieczne sanktuarium. Zstąp w legendę – warzenie mikstur, rzut toporem, uczty i gry karczemne.',
}

const en: TranslationMap = {
  'header.brand': 'Tawerna Wilczy Dół',
  'header.navFeast': 'The Feast',
  'header.navPotions': 'Potions',
  'header.navChronicles': 'Chronicles',
  'header.navLair': 'The Lair',
  'header.secureTable': 'Secure a Table',

  'footer.tagline': 'Under the shadows of the Wawel Castle, where the fire never fades.',
  'footer.findLair': 'Find the Lair',
  'footer.address': 'ul. Szpitalna 4, 31-024\nOld Town, Kraków, Poland',
  'footer.openingBells': 'Opening Bells',
  'footer.hours': 'Sun - Thu: 12:00 - 23:00\nFri - Sat: 12:00 - 01:00',
  'footer.copyright': '© 1442 - 2024 Tawerna Wilczy Dół. All rights protected by the Crown.',
  'footer.privacy': 'Privacy',
  'footer.tavernRules': 'Tavern Rules',

  'home.legendSince': 'A Legend Since the Middle Ages',
  'home.heroTitle': "Enter the Wolf's Den",
  'home.heroSubtitle': 'A Medieval Feast Experience in the Heart of Kraków',
  'home.reserveTable': 'Reserve Your Table',
  'home.exploreTavern': 'Explore the Tavern',
  'home.descendFurther': 'Descend Further',
  'home.theSetting': 'The Setting',
  'home.stepIntoEra': 'Step Into a Forgotten Era',
  'home.settingDesc':
    'Hidden beneath the cobblestones of the Old Town, Wilczy Dół is more than a tavern. It is a portal to 15th-century Kraków, where fire crackles in the hearth and the scent of roasted wild boar fills the air.',
  'home.authenticRituals': 'Authentic Rituals',
  'home.authenticRitualsDesc':
    'Experience traditional Polish hospitality as it was served to knights and merchants.',
  'home.wolfsLegend': "The Wolf's Legend",
  'home.wolfsLegendDesc':
    'Every stone in our cellar holds a secret. Every mug of mead tells a story of survival.',
  'home.awardMedieval': 'Best Medieval Concept 2023',
  'home.awardMichelin': 'Michelin Selected Tavern',
  'home.awardHeritage': 'Heritage Certified Site',

  'reservations.title': 'Secure Your Seat',
  'reservations.intro':
    'Join us by the fire for a feast that echoes through the halls of history. Ensure your place at our long tables.',
  'reservations.patronName': 'Patron Name',
  'reservations.patronPlaceholder': 'Your name',
  'reservations.arrivalDate': 'Arrival Date',
  'reservations.timeOfFeast': 'Time of Feast',
  'reservations.partySize': 'Size of Party',
  'reservations.guest1': '1 Guest',
  'reservations.guests2': '2 Guests',
  'reservations.guests4': '4 Guests',
  'reservations.guests6': '6+ (Banqueting)',
  'reservations.securePlace': 'Secure Your Place',
  'reservations.findDen': 'Find the Den',
  'reservations.findDenIntro':
    'Nestled in the heart of the Old Town, follow the scent of roasted meat and the sound of laughter.',
  'reservations.minutesFromSquare': '5 minutes from Main Market Square',
  'reservations.carriageDropoff': 'Carriage drop-off available',
  'reservations.hoursOfRevelry': 'Hours of Revelry',
  'reservations.monThu': 'Mon - Thu',
  'reservations.friSat': 'Fri - Sat',
  'reservations.sunday': 'Sunday',
  'reservations.criersPost': "The Criers' Post",
  'reservations.spreadWord': 'Spread the Word',
  'reservations.summonKeeper': 'Summon the Keeper',
  'reservations.copyright':
    '© MCCLXX - MMXXIV Tawerna Wilczy Dół. All Rights Reserved. Crafted in the fires of Kraków.',

  'menu.scribedBy': 'Scribed by the Grand Innkeeper',
  'menu.greatScroll': 'The Great Scroll Menu',
  'menu.hungryWolf': 'Hungry Wolf Meals',
  'menu.hungryWolfDesc': 'Hearty medieval feasts for the bold warriors and weary travelers.',
  'menu.viewFeasts': 'View Feasts',
  'menu.puppyMeals': 'Puppy Meals',
  'menu.puppyMealsDesc': 'Gentle morsels and smaller portions for the young squires and pups.',
  'menu.viewPupsMenu': 'View Pups Menu',
  'menu.potionsCocktails': 'Potions & Cocktails',
  'menu.potionsCocktailsDesc':
    'Mystical brews, fermented honey, and spirits distilled in moonlit cellars.',
  'menu.uncorkPotions': 'Uncork Potions',
  'menu.echoesOfHall': 'Echoes of the Great Hall',
  'menu.legendsSpeak': 'Legends Speak',
  'menu.fromTravelers': 'From 1,240 Noble Travelers',
  'menu.etchLegend': 'Etch Your Legend',
  'menu.joinHallOfFame': 'Join the hall of fame',
  'menu.foundInWolfPit': "Found us in the Wolf's Pit?",
  'menu.locatedOldTown': 'Located in the ancient streets of the Old Town.',
  'menu.openMap': 'Open Map',
  'menu.reserveHall': 'Reserve Hall',
  'menu.yearOfWolf': '© Year of the Wolf 2024 • Tawerna Wilczy Dół',
  'menu.byMoonQuote': '"By the moon, we feast. By the sun, we sleep."',
  'menu.testimonial1':
    '"The mead flows like a river and the roasted boar was fit for a king. Best tavern in all of Kraków!"',
  'menu.testimonial2':
    '"Atmosphere is magical. The candlelight and the staff\'s dedication to the theme made our night."',
  'menu.testimonial3':
    '"A true wolf\'s den. If you seek authenticity and the finest potions, look no further."',
  'menu.author1': 'Sir Alistair of Sussex',
  'menu.author2': 'Lady Elara',
  'menu.author3': 'The Nameless Rogue',

  'experience.undergroundRealm': 'The Underground Realm',
  'experience.heroTitle': 'Descend into Legend',
  'experience.heroSubtitle':
    "Kraków's premier medieval sanctuary, where history breathes and adventure awaits.",
  'experience.aboutTitle': 'About the Experience',
  'experience.about1':
    "Step into the heart of Kraków's medieval underground. Here, the flickering torchlight reveals a realm where history blends with fantasy.",
  'experience.aboutQuote':
    '"Descend into an underground world where coins replace cash and every visit is a journey."',
  'experience.about2':
    'Forget the modern world; exchange your currency for tavern coins and prepare for a legendary night. Our halls have hosted travelers from across the realms for centuries.',
  'experience.adventurersJoined': 'adventurers joined this month',
  'experience.activeQuests': 'Active Quests',
  'experience.available': 'Available',
  'experience.brewPotions': 'Brew Potions',
  'experience.brewPotionsDesc':
    'Learn the alchemy of our signature herb-infused spirits under the guidance of the tavern master.',
  'experience.axeThrowing': 'Axe Throwing',
  'experience.axeThrowingDesc':
    'Test your aim and strength in the stone courtyard. Legend says the record still stands from 1410.',
  'experience.medievalFeast': 'Medieval Feast',
  'experience.medievalFeastDesc':
    'A multi-course banquet served on wooden platters. No forks, only knives and hunger permitted.',
  'experience.tavernGames': 'Tavern Games',
  'experience.tavernGamesDesc':
    'Challenge the locals to a round of dice or card games. Wager your coins wisely.',
  'experience.rankNovice': 'Novice',
  'experience.rankWarrior': 'Warrior',
  'experience.rankNoble': 'Noble',
  'experience.rankGambler': 'Gambler',
  'experience.acceptQuest': 'Accept Quest',
  'experience.newQuestsInfo': 'New quests are added every moon phase. Follow our herald for updates.',
  'experience.viewAllQuests': 'View All Quests',
  'experience.footerDesc':
    "An authentic underground experience in the heart of historic Kraków. Discover the legends of the Wolf's Den.",
  'experience.info': 'Information',
  'experience.ourStory': 'Our Story',
  'experience.safetyRules': 'Safety & Rules',
  'experience.groupBookings': 'Group Bookings',
  'experience.privateEvents': 'Private Events',
  'experience.visitUs': 'Visit Us',
  'experience.location': 'Stare Miasto, Kraków, Poland',
  'experience.hours': 'Tue-Sun: 16:00 - Late\nMon: Rest day',
  'experience.footerCopyright': '© 1410-2024 Tawerna Wilczy Dół. All rights reserved by the Tavern Master.',

  'meta.homeTitle': 'Tawerna Wilczy Dół | Medieval Tavern Experience in Kraków',
  'meta.homeDescription':
    "Enter the Wolf's Den. A medieval feast experience in the heart of Kraków. Authentic rituals, legendary atmosphere, and the finest potions.",
  'meta.reservationsTitle': 'Secure Your Seat | Tawerna Wilczy Dół',
  'meta.reservationsDescription':
    'Join us by the fire for a feast that echoes through the halls of history. Reserve your place at our long tables.',
  'meta.menuTitle': 'The Great Scroll Menu | Tawerna Wilczy Dół',
  'meta.menuDescription':
    'Hearty medieval feasts, gentle morsels for young squires, and mystical potions from our cellars.',
  'meta.experienceTitle': 'Tavern Experience & Quests | Tawerna Wilczy Dół',
  'meta.experienceDescription':
    "Kraków's premier medieval sanctuary. Descend into legend with potion brewing, axe throwing, feasts, and tavern games.",
}

const dictionaries: Record<Locale, TranslationMap> = { pl, en }

export function getTranslations(locale: Locale): TranslationMap {
  return dictionaries[locale] ?? dictionaries.pl
}

export function t(translations: TranslationMap, key: string): string {
  return translations[key] ?? key
}

export const DEFAULT_LOCALE: Locale = 'pl'
