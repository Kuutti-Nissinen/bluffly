export type Language = 'en' | 'fi'
export type Difficulty = 'easy' | 'medium' | 'hard'
export type Category =
  | 'everything'
  | 'animals'
  | 'food'
  | 'places'
  | 'objects'
  | 'movies'
  | 'sports'
  | 'nature'
  | 'technology'
  | 'professions'
  | 'everyday'
  | 'famous'
  | 'games'
  | 'travel'
  | 'music'
  | 'science'
  | 'history'
  | 'fantasy'

export type Word = {
  id: string
  category: Exclude<Category, 'everything'>
  difficulty: Difficulty
  en: string
  fi: string
}

export type Player = {
  id: string
  name: string
  impostor: boolean
}

export type Vote = {
  voterId: string
  targetId: string
}

export type GameOptions = {
  players: number
  impostors: number
  rounds: number
  secretVoting: boolean
  impostorsMustAllBeCaught: boolean
  impostorGuessEnabled: boolean
  category: Category
  difficulty: Difficulty
}

export const WORDS: Word[] = [
  { id: 'cat', category: 'animals', difficulty: 'easy', en: 'Cat', fi: 'Kissa' },
  { id: 'dog', category: 'animals', difficulty: 'easy', en: 'Dog', fi: 'Koira' },
  { id: 'elephant', category: 'animals', difficulty: 'easy', en: 'Elephant', fi: 'Norsu' },
  { id: 'penguin', category: 'animals', difficulty: 'easy', en: 'Penguin', fi: 'Pingviini' },
  { id: 'lion', category: 'animals', difficulty: 'easy', en: 'Lion', fi: 'Leijona' },
  { id: 'butterfly', category: 'animals', difficulty: 'easy', en: 'Butterfly', fi: 'Perhonen' },
  { id: 'dolphin', category: 'animals', difficulty: 'easy', en: 'Dolphin', fi: 'Delfiini' },
  { id: 'rabbit', category: 'animals', difficulty: 'easy', en: 'Rabbit', fi: 'Kani' },
  { id: 'turtle', category: 'animals', difficulty: 'easy', en: 'Turtle', fi: 'Kilpikonna' },
  { id: 'horse', category: 'animals', difficulty: 'easy', en: 'Horse', fi: 'Hevonen' },
  { id: 'octopus', category: 'animals', difficulty: 'medium', en: 'Octopus', fi: 'Mustekala' },
  { id: 'chameleon', category: 'animals', difficulty: 'medium', en: 'Chameleon', fi: 'Kameleontti' },
  { id: 'flamingo', category: 'animals', difficulty: 'medium', en: 'Flamingo', fi: 'Flamingo' },
  { id: 'hedgehog', category: 'animals', difficulty: 'medium', en: 'Hedgehog', fi: 'Siili' },
  { id: 'crocodile', category: 'animals', difficulty: 'medium', en: 'Crocodile', fi: 'Krokotiili' },
  { id: 'axolotl', category: 'animals', difficulty: 'hard', en: 'Axolotl', fi: 'Aksolotli' },
  { id: 'narwhal', category: 'animals', difficulty: 'hard', en: 'Narwhal', fi: 'Narvali' },
  { id: 'platypus', category: 'animals', difficulty: 'hard', en: 'Platypus', fi: 'Vesinokkaeläin' },
  { id: 'pangolin', category: 'animals', difficulty: 'hard', en: 'Pangolin', fi: 'Muurahaiskäpy' },

  { id: 'pizza', category: 'food', difficulty: 'easy', en: 'Pizza', fi: 'Pizza' },
  { id: 'chocolate', category: 'food', difficulty: 'easy', en: 'Chocolate', fi: 'Suklaa' },
  { id: 'ice-cream', category: 'food', difficulty: 'easy', en: 'Ice cream', fi: 'Jäätelö' },
  { id: 'apple', category: 'food', difficulty: 'easy', en: 'Apple', fi: 'Omena' },
  { id: 'hamburger', category: 'food', difficulty: 'easy', en: 'Hamburger', fi: 'Hampurilainen' },
  { id: 'pancake', category: 'food', difficulty: 'easy', en: 'Pancake', fi: 'Pannukakku' },
  { id: 'popcorn', category: 'food', difficulty: 'easy', en: 'Popcorn', fi: 'Popcorn' },
  { id: 'sushi', category: 'food', difficulty: 'medium', en: 'Sushi', fi: 'Sushi' },
  { id: 'lasagna', category: 'food', difficulty: 'medium', en: 'Lasagna', fi: 'Lasagne' },
  { id: 'croissant', category: 'food', difficulty: 'medium', en: 'Croissant', fi: 'Croissant' },
  { id: 'smoothie', category: 'food', difficulty: 'medium', en: 'Smoothie', fi: 'Smoothie' },
  { id: 'guacamole', category: 'food', difficulty: 'medium', en: 'Guacamole', fi: 'Guacamole' },
  { id: 'saffron', category: 'food', difficulty: 'hard', en: 'Saffron', fi: 'Sahrami' },
  { id: 'fondue', category: 'food', difficulty: 'hard', en: 'Fondue', fi: 'Fondue' },
  { id: 'kimchi', category: 'food', difficulty: 'hard', en: 'Kimchi', fi: 'Kimchi' },
  { id: 'sourdough', category: 'food', difficulty: 'hard', en: 'Sourdough', fi: 'Hapanjuurileipä' },

  { id: 'beach', category: 'places', difficulty: 'easy', en: 'Beach', fi: 'Ranta' },
  { id: 'school', category: 'places', difficulty: 'easy', en: 'School', fi: 'Koulu' },
  { id: 'airport', category: 'places', difficulty: 'easy', en: 'Airport', fi: 'Lentokenttä' },
  { id: 'hospital', category: 'places', difficulty: 'easy', en: 'Hospital', fi: 'Sairaala' },
  { id: 'castle', category: 'places', difficulty: 'easy', en: 'Castle', fi: 'Linna' },
  { id: 'library', category: 'places', difficulty: 'easy', en: 'Library', fi: 'Kirjasto' },
  { id: 'museum', category: 'places', difficulty: 'medium', en: 'Museum', fi: 'Museo' },
  { id: 'lighthouse', category: 'places', difficulty: 'medium', en: 'Lighthouse', fi: 'Majakka' },
  { id: 'amusement-park', category: 'places', difficulty: 'medium', en: 'Amusement park', fi: 'Huvipuisto' },
  { id: 'aquarium', category: 'places', difficulty: 'medium', en: 'Aquarium', fi: 'Akvaario' },
  { id: 'observatory', category: 'places', difficulty: 'hard', en: 'Observatory', fi: 'Tähtitorni' },
  { id: 'monastery', category: 'places', difficulty: 'hard', en: 'Monastery', fi: 'Luostari' },
  { id: 'labyrinth', category: 'places', difficulty: 'hard', en: 'Labyrinth', fi: 'Labyrintti' },

  { id: 'umbrella', category: 'objects', difficulty: 'easy', en: 'Umbrella', fi: 'Sateenvarjo' },
  { id: 'guitar', category: 'objects', difficulty: 'easy', en: 'Guitar', fi: 'Kitara' },
  { id: 'bicycle', category: 'objects', difficulty: 'easy', en: 'Bicycle', fi: 'Polkupyörä' },
  { id: 'camera', category: 'objects', difficulty: 'easy', en: 'Camera', fi: 'Kamera' },
  { id: 'toothbrush', category: 'objects', difficulty: 'easy', en: 'Toothbrush', fi: 'Hammasharja' },
  { id: 'backpack', category: 'objects', difficulty: 'easy', en: 'Backpack', fi: 'Reppu' },
  { id: 'submarine', category: 'objects', difficulty: 'medium', en: 'Submarine', fi: 'Sukellusvene' },
  { id: 'telescope', category: 'objects', difficulty: 'medium', en: 'Telescope', fi: 'Kaukoputki' },
  { id: 'roller-skates', category: 'objects', difficulty: 'medium', en: 'Roller skates', fi: 'Rullaluistimet' },
  { id: 'microwave', category: 'objects', difficulty: 'medium', en: 'Microwave', fi: 'Mikroaaltouuni' },
  { id: 'hourglass', category: 'objects', difficulty: 'hard', en: 'Hourglass', fi: 'Tiimalasi' },
  { id: 'compass', category: 'objects', difficulty: 'hard', en: 'Compass', fi: 'Kompassi' },
  { id: 'typewriter', category: 'objects', difficulty: 'hard', en: 'Typewriter', fi: 'Kirjoituskone' },

  { id: 'toy-story', category: 'movies', difficulty: 'easy', en: 'Toy Story', fi: 'Toy Story' },
  { id: 'batman', category: 'movies', difficulty: 'easy', en: 'Batman', fi: 'Batman' },
  { id: 'shrek', category: 'movies', difficulty: 'easy', en: 'Shrek', fi: 'Shrek' },
  { id: 'frozen', category: 'movies', difficulty: 'easy', en: 'Frozen', fi: 'Frozen' },
  { id: 'jaws', category: 'movies', difficulty: 'medium', en: 'Jaws', fi: 'Tappajahai' },
  { id: 'jurassic-park', category: 'movies', difficulty: 'medium', en: 'Jurassic Park', fi: 'Jurassic Park' },
  { id: 'star-wars', category: 'movies', difficulty: 'medium', en: 'Star Wars', fi: 'Star Wars' },
  { id: 'harry-potter', category: 'movies', difficulty: 'medium', en: 'Harry Potter', fi: 'Harry Potter' },
  { id: 'inception', category: 'movies', difficulty: 'hard', en: 'Inception', fi: 'Inception' },
  { id: 'metropolis', category: 'movies', difficulty: 'hard', en: 'Metropolis', fi: 'Metropolis' },

  { id: 'football', category: 'sports', difficulty: 'easy', en: 'Football', fi: 'Jalkapallo' },
  { id: 'basketball', category: 'sports', difficulty: 'easy', en: 'Basketball', fi: 'Koripallo' },
  { id: 'tennis', category: 'sports', difficulty: 'easy', en: 'Tennis', fi: 'Tennis' },
  { id: 'swimming', category: 'sports', difficulty: 'easy', en: 'Swimming', fi: 'Uinti' },
  { id: 'volleyball', category: 'sports', difficulty: 'medium', en: 'Volleyball', fi: 'Lentopallo' },
  { id: 'ice-hockey', category: 'sports', difficulty: 'medium', en: 'Ice hockey', fi: 'Jääkiekko' },
  { id: 'surfing', category: 'sports', difficulty: 'medium', en: 'Surfing', fi: 'Surffaus' },
  { id: 'badminton', category: 'sports', difficulty: 'medium', en: 'Badminton', fi: 'Sulkapallo' },
  { id: 'fencing', category: 'sports', difficulty: 'hard', en: 'Fencing', fi: 'Miekkailu' },
  { id: 'curling', category: 'sports', difficulty: 'hard', en: 'Curling', fi: 'Curling' },
  { id: 'biathlon', category: 'sports', difficulty: 'hard', en: 'Biathlon', fi: 'Ampumahiihto' },

  { id: 'rainbow', category: 'nature', difficulty: 'easy', en: 'Rainbow', fi: 'Sateenkaari' },
  { id: 'waterfall', category: 'nature', difficulty: 'easy', en: 'Waterfall', fi: 'Vesiputous' },
  { id: 'forest', category: 'nature', difficulty: 'easy', en: 'Forest', fi: 'Metsä' },
  { id: 'volcano', category: 'nature', difficulty: 'medium', en: 'Volcano', fi: 'Tulivuori' },
  { id: 'northern-lights', category: 'nature', difficulty: 'medium', en: 'Northern lights', fi: 'Revontulet' },
  { id: 'coral-reef', category: 'nature', difficulty: 'medium', en: 'Coral reef', fi: 'Koralliriutta' },
  { id: 'glacier', category: 'nature', difficulty: 'hard', en: 'Glacier', fi: 'Jäätikkö' },
  { id: 'geyser', category: 'nature', difficulty: 'hard', en: 'Geyser', fi: 'Geysir' },
  { id: 'mangrove', category: 'nature', difficulty: 'hard', en: 'Mangrove', fi: 'Mangrovemetsä' },

  { id: 'phone', category: 'technology', difficulty: 'easy', en: 'Phone', fi: 'Puhelin' },
  { id: 'computer', category: 'technology', difficulty: 'easy', en: 'Computer', fi: 'Tietokone' },
  { id: 'robot', category: 'technology', difficulty: 'medium', en: 'Robot', fi: 'Robotti' },
  { id: 'drone', category: 'technology', difficulty: 'medium', en: 'Drone', fi: 'Lennokki' },
  { id: 'satellite', category: 'technology', difficulty: 'hard', en: 'Satellite', fi: 'Satelliitti' },
  { id: 'hologram', category: 'technology', difficulty: 'hard', en: 'Hologram', fi: 'Hologrammi' },

  { id: 'doctor', category: 'professions', difficulty: 'easy', en: 'Doctor', fi: 'Lääkäri' },
  { id: 'teacher', category: 'professions', difficulty: 'easy', en: 'Teacher', fi: 'Opettaja' },
  { id: 'pilot', category: 'professions', difficulty: 'easy', en: 'Pilot', fi: 'Lentäjä' },
  { id: 'astronaut', category: 'professions', difficulty: 'medium', en: 'Astronaut', fi: 'Astronautti' },
  { id: 'detective', category: 'professions', difficulty: 'medium', en: 'Detective', fi: 'Etsivä' },
  { id: 'cartographer', category: 'professions', difficulty: 'hard', en: 'Cartographer', fi: 'Kartografi' },

  { id: 'breakfast', category: 'everyday', difficulty: 'easy', en: 'Breakfast', fi: 'Aamiainen' },
  { id: 'birthday', category: 'everyday', difficulty: 'easy', en: 'Birthday', fi: 'Syntymäpäivä' },
  { id: 'barbecue', category: 'everyday', difficulty: 'medium', en: 'Barbecue', fi: 'Grillaus' },
  { id: 'sleepover', category: 'everyday', difficulty: 'medium', en: 'Sleepover', fi: 'Yökyläily' },
  { id: 'time-capsule', category: 'everyday', difficulty: 'hard', en: 'Time capsule', fi: 'Aikakapseli' },

  { id: 'einstein', category: 'famous', difficulty: 'easy', en: 'Albert Einstein', fi: 'Albert Einstein' },
  { id: 'cleopatra', category: 'famous', difficulty: 'medium', en: 'Cleopatra', fi: 'Kleopatra' },
  { id: 'shakespeare', category: 'famous', difficulty: 'medium', en: 'William Shakespeare', fi: 'William Shakespeare' },
  { id: 'davinci', category: 'famous', difficulty: 'hard', en: 'Leonardo da Vinci', fi: 'Leonardo da Vinci' },

  { id: 'chess', category: 'games', difficulty: 'easy', en: 'Chess', fi: 'Shakki' },
  { id: 'hide-and-seek', category: 'games', difficulty: 'easy', en: 'Hide-and-seek', fi: 'Piilonen' },
  { id: 'monopoly', category: 'games', difficulty: 'medium', en: 'Monopoly', fi: 'Monopoly' },
  { id: 'poker', category: 'games', difficulty: 'medium', en: 'Poker', fi: 'Pokeri' },
  { id: 'mahjong', category: 'games', difficulty: 'hard', en: 'Mahjong', fi: 'Mahjong' },

  { id: 'train', category: 'travel', difficulty: 'easy', en: 'Train', fi: 'Juna' },
  { id: 'hotel', category: 'travel', difficulty: 'easy', en: 'Hotel', fi: 'Hotelli' },
  { id: 'suitcase', category: 'travel', difficulty: 'medium', en: 'Suitcase', fi: 'Matkalaukku' },
  { id: 'cruise-ship', category: 'travel', difficulty: 'medium', en: 'Cruise ship', fi: 'Risteilyalus' },
  { id: 'layover', category: 'travel', difficulty: 'hard', en: 'Layover', fi: 'Välilasku' },

  { id: 'piano', category: 'music', difficulty: 'easy', en: 'Piano', fi: 'Piano' },
  { id: 'drum', category: 'music', difficulty: 'easy', en: 'Drum', fi: 'Rumpu' },
  { id: 'saxophone', category: 'music', difficulty: 'medium', en: 'Saxophone', fi: 'Saksofoni' },
  { id: 'karaoke', category: 'music', difficulty: 'medium', en: 'Karaoke', fi: 'Karaoke' },
  { id: 'theremin', category: 'music', difficulty: 'hard', en: 'Theremin', fi: 'Theremin' },
  { id: 'symphony', category: 'music', difficulty: 'hard', en: 'Symphony', fi: 'Sinfonia' },

  { id: 'moon', category: 'science', difficulty: 'easy', en: 'Moon', fi: 'Kuu' },
  { id: 'dinosaur', category: 'science', difficulty: 'easy', en: 'Dinosaur', fi: 'Dinosaurus' },
  { id: 'black-hole', category: 'science', difficulty: 'medium', en: 'Black hole', fi: 'Musta aukko' },
  { id: 'fossil', category: 'science', difficulty: 'medium', en: 'Fossil', fi: 'Fossiili' },
  { id: 'photosynthesis', category: 'science', difficulty: 'hard', en: 'Photosynthesis', fi: 'Yhteyttäminen' },
  { id: 'eclipse', category: 'science', difficulty: 'hard', en: 'Eclipse', fi: 'Pimennys' },

  { id: 'pyramids', category: 'history', difficulty: 'easy', en: 'Pyramids', fi: 'Pyramidit' },
  { id: 'viking', category: 'history', difficulty: 'medium', en: 'Viking', fi: 'Viikinki' },
  { id: 'renaissance', category: 'history', difficulty: 'hard', en: 'Renaissance', fi: 'Renessanssi' },

  { id: 'dragon', category: 'fantasy', difficulty: 'easy', en: 'Dragon', fi: 'Lohikäärme' },
  { id: 'unicorn', category: 'fantasy', difficulty: 'easy', en: 'Unicorn', fi: 'Yksisarvinen' },
  { id: 'wizard', category: 'fantasy', difficulty: 'medium', en: 'Wizard', fi: 'Velho' },
  { id: 'phoenix', category: 'fantasy', difficulty: 'medium', en: 'Phoenix', fi: 'Feeniks' },
  { id: 'griffin', category: 'fantasy', difficulty: 'hard', en: 'Griffin', fi: 'Aarnikotka' }
]

export function getRandomInt(max: number): number {
  if (max <= 1) return 0

  try {
    if (globalThis.crypto?.getRandomValues) {
      const values = new Uint32Array(1)
      globalThis.crypto.getRandomValues(values)
      return Math.floor((values[0] / 0x1_0000_0000) * max)
    }
  } catch {
    // Fall back to Math.random when Web Crypto is unavailable.
  }

  return Math.floor(Math.random() * max)
}

export function shuffle<T>(items: readonly T[]): T[] {
  const result = [...items]
  for (let index = result.length - 1; index > 0; index -= 1) {
    const other = getRandomInt(index + 1)
    ;[result[index], result[other]] = [result[other], result[index]]
  }
  return result
}

export function pickWord(
  language: Language,
  category: Category,
  difficulty: Difficulty,
  history: string[]
): { word: Word; history: string[] } | null {
  const categoryPool = WORDS.filter(
    item => category === 'everything' || item.category === category
  )
  if (!categoryPool.length) return null

  const exactPool = categoryPool.filter(item => item.difficulty === difficulty)
  const pool = exactPool.length ? exactPool : categoryPool
  const used = new Set(history)
  const fresh = pool.filter(item => !used.has(item.id))
  const candidates = fresh.length ? fresh : pool
  const word = candidates[getRandomInt(candidates.length)]

  if (!word) return null

  return {
    word,
    history: [...history.filter(id => id !== word.id), word.id].slice(-300)
  }
}

export function normalizeName(value: string): string {
  return value.trim().replace(/\s+/g, ' ')
}

export function validateNames(names: string[]): { ok: true; names: string[] } | { ok: false; reason: 'empty' | 'duplicate' } {
  const normalized = names.map(normalizeName)
  if (normalized.some(name => !name)) return { ok: false, reason: 'empty' }

  const folded = normalized.map(name => name.toLocaleLowerCase())
  if (new Set(folded).size !== folded.length) return { ok: false, reason: 'duplicate' }

  return { ok: true, names: normalized }
}

export function assignRoles(names: string[], impostorCount: number): Player[] {
  const selected = new Set<number>()
  const safeCount = Math.max(1, Math.min(impostorCount, names.length - 1))

  while (selected.size < safeCount) {
    selected.add(getRandomInt(names.length))
  }

  return names.map((name, index) => ({
    id: `player-${index + 1}`,
    name,
    impostor: selected.has(index)
  }))
}

export function countVotes(votes: Vote[]): Map<string, number> {
  const counts = new Map<string, number>()
  for (const vote of votes) {
    counts.set(vote.targetId, (counts.get(vote.targetId) ?? 0) + 1)
  }
  return counts
}

export function getVoteLeaders(votes: Vote[]): string[] {
  const counts = countVotes(votes)
  if (!counts.size) return []

  const highest = Math.max(...counts.values())
  return [...counts.entries()]
    .filter(([, count]) => count === highest)
    .map(([playerId]) => playerId)
}

export function getCaughtImpostors(
  votes: Vote[],
  players: Player[]
): string[] {
  const impostorIds = new Set(
    players.filter(player => player.impostor).map(player => player.id)
  )
  return getVoteLeaders(votes).filter(id => impostorIds.has(id))
}

export function groupCaughtImpostors(
  votes: Vote[],
  players: Player[],
  mustCatchAll: boolean
): boolean {
  const leaders = getVoteLeaders(votes)
  if (!leaders.length) return false

  const impostorIds = players
    .filter(player => player.impostor)
    .map(player => player.id)
  const caught = leaders.filter(id => impostorIds.includes(id))

  return mustCatchAll
    ? impostorIds.every(id => caught.includes(id))
    : caught.length > 0
}

export function categoryLabels(language: Language): Record<Category, string> {
  return language === 'fi'
    ? {
        everything: 'Kaikki',
        animals: 'Eläimet',
        food: 'Ruoka ja juoma',
        places: 'Paikat',
        objects: 'Esineet',
        movies: 'Elokuvat ja TV',
        sports: 'Urheilu',
        nature: 'Luonto',
        technology: 'Teknologia',
        professions: 'Ammatit',
        everyday: 'Arkielämä',
        famous: 'Kuuluisat henkilöt',
        games: 'Pelit',
        travel: 'Matkailu',
        music: 'Musiikki',
        science: 'Tiede',
        history: 'Historia',
        fantasy: 'Fantasia'
      }
    : {
        everything: 'Everything',
        animals: 'Animals',
        food: 'Food & Drinks',
        places: 'Places',
        objects: 'Objects',
        movies: 'Movies & TV',
        sports: 'Sports',
        nature: 'Nature',
        technology: 'Technology',
        professions: 'Professions',
        everyday: 'Everyday Life',
        famous: 'Famous People',
        games: 'Games',
        travel: 'Travel',
        music: 'Music',
        science: 'Science',
        history: 'History',
        fantasy: 'Fantasy'
      }
}
