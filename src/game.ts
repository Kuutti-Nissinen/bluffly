export type Language = 'fi' | 'en'

export type Category =
  | 'all'
  | 'animals'
  | 'food'
  | 'places'
  | 'objects'
  | 'nature'
  | 'technology'
  | 'sports'
  | 'entertainment'
  | 'travel'
  | 'science'

export type Difficulty = 'easy' | 'medium' | 'hard'

export type GameMode =
  | 'classic'
  | 'double'
  | 'hard'
  | 'sudden'
  | 'mystery'
  | 'extra'
  | 'custom'

export interface Word {
  readonly id: string
  readonly category: Exclude<Category, 'all'>
  readonly difficulty: Difficulty
  readonly fi: string
  readonly en: string
}

export interface Player {
  readonly id: string
  readonly name: string
  readonly impostor: boolean
}

export interface Vote {
  readonly voterId: string
  readonly targetId: string
}

export interface WordSelection {
  readonly word: Word
  readonly history: string[]
}

export type NameValidationResult =
  | { ok: true; names: string[] }
  | {
      ok: false
      reason: 'empty' | 'duplicate' | 'too_many' | 'too_few' | 'too_long'
    }

export type GuessResult = 'correct' | 'incorrect' | 'empty'

type WordSeed = readonly [
  Exclude<Category, 'all'>,
  Difficulty,
  string,
  string
]

export const MIN_PLAYERS = 3
export const MAX_PLAYERS = 20
export const MAX_IMPOSTORS = 19
export const MAX_HISTORY = 500
export const MAX_PLAYER_NAME_LENGTH = 24

const UINT32_RANGE = 0x1_0000_0000

const VALID_CATEGORIES = new Set<Exclude<Category, 'all'>>([
  'animals',
  'food',
  'places',
  'objects',
  'nature',
  'technology',
  'sports',
  'entertainment',
  'travel',
  'science'
])

const VALID_DIFFICULTIES = new Set<Difficulty>([
  'easy',
  'medium',
  'hard'
])

export const CATEGORY_LABELS: Record<Language, Record<Category, string>> = {
  fi: {
    all: 'Kaikki kategoriat',
    animals: 'Eläimet',
    food: 'Ruoka ja juoma',
    places: 'Paikat',
    objects: 'Esineet',
    nature: 'Luonto',
    technology: 'Teknologia',
    sports: 'Urheilu',
    entertainment: 'Viihde ja musiikki',
    travel: 'Matkailu',
    science: 'Tiede'
  },
  en: {
    all: 'All categories',
    animals: 'Animals',
    food: 'Food & drinks',
    places: 'Places',
    objects: 'Objects',
    nature: 'Nature',
    technology: 'Technology',
    sports: 'Sports',
    entertainment: 'Entertainment & music',
    travel: 'Travel',
    science: 'Science'
  }
}

export const DIFFICULTY_LABELS: Record<Language, Record<Difficulty, string>> = {
  fi: {
    easy: 'Helppo',
    medium: 'Keskitaso',
    hard: 'Vaikea'
  },
  en: {
    easy: 'Easy',
    medium: 'Medium',
    hard: 'Hard'
  }
}

export const GAME_MODE_LABELS: Record<Language, Record<GameMode, string>> = {
  fi: {
    classic: 'Klassinen',
    double: 'Kaksoishuijari',
    hard: 'Vaikea',
    sudden: 'Äkkikuolema',
    mystery: 'Mysteeritila',
    extra: 'Erikoistila',
    custom: 'Mukautettu'
  },
  en: {
    classic: 'Classic',
    double: 'Double Impostor',
    hard: 'Hard',
    sudden: 'Sudden Death',
    mystery: 'Mystery Mode',
    extra: 'Special Mode',
    custom: 'Custom'
  }
}

// --------------------------------------------------
// WORD DATABASE
// --------------------------------------------------

const WORD_SEEDS: readonly WordSeed[] = [
  // ANIMALS
  ['animals', 'easy', 'Kissa', 'Cat'],
  ['animals', 'easy', 'Koira', 'Dog'],
  ['animals', 'easy', 'Hevonen', 'Horse'],
  ['animals', 'easy', 'Kani', 'Rabbit'],
  ['animals', 'easy', 'Leijona', 'Lion'],
  ['animals', 'easy', 'Norsu', 'Elephant'],
  ['animals', 'easy', 'Pingviini', 'Penguin'],
  ['animals', 'easy', 'Perhonen', 'Butterfly'],
  ['animals', 'easy', 'Delfiini', 'Dolphin'],
  ['animals', 'easy', 'Kilpikonna', 'Turtle'],
  ['animals', 'easy', 'Karhu', 'Bear'],
  ['animals', 'easy', 'Kettu', 'Fox'],
  ['animals', 'easy', 'Susi', 'Wolf'],
  ['animals', 'easy', 'Apina', 'Monkey'],
  ['animals', 'easy', 'Kirahvi', 'Giraffe'],
  ['animals', 'easy', 'Seepra', 'Zebra'],
  ['animals', 'easy', 'Pöllö', 'Owl'],
  ['animals', 'easy', 'Hai', 'Shark'],
  ['animals', 'easy', 'Valas', 'Whale'],
  ['animals', 'easy', 'Sammakko', 'Frog'],
  ['animals', 'easy', 'Mehiläinen', 'Bee'],
  ['animals', 'easy', 'Possu', 'Pig'],
  ['animals', 'easy', 'Lammas', 'Sheep'],
  ['animals', 'easy', 'Lehmä', 'Cow'],
  ['animals', 'easy', 'Kana', 'Chicken'],
  ['animals', 'easy', 'Ankka', 'Duck'],
  ['animals', 'easy', 'Hiiri', 'Mouse'],
  ['animals', 'easy', 'Orava', 'Squirrel'],
  ['animals', 'easy', 'Hirvi', 'Moose'],
  ['animals', 'easy', 'Peura', 'Deer'],
  ['animals', 'medium', 'Mustekala', 'Octopus'],
  ['animals', 'medium', 'Kameleontti', 'Chameleon'],
  ['animals', 'medium', 'Flamingo', 'Flamingo'],
  ['animals', 'medium', 'Siili', 'Hedgehog'],
  ['animals', 'medium', 'Krokotiili', 'Crocodile'],
  ['animals', 'medium', 'Leopardi', 'Leopard'],
  ['animals', 'medium', 'Sarvikuono', 'Rhinoceros'],
  ['animals', 'medium', 'Laama', 'Llama'],
  ['animals', 'medium', 'Mäyrä', 'Badger'],
  ['animals', 'medium', 'Saukko', 'Otter'],
  ['animals', 'medium', 'Majava', 'Beaver'],
  ['animals', 'medium', 'Riikinkukko', 'Peacock'],
  ['animals', 'medium', 'Kenguru', 'Kangaroo'],
  ['animals', 'medium', 'Koala', 'Koala'],
  ['animals', 'medium', 'Hylje', 'Seal'],
  ['animals', 'medium', 'Mursu', 'Walrus'],
  ['animals', 'medium', 'Poro', 'Reindeer'],
  ['animals', 'medium', 'Skorpioni', 'Scorpion'],
  ['animals', 'medium', 'Tarantelli', 'Tarantula'],
  ['animals', 'medium', 'Papukaija', 'Parrot'],
  ['animals', 'hard', 'Aksolotli', 'Axolotl'],
  ['animals', 'hard', 'Narvali', 'Narwhal'],
  ['animals', 'hard', 'Vesinokkaeläin', 'Platypus'],
  ['animals', 'hard', 'Okapi', 'Okapi'],
  ['animals', 'hard', 'Kapibara', 'Capybara'],
  ['animals', 'hard', 'Tapiiri', 'Tapir'],
  ['animals', 'hard', 'Fenekki', 'Fennec fox'],
  ['animals', 'hard', 'Pangoliini', 'Pangolin'],
  ['animals', 'hard', 'Laiskiainen', 'Sloth'],
  ['animals', 'hard', 'Kaskelotti', 'Sperm whale'],
  ['animals', 'hard', 'Kondori', 'Condor'],
  ['animals', 'hard', 'Muurahaiskarhu', 'Anteater'],

  // FOOD
  ['food', 'easy', 'Pizza', 'Pizza'],
  ['food', 'easy', 'Suklaa', 'Chocolate'],
  ['food', 'easy', 'Jäätelö', 'Ice cream'],
  ['food', 'easy', 'Omena', 'Apple'],
  ['food', 'easy', 'Hampurilainen', 'Hamburger'],
  ['food', 'easy', 'Pannukakku', 'Pancake'],
  ['food', 'easy', 'Popcorn', 'Popcorn'],
  ['food', 'easy', 'Ranskalaiset', 'French fries'],
  ['food', 'easy', 'Taco', 'Taco'],
  ['food', 'easy', 'Kakku', 'Cake'],
  ['food', 'easy', 'Donitsi', 'Doughnut'],
  ['food', 'easy', 'Banaani', 'Banana'],
  ['food', 'easy', 'Mansikka', 'Strawberry'],
  ['food', 'easy', 'Vesimeloni', 'Watermelon'],
  ['food', 'easy', 'Pasta', 'Pasta'],
  ['food', 'easy', 'Hodari', 'Hot dog'],
  ['food', 'easy', 'Keksi', 'Cookie'],
  ['food', 'easy', 'Juusto', 'Cheese'],
  ['food', 'easy', 'Leipä', 'Bread'],
  ['food', 'easy', 'Kahvi', 'Coffee'],
  ['food', 'easy', 'Tee', 'Tea'],
  ['food', 'easy', 'Limonadi', 'Lemonade'],
  ['food', 'easy', 'Pirtelö', 'Milkshake'],
  ['food', 'easy', 'Munakas', 'Omelette'],
  ['food', 'easy', 'Keitto', 'Soup'],
  ['food', 'easy', 'Porkkana', 'Carrot'],
  ['food', 'easy', 'Kurkku', 'Cucumber'],
  ['food', 'easy', 'Tomaatti', 'Tomato'],
  ['food', 'easy', 'Sipsit', 'Chips'],
  ['food', 'easy', 'Karkki', 'Candy'],
  ['food', 'medium', 'Sushi', 'Sushi'],
  ['food', 'medium', 'Lasagne', 'Lasagna'],
  ['food', 'medium', 'Croissant', 'Croissant'],
  ['food', 'medium', 'Smoothie', 'Smoothie'],
  ['food', 'medium', 'Guacamole', 'Guacamole'],
  ['food', 'medium', 'Ravioli', 'Ravioli'],
  ['food', 'medium', 'Falafel', 'Falafel'],
  ['food', 'medium', 'Risotto', 'Risotto'],
  ['food', 'medium', 'Mochi', 'Mochi'],
  ['food', 'medium', 'Kimchi', 'Kimchi'],
  ['food', 'medium', 'Burrito', 'Burrito'],
  ['food', 'medium', 'Paella', 'Paella'],
  ['food', 'medium', 'Hummus', 'Hummus'],
  ['food', 'medium', 'Brownie', 'Brownie'],
  ['food', 'medium', 'Pretzel', 'Pretzel'],
  ['food', 'medium', 'Nuudelikeitto', 'Noodle soup'],
  ['food', 'medium', 'Mustikkapiirakka', 'Blueberry pie'],
  ['food', 'medium', 'Korvapuusti', 'Cinnamon roll'],
  ['food', 'medium', 'Lihapulla', 'Meatball'],
  ['food', 'medium', 'Poke-kulho', 'Poke bowl'],
  ['food', 'hard', 'Sahrami', 'Saffron'],
  ['food', 'hard', 'Fondue', 'Fondue'],
  ['food', 'hard', 'Hapanjuurileipä', 'Sourdough bread'],
  ['food', 'hard', 'Tiramisu', 'Tiramisu'],
  ['food', 'hard', 'Ratatouille', 'Ratatouille'],
  ['food', 'hard', 'Lakritsi', 'Liquorice'],
  ['food', 'hard', 'Miso', 'Miso'],
  ['food', 'hard', 'Tempeh', 'Tempeh'],
  ['food', 'hard', 'Ceviche', 'Ceviche'],
  ['food', 'hard', 'Macaron', 'Macaron'],
  ['food', 'hard', 'Kardemumma', 'Cardamom'],
  ['food', 'hard', 'Kombucha', 'Kombucha'],

  // PLACES
  ['places', 'easy', 'Ranta', 'Beach'],
  ['places', 'easy', 'Koulu', 'School'],
  ['places', 'easy', 'Lentokenttä', 'Airport'],
  ['places', 'easy', 'Sairaala', 'Hospital'],
  ['places', 'easy', 'Linna', 'Castle'],
  ['places', 'easy', 'Kirjasto', 'Library'],
  ['places', 'easy', 'Kauppa', 'Shop'],
  ['places', 'easy', 'Ravintola', 'Restaurant'],
  ['places', 'easy', 'Elokuvateatteri', 'Cinema'],
  ['places', 'easy', 'Uimahalli', 'Swimming pool'],
  ['places', 'easy', 'Puisto', 'Park'],
  ['places', 'easy', 'Kirkko', 'Church'],
  ['places', 'easy', 'Koti', 'Home'],
  ['places', 'easy', 'Mökki', 'Cabin'],
  ['places', 'easy', 'Kuntosali', 'Gym'],
  ['places', 'easy', 'Kahvila', 'Café'],
  ['places', 'easy', 'Eläintarha', 'Zoo'],
  ['places', 'easy', 'Museo', 'Museum'],
  ['places', 'easy', 'Asema', 'Station'],
  ['places', 'easy', 'Leikkipuisto', 'Playground'],
  ['places', 'medium', 'Majakka', 'Lighthouse'],
  ['places', 'medium', 'Huvipuisto', 'Amusement park'],
  ['places', 'medium', 'Akvaario', 'Aquarium'],
  ['places', 'medium', 'Pilvenpiirtäjä', 'Skyscraper'],
  ['places', 'medium', 'Kaupungintalo', 'City hall'],
  ['places', 'medium', 'Juna-asema', 'Train station'],
  ['places', 'medium', 'Teatteri', 'Theatre'],
  ['places', 'medium', 'Sirkus', 'Circus'],
  ['places', 'medium', 'Stadion', 'Stadium'],
  ['places', 'medium', 'Maatila', 'Farm'],
  ['places', 'medium', 'Luola', 'Cave'],
  ['places', 'medium', 'Satama', 'Harbour'],
  ['places', 'medium', 'Markkinat', 'Market'],
  ['places', 'medium', 'Kylpylä', 'Spa'],
  ['places', 'medium', 'Lumilinna', 'Snow castle'],
  ['places', 'hard', 'Tähtitorni', 'Observatory'],
  ['places', 'hard', 'Luostari', 'Monastery'],
  ['places', 'hard', 'Labyrintti', 'Labyrinth'],
  ['places', 'hard', 'Amfiteatteri', 'Amphitheatre'],
  ['places', 'hard', 'Arkeologinen kaivaus', 'Archaeological dig'],
  ['places', 'hard', 'Maanalainen bunkkeri', 'Underground bunker'],
  ['places', 'hard', 'Kummitustalo', 'Haunted house'],
  ['places', 'hard', 'Kasvitieteellinen puutarha', 'Botanical garden'],
  ['places', 'hard', 'Observatorio', 'Observatory'],
  ['places', 'hard', 'Rauniolinna', 'Castle ruins'],

  // OBJECTS
  ['objects', 'easy', 'Sateenvarjo', 'Umbrella'],
  ['objects', 'easy', 'Kitara', 'Guitar'],
  ['objects', 'easy', 'Polkupyörä', 'Bicycle'],
  ['objects', 'easy', 'Kamera', 'Camera'],
  ['objects', 'easy', 'Hammasharja', 'Toothbrush'],
  ['objects', 'easy', 'Reppu', 'Backpack'],
  ['objects', 'easy', 'Tyyny', 'Pillow'],
  ['objects', 'easy', 'Lamppu', 'Lamp'],
  ['objects', 'easy', 'Kello', 'Clock'],
  ['objects', 'easy', 'Sakset', 'Scissors'],
  ['objects', 'easy', 'Avain', 'Key'],
  ['objects', 'easy', 'Lompakko', 'Wallet'],
  ['objects', 'easy', 'Peili', 'Mirror'],
  ['objects', 'easy', 'Hattu', 'Hat'],
  ['objects', 'easy', 'Aurinkolasit', 'Sunglasses'],
  ['objects', 'easy', 'Jalkapallo', 'Football'],
  ['objects', 'easy', 'Muki', 'Mug'],
  ['objects', 'easy', 'Kirja', 'Book'],
  ['objects', 'easy', 'Sänky', 'Bed'],
  ['objects', 'easy', 'Tuoli', 'Chair'],
  ['objects', 'medium', 'Sukellusvene', 'Submarine'],
  ['objects', 'medium', 'Kaukoputki', 'Telescope'],
  ['objects', 'medium', 'Rullaluistimet', 'Roller skates'],
  ['objects', 'medium', 'Mikroaaltouuni', 'Microwave'],
  ['objects', 'medium', 'Laskuvarjo', 'Parachute'],
  ['objects', 'medium', 'Kompassi', 'Compass'],
  ['objects', 'medium', 'Kruunu', 'Crown'],
  ['objects', 'medium', 'Diskopallo', 'Disco ball'],
  ['objects', 'medium', 'Lumilauta', 'Snowboard'],
  ['objects', 'medium', 'Kauko-ohjain', 'Remote control'],
  ['objects', 'medium', 'Tulostin', 'Printer'],
  ['objects', 'medium', 'Makkaratikku', 'Roasting stick'],
  ['objects', 'medium', 'Herätyskello', 'Alarm clock'],
  ['objects', 'medium', 'Sähköhammasharja', 'Electric toothbrush'],
  ['objects', 'medium', 'Kauppakassi', 'Shopping bag'],
  ['objects', 'hard', 'Tiimalasi', 'Hourglass'],
  ['objects', 'hard', 'Kirjoituskone', 'Typewriter'],
  ['objects', 'hard', 'Gramofoni', 'Gramophone'],
  ['objects', 'hard', 'Periskooppi', 'Periscope'],
  ['objects', 'hard', 'Kaleidoskooppi', 'Kaleidoscope'],
  ['objects', 'hard', 'Kudontapuikot', 'Knitting needles'],
  ['objects', 'hard', 'Vinyylilevy', 'Vinyl record'],
  ['objects', 'hard', 'Vaahtosammutin', 'Fire extinguisher'],
  ['objects', 'hard', 'Silmälappu', 'Eye patch'],
  ['objects', 'hard', 'Soittorasia', 'Music box'],

  // NATURE
  ['nature', 'easy', 'Sateenkaari', 'Rainbow'],
  ['nature', 'easy', 'Vesiputous', 'Waterfall'],
  ['nature', 'easy', 'Metsä', 'Forest'],
  ['nature', 'easy', 'Vuori', 'Mountain'],
  ['nature', 'easy', 'Järvi', 'Lake'],
  ['nature', 'easy', 'Meri', 'Sea'],
  ['nature', 'easy', 'Kukka', 'Flower'],
  ['nature', 'easy', 'Puu', 'Tree'],
  ['nature', 'easy', 'Lumi', 'Snow'],
  ['nature', 'easy', 'Sade', 'Rain'],
  ['nature', 'easy', 'Pilvi', 'Cloud'],
  ['nature', 'easy', 'Auringonlasku', 'Sunset'],
  ['nature', 'easy', 'Jää', 'Ice'],
  ['nature', 'easy', 'Sieni', 'Mushroom'],
  ['nature', 'easy', 'Mänty', 'Pine tree'],
  ['nature', 'easy', 'Aalto', 'Wave'],
  ['nature', 'medium', 'Tulivuori', 'Volcano'],
  ['nature', 'medium', 'Revontulet', 'Northern lights'],
  ['nature', 'medium', 'Koralliriutta', 'Coral reef'],
  ['nature', 'medium', 'Aavikko', 'Desert'],
  ['nature', 'medium', 'Suo', 'Swamp'],
  ['nature', 'medium', 'Kanjonin rotko', 'Canyon'],
  ['nature', 'medium', 'Myrsky', 'Storm'],
  ['nature', 'medium', 'Pohjantähti', 'North Star'],
  ['nature', 'medium', 'Auringonkukka', 'Sunflower'],
  ['nature', 'medium', 'Lumivyöry', 'Avalanche'],
  ['nature', 'medium', 'Kuuma lähde', 'Hot spring'],
  ['nature', 'medium', 'Kuunpimennys', 'Lunar eclipse'],
  ['nature', 'hard', 'Jäätikkö', 'Glacier'],
  ['nature', 'hard', 'Geysir', 'Geyser'],
  ['nature', 'hard', 'Mangrovemetsä', 'Mangrove forest'],
  ['nature', 'hard', 'Revontulivyö', 'Aurora oval'],
  ['nature', 'hard', 'Vuorovesi', 'Tide'],
  ['nature', 'hard', 'Dyyni', 'Dune'],
  ['nature', 'hard', 'Ikirouta', 'Permafrost'],
  ['nature', 'hard', 'Fossiilinen koralliriutta', 'Fossil reef'],
  ['nature', 'hard', 'Kivimuodostelma', 'Rock formation'],
  ['nature', 'hard', 'Aarniometsä', 'Old-growth forest'],

  // TECHNOLOGY
  ['technology', 'easy', 'Puhelin', 'Phone'],
  ['technology', 'easy', 'Tietokone', 'Computer'],
  ['technology', 'easy', 'Televisio', 'Television'],
  ['technology', 'easy', 'Kuulokkeet', 'Headphones'],
  ['technology', 'easy', 'Pelikonsoli', 'Game console'],
  ['technology', 'easy', 'Robotti', 'Robot'],
  ['technology', 'easy', 'Tabletti', 'Tablet'],
  ['technology', 'easy', 'Näppäimistö', 'Keyboard'],
  ['technology', 'easy', 'Hiiri', 'Computer mouse'],
  ['technology', 'easy', 'Älykello', 'Smartwatch'],
  ['technology', 'easy', 'Kaiutin', 'Speaker'],
  ['technology', 'easy', 'Laturi', 'Charger'],
  ['technology', 'medium', 'Lennokki', 'Drone'],
  ['technology', 'medium', 'Satelliitti', 'Satellite'],
  ['technology', 'medium', 'Hologrammi', 'Hologram'],
  ['technology', 'medium', 'Virtuaalitodellisuus', 'Virtual reality'],
  ['technology', 'medium', '3D-tulostin', '3D printer'],
  ['technology', 'medium', 'Kosketusnäyttö', 'Touchscreen'],
  ['technology', 'medium', 'Aurinkopaneeli', 'Solar panel'],
  ['technology', 'medium', 'Sormenjälkitunnistin', 'Fingerprint scanner'],
  ['technology', 'medium', 'Käännössovellus', 'Translation app'],
  ['technology', 'medium', 'Itseajava auto', 'Self-driving car'],
  ['technology', 'medium', 'Sähköpotkulauta', 'Electric scooter'],
  ['technology', 'medium', 'Älykaiutin', 'Smart speaker'],
  ['technology', 'hard', 'Kvanttitietokone', 'Quantum computer'],
  ['technology', 'hard', 'Neuroverkko', 'Neural network'],
  ['technology', 'hard', 'Biometriikka', 'Biometrics'],
  ['technology', 'hard', 'Kyberturvallisuus', 'Cybersecurity'],
  ['technology', 'hard', 'Lisätty todellisuus', 'Augmented reality'],
  ['technology', 'hard', 'Fuusioreaktori', 'Fusion reactor'],
  ['technology', 'hard', 'Kuituoptinen kaapeli', 'Fiber-optic cable'],
  ['technology', 'hard', 'Kielimalli', 'Language model'],

  // SPORTS
  ['sports', 'easy', 'Jalkapallo', 'Football'],
  ['sports', 'easy', 'Koripallo', 'Basketball'],
  ['sports', 'easy', 'Tennis', 'Tennis'],
  ['sports', 'easy', 'Uinti', 'Swimming'],
  ['sports', 'easy', 'Juoksu', 'Running'],
  ['sports', 'easy', 'Hiihto', 'Skiing'],
  ['sports', 'easy', 'Pyöräily', 'Cycling'],
  ['sports', 'easy', 'Lentopallo', 'Volleyball'],
  ['sports', 'easy', 'Jääkiekko', 'Ice hockey'],
  ['sports', 'easy', 'Lumilautailu', 'Snowboarding'],
  ['sports', 'easy', 'Nyrkkeily', 'Boxing'],
  ['sports', 'easy', 'Luistelu', 'Skating'],
  ['sports', 'medium', 'Surffaus', 'Surfing'],
  ['sports', 'medium', 'Sulkapallo', 'Badminton'],
  ['sports', 'medium', 'Rullalautailu', 'Skateboarding'],
  ['sports', 'medium', 'Keilaus', 'Bowling'],
  ['sports', 'medium', 'Kiipeily', 'Climbing'],
  ['sports', 'medium', 'Ratsastus', 'Horse riding'],
  ['sports', 'medium', 'Miekkailu', 'Fencing'],
  ['sports', 'medium', 'Curling', 'Curling'],
  ['sports', 'medium', 'Voimistelu', 'Gymnastics'],
  ['sports', 'medium', 'Rugby', 'Rugby'],
  ['sports', 'medium', 'Soutu', 'Rowing'],
  ['sports', 'medium', 'Frisbeegolf', 'Disc golf'],
  ['sports', 'hard', 'Ampumahiihto', 'Biathlon'],
  ['sports', 'hard', 'Seiväshyppy', 'Pole vault'],
  ['sports', 'hard', 'Kolmiloikka', 'Triple jump'],
  ['sports', 'hard', 'Painonnosto', 'Weightlifting'],
  ['sports', 'hard', 'Purjehdus', 'Sailing'],
  ['sports', 'hard', 'Mäkihyppy', 'Ski jumping'],
  ['sports', 'hard', 'Taitoluistelu', 'Figure skating'],
  ['sports', 'hard', 'Suunnistus', 'Orienteering'],

  // ENTERTAINMENT
  ['entertainment', 'easy', 'Toy Story', 'Toy Story'],
  ['entertainment', 'easy', 'Batman', 'Batman'],
  ['entertainment', 'easy', 'Shrek', 'Shrek'],
  ['entertainment', 'easy', 'Frozen', 'Frozen'],
  ['entertainment', 'easy', 'Piano', 'Piano'],
  ['entertainment', 'easy', 'Rumpu', 'Drum'],
  ['entertainment', 'easy', 'Karaoke', 'Karaoke'],
  ['entertainment', 'easy', 'Sarjakuva', 'Comic book'],
  ['entertainment', 'easy', 'Taikatemppu', 'Magic trick'],
  ['entertainment', 'easy', 'Disco', 'Disco'],
  ['entertainment', 'easy', 'Laulaja', 'Singer'],
  ['entertainment', 'easy', 'Klovni', 'Clown'],
  ['entertainment', 'medium', 'Tappajahai', 'Jaws'],
  ['entertainment', 'medium', 'Jurassic Park', 'Jurassic Park'],
  ['entertainment', 'medium', 'Star Wars', 'Star Wars'],
  ['entertainment', 'medium', 'Harry Potter', 'Harry Potter'],
  ['entertainment', 'medium', 'Saksofoni', 'Saxophone'],
  ['entertainment', 'medium', 'Musikaali', 'Musical'],
  ['entertainment', 'medium', 'Naamiaiset', 'Costume party'],
  ['entertainment', 'medium', 'Stand up -komiikka', 'Stand-up comedy'],
  ['entertainment', 'medium', 'Videopeli', 'Video game'],
  ['entertainment', 'medium', 'Taikuri', 'Magician'],
  ['entertainment', 'medium', 'Sarjakuvasankari', 'Comic-book hero'],
  ['entertainment', 'medium', 'Elokuvan ensi-ilta', 'Movie premiere'],
  ['entertainment', 'hard', 'Inception', 'Inception'],
  ['entertainment', 'hard', 'Metropolis', 'Metropolis'],
  ['entertainment', 'hard', 'Theremin', 'Theremin'],
  ['entertainment', 'hard', 'Sinfonia', 'Symphony'],
  ['entertainment', 'hard', 'Improv-teatteri', 'Improvisational theatre'],
  ['entertainment', 'hard', 'Ooppera', 'Opera'],
  ['entertainment', 'hard', 'Mytologia', 'Mythology'],
  ['entertainment', 'hard', 'Musta komedia', 'Dark comedy'],

  // TRAVEL
  ['travel', 'easy', 'Juna', 'Train'],
  ['travel', 'easy', 'Hotelli', 'Hotel'],
  ['travel', 'easy', 'Lentokone', 'Airplane'],
  ['travel', 'easy', 'Passi', 'Passport'],
  ['travel', 'easy', 'Matkalaukku', 'Suitcase'],
  ['travel', 'easy', 'Kartta', 'Map'],
  ['travel', 'easy', 'Teltta', 'Tent'],
  ['travel', 'easy', 'Risteily', 'Cruise'],
  ['travel', 'easy', 'Taksi', 'Taxi'],
  ['travel', 'easy', 'Retkeily', 'Hiking'],
  ['travel', 'easy', 'Matkamuisto', 'Souvenir'],
  ['travel', 'easy', 'Lomamatka', 'Holiday'],
  ['travel', 'medium', 'Välilasku', 'Layover'],
  ['travel', 'medium', 'Reppureissu', 'Backpacking'],
  ['travel', 'medium', 'Yöjuna', 'Sleeper train'],
  ['travel', 'medium', 'Matkailuauto', 'Motorhome'],
  ['travel', 'medium', 'Lautta', 'Ferry'],
  ['travel', 'medium', 'Risteilyalus', 'Cruise ship'],
  ['travel', 'medium', 'Rautatieasema', 'Railway station'],
  ['travel', 'medium', 'Lähtöportti', 'Departure gate'],
  ['travel', 'medium', 'Opastettu kierros', 'Guided tour'],
  ['travel', 'medium', 'Reittisuunnitelma', 'Itinerary'],
  ['travel', 'hard', 'Interrail', 'Interrail'],
  ['travel', 'hard', 'Vaellusreitti', 'Trekking route'],
  ['travel', 'hard', 'Matkaväsymys', 'Jet lag'],
  ['travel', 'hard', 'Matkustusasiakirja', 'Travel document'],
  ['travel', 'hard', 'Kaukoliikenne', 'Long-distance travel'],
  ['travel', 'hard', 'Napapiiri', 'Arctic Circle'],
  ['travel', 'hard', 'Yöpyminen riippumatossa', 'Hammock camping'],

  // SCIENCE
  ['science', 'easy', 'Kuu', 'Moon'],
  ['science', 'easy', 'Dinosaurus', 'Dinosaur'],
  ['science', 'easy', 'Aurinko', 'Sun'],
  ['science', 'easy', 'Planeetta', 'Planet'],
  ['science', 'easy', 'Solu', 'Cell'],
  ['science', 'easy', 'Magneetti', 'Magnet'],
  ['science', 'easy', 'Luuranko', 'Skeleton'],
  ['science', 'easy', 'Painovoima', 'Gravity'],
  ['science', 'easy', 'Teleskooppi', 'Telescope'],
  ['science', 'easy', 'Fossiili', 'Fossil'],
  ['science', 'easy', 'Raketti', 'Rocket'],
  ['science', 'easy', 'Tulivuori', 'Volcano'],
  ['science', 'medium', 'Musta aukko', 'Black hole'],
  ['science', 'medium', 'Yhteyttäminen', 'Photosynthesis'],
  ['science', 'medium', 'Pimennys', 'Eclipse'],
  ['science', 'medium', 'Atomimalli', 'Atomic model'],
  ['science', 'medium', 'Komeetta', 'Comet'],
  ['science', 'medium', 'Meteoriitti', 'Meteorite'],
  ['science', 'medium', 'DNA', 'DNA'],
  ['science', 'medium', 'Laboratorio', 'Laboratory'],
  ['science', 'medium', 'Mikroskooppi', 'Microscope'],
  ['science', 'medium', 'Eksoplaneetta', 'Exoplanet'],
  ['science', 'medium', 'Kaasupilvi', 'Nebula'],
  ['science', 'hard', 'Kvanttimekaniikka', 'Quantum mechanics'],
  ['science', 'hard', 'Pimeä aine', 'Dark matter'],
  ['science', 'hard', 'Mikrobiomi', 'Microbiome'],
  ['science', 'hard', 'Tektoninen laatta', 'Tectonic plate'],
  ['science', 'hard', 'Antimateria', 'Antimatter'],
  ['science', 'hard', 'Kromosomi', 'Chromosome'],
  ['science', 'hard', 'Neutronitähti', 'Neutron star'],
  ['science', 'hard', 'Entropia', 'Entropy'],
  ['science', 'hard', 'Karbonaatio', 'Carbonation']
]

// --------------------------------------------------
// WORD DATABASE EXPORT
// --------------------------------------------------

export const WORDS: readonly Word[] = Object.freeze(
  WORD_SEEDS.map(([category, difficulty, fi, en], index) =>
    Object.freeze({
      id: `${category}-${index + 1}`,
      category,
      difficulty,
      fi,
      en
    })
  )
)

export const WORD_COUNT = WORDS.length

export const WORDS_BY_CATEGORY: Readonly<
  Record<Exclude<Category, 'all'>, readonly Word[]>
> = Object.freeze({
  animals: Object.freeze(WORDS.filter(word => word.category === 'animals')),
  food: Object.freeze(WORDS.filter(word => word.category === 'food')),
  places: Object.freeze(WORDS.filter(word => word.category === 'places')),
  objects: Object.freeze(WORDS.filter(word => word.category === 'objects')),
  nature: Object.freeze(WORDS.filter(word => word.category === 'nature')),
  technology: Object.freeze(WORDS.filter(word => word.category === 'technology')),
  sports: Object.freeze(WORDS.filter(word => word.category === 'sports')),
  entertainment: Object.freeze(
    WORDS.filter(word => word.category === 'entertainment')
  ),
  travel: Object.freeze(WORDS.filter(word => word.category === 'travel')),
  science: Object.freeze(WORDS.filter(word => word.category === 'science'))
})

// --------------------------------------------------
// RANDOM NUMBER GENERATION
// --------------------------------------------------

export function randomInt(max: number): number {
  if (
    !Number.isSafeInteger(max) ||
    max <= 0 ||
    max > UINT32_RANGE
  ) {
    throw new RangeError(
      'Maximum must be a positive safe integer no greater than 2^32.'
    )
  }

  const cryptoObject = globalThis.crypto

  if (typeof cryptoObject?.getRandomValues !== 'function') {
    throw new Error('Web Crypto is required for secure random numbers.')
  }

  const limit = Math.floor(UINT32_RANGE / max) * max
  const buffer = new Uint32Array(1)
  let value: number

  do {
    cryptoObject.getRandomValues(buffer)
    value = buffer[0]
  } while (value >= limit)

  return value % max
}

// --------------------------------------------------
// ARRAY SHUFFLING
// --------------------------------------------------

export function shuffle<T>(input: readonly T[]): T[] {
  const values = [...input]

  for (let index = values.length - 1; index > 0; index--) {
    const other = randomInt(index + 1)
    ;[values[index], values[other]] = [values[other], values[index]]
  }

  return values
}

// --------------------------------------------------
// WORD SELECTION
// --------------------------------------------------

export function chooseWord(
  category: Category,
  difficulty: Difficulty,
  history: readonly string[]
): WordSelection | null {
  const categoryPool =
    category === 'all'
      ? WORDS
      : WORDS_BY_CATEGORY[category as Exclude<Category, 'all'>]

  if (!categoryPool?.length) return null

  const exactPool = categoryPool.filter(word => word.difficulty === difficulty)
  const pool = exactPool.length > 0 ? exactPool : categoryPool
  const used = new Set(history)
  let candidates = pool.filter(word => !used.has(word.id))

  if (candidates.length === 0) candidates = [...pool]
  if (candidates.length === 0) return null

  const word = candidates[randomInt(candidates.length)]
  const nextHistory = history.filter(id => id !== word.id)

  return {
    word,
    history: [...nextHistory, word.id].slice(-MAX_HISTORY)
  }
}

// --------------------------------------------------
// WORD HELPERS
// --------------------------------------------------

export function getWord(id: string): Word | undefined {
  return WORDS.find(word => word.id === id)
}

export function getWordsByDifficulty(difficulty: Difficulty): Word[] {
  return WORDS.filter(word => word.difficulty === difficulty)
}

export function getWordsByCategory(category: Category): Word[] {
  return category === 'all'
    ? [...WORDS]
    : [...WORDS_BY_CATEGORY[category as Exclude<Category, 'all'>]]
}

export function getWordTranslation(word: Word, language: Language): string {
  return word[language]
}

// --------------------------------------------------
// PLAYER NAME MANAGEMENT
// --------------------------------------------------

function isString(value: unknown): value is string {
  return typeof value === 'string'
}

export function cleanNames(names: readonly string[]): string[] {
  if (!Array.isArray(names)) return []

  return names.map(name =>
    isString(name)
      ? name.normalize('NFC').trim().replace(/\s+/gu, ' ')
      : ''
  )
}

export function validateNames(names: readonly string[]): NameValidationResult {
  if (!Array.isArray(names)) {
    return { ok: false, reason: 'empty' }
  }

  if (names.length === 0) {
    return { ok: false, reason: 'empty' }
  }

  if (names.length < MIN_PLAYERS) {
    return { ok: false, reason: 'too_few' }
  }

  if (names.length > MAX_PLAYERS) {
    return { ok: false, reason: 'too_many' }
  }

  if (!names.every(isString)) {
    return { ok: false, reason: 'empty' }
  }

  const cleaned = cleanNames(names)

  if (cleaned.some(name => name.length === 0)) {
    return { ok: false, reason: 'empty' }
  }

  if (cleaned.some(name => [...name].length > MAX_PLAYER_NAME_LENGTH)) {
    return { ok: false, reason: 'too_long' }
  }

  const normalized = cleaned.map(name => name.toLocaleLowerCase('fi-FI'))

  if (new Set(normalized).size !== normalized.length) {
    return { ok: false, reason: 'duplicate' }
  }

  return { ok: true, names: cleaned }
}

// --------------------------------------------------
// IMPOSTOR COUNT
// --------------------------------------------------

export function recommendedImpostors(playerCount: number): number {
  if (!Number.isFinite(playerCount)) return 1

  const safeCount = Math.max(
    MIN_PLAYERS,
    Math.min(MAX_PLAYERS, Math.floor(playerCount))
  )

  return Math.max(
    1,
    Math.min(Math.ceil(safeCount / 6), Math.floor(safeCount / 3))
  )
}

export function validateImpostorCount(
  playerCount: number,
  impostorCount: number
): boolean {
  return (
    Number.isInteger(playerCount) &&
    Number.isInteger(impostorCount) &&
    playerCount >= MIN_PLAYERS &&
    playerCount <= MAX_PLAYERS &&
    impostorCount >= 1 &&
    impostorCount < playerCount &&
    impostorCount <= MAX_IMPOSTORS
  )
}

// --------------------------------------------------
// ROLE ASSIGNMENT
// --------------------------------------------------

export function assignRoles(
  names: readonly string[],
  impostorCount: number
): Player[] {
  const validation = validateNames(names)

  if (!validation.ok) {
    throw new Error(`Invalid player list: ${validation.reason}`)
  }

  if (!validateImpostorCount(validation.names.length, impostorCount)) {
    throw new Error('Invalid impostor count.')
  }

  const impostorIndexes = new Set(
    shuffle(validation.names.map((_, index) => index)).slice(0, impostorCount)
  )

  return validation.names.map((name, index) => ({
    id: `player-${index + 1}`,
    name,
    impostor: impostorIndexes.has(index)
  }))
}

// --------------------------------------------------
// PLAYER HELPERS
// --------------------------------------------------

export function getImpostors(players: readonly Player[]): Player[] {
  return players.filter(player => player.impostor)
}

export function getCrewmates(players: readonly Player[]): Player[] {
  return players.filter(player => !player.impostor)
}

export function findPlayer(
  players: readonly Player[],
  playerId: string
): Player | undefined {
  return players.find(player => player.id === playerId)
}

// --------------------------------------------------
// VOTING VALIDATION
// --------------------------------------------------

export function validateVotes(
  votes: readonly Vote[],
  players: readonly Player[],
  requireAllPlayers = false
): boolean {
  if (!Array.isArray(votes) || !Array.isArray(players)) return false

  const playerIds = new Set<string>()

  for (const player of players) {
    if (
      !player ||
      typeof player.id !== 'string' ||
      player.id.length === 0 ||
      playerIds.has(player.id)
    ) {
      return false
    }

    playerIds.add(player.id)
  }

  const voters = new Set<string>()

  for (const vote of votes) {
    if (
      !vote ||
      typeof vote.voterId !== 'string' ||
      typeof vote.targetId !== 'string' ||
      !playerIds.has(vote.voterId) ||
      !playerIds.has(vote.targetId) ||
      vote.voterId === vote.targetId ||
      voters.has(vote.voterId)
    ) {
      return false
    }

    voters.add(vote.voterId)
  }

  return !requireAllPlayers || voters.size === playerIds.size
}

// --------------------------------------------------
// VOTE COUNTING
// --------------------------------------------------

export function voteCounts(votes: readonly Vote[]): Map<string, number> {
  const counts = new Map<string, number>()

  for (const vote of votes) {
    counts.set(vote.targetId, (counts.get(vote.targetId) ?? 0) + 1)
  }

  return counts
}

export function voteLeaders(votes: readonly Vote[]): string[] {
  const counts = voteCounts(votes)

  if (counts.size === 0) return []

  const maximum = Math.max(...counts.values())

  return [...counts.entries()]
    .filter(([, count]) => count === maximum)
    .map(([id]) => id)
}

// --------------------------------------------------
// IMPOSTOR DETECTION
// --------------------------------------------------

export function caughtImpostors(
  votes: readonly Vote[],
  players: readonly Player[]
): string[] {
  if (!validateVotes(votes, players)) return []

  const impostors = new Set(
    players.filter(player => player.impostor).map(player => player.id)
  )

  return voteLeaders(votes).filter(id => impostors.has(id))
}

// --------------------------------------------------
// GAME WIN CONDITIONS
// --------------------------------------------------

export function groupWins(
  votes: readonly Vote[],
  players: readonly Player[],
  catchAll: boolean
): boolean {
  if (
    !Array.isArray(players) ||
    players.length === 0 ||
    !validateVotes(votes, players, true)
  ) {
    return false
  }

  const impostors = players.filter(player => player.impostor)

  if (impostors.length === 0) return false

  const caught = new Set(caughtImpostors(votes, players))

  return catchAll
    ? impostors.every(player => caught.has(player.id))
    : impostors.some(player => caught.has(player.id))
}

export function impostorsWin(
  players: readonly Player[],
  eliminatedIds: readonly string[]
): boolean {
  if (!Array.isArray(players) || !Array.isArray(eliminatedIds)) return false

  const playerIds = new Set<string>()

  for (const player of players) {
    if (
      !player ||
      typeof player.id !== 'string' ||
      player.id.length === 0 ||
      playerIds.has(player.id)
    ) {
      return false
    }

    playerIds.add(player.id)
  }

  const impostors = players.filter(player => player.impostor)

  if (impostors.length === 0) return false

  const eliminated = new Set(eliminatedIds)

  if ([...eliminated].some(id => typeof id !== 'string' || !playerIds.has(id))) {
    return false
  }

  return impostors.every(player => eliminated.has(player.id))
}

// --------------------------------------------------
// WORD GUESSING
// --------------------------------------------------

export function normalizeGuess(value: string): string {
  return value
    .normalize('NFC')
    .trim()
    .replace(/\s+/gu, ' ')
    .toLocaleLowerCase('fi-FI')
}

export function guessMatches(guess: string, word: string): boolean {
  const normalizedGuess = normalizeGuess(guess)
  const normalizedWord = normalizeGuess(word)

  return normalizedGuess.length > 0 && normalizedGuess === normalizedWord
}

export function checkGuess(guess: string, word: string): GuessResult {
  if (!guess.trim()) return 'empty'

  return guessMatches(guess, word) ? 'correct' : 'incorrect'
}

// --------------------------------------------------
// GAME STATISTICS
// --------------------------------------------------

export function getGameStatistics(players: readonly Player[]) {
  const impostors = players.filter(player => player.impostor).length

  return {
    totalPlayers: players.length,
    impostors,
    crewmates: players.length - impostors,
    impostorPercentage:
      players.length > 0
        ? Math.round((impostors / players.length) * 100)
        : 0
  }
}

// --------------------------------------------------
// DATA INTEGRITY
// --------------------------------------------------

export function validateWordDatabase(): boolean {
  const ids = new Set<string>()
  const translations = new Set<string>()

  for (const word of WORDS) {
    if (
      !word ||
      typeof word.id !== 'string' ||
      !/^[a-z]+-\d+$/.test(word.id) ||
      ids.has(word.id) ||
      !VALID_CATEGORIES.has(word.category) ||
      !VALID_DIFFICULTIES.has(word.difficulty) ||
      typeof word.fi !== 'string' ||
      typeof word.en !== 'string' ||
      word.fi.length === 0 ||
      word.en.length === 0 ||
      word.fi !== word.fi.normalize('NFC').trim() ||
      word.en !== word.en.normalize('NFC').trim() ||
      /\s{2,}/u.test(word.fi) ||
      /\s{2,}/u.test(word.en)
    ) {
      return false
    }

    ids.add(word.id)

    const translationKey = [
      word.category,
      normalizeGuess(word.fi),
      normalizeGuess(word.en)
    ].join('|')

    if (translations.has(translationKey)) return false
    translations.add(translationKey)
  }

  for (const category of VALID_CATEGORIES) {
    const categoryWords = WORDS_BY_CATEGORY[category]

    if (
      !Array.isArray(categoryWords) ||
      categoryWords.some(word => word.category !== category) ||
      categoryWords.length !== WORDS.filter(word => word.category === category).length
    ) {
      return false
    }
  }

  return WORD_COUNT === WORDS.length
}

// --------------------------------------------------
// DEFAULT EXPORTS
// --------------------------------------------------

export const GAME_CONFIG = {
  minPlayers: MIN_PLAYERS,
  maxPlayers: MAX_PLAYERS,
  maxPlayerNameLength: MAX_PLAYER_NAME_LENGTH,
  maxHistory: MAX_HISTORY,
  defaultLanguage: 'fi' as Language,
  defaultCategory: 'all' as Category,
  defaultDifficulty: 'medium' as Difficulty,
  defaultGameMode: 'classic' as GameMode
} as const
