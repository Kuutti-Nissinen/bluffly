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
  id: string
  category: Exclude<Category, 'all'>
  difficulty: Difficulty
  fi: string
  en: string
}

export interface Player {
  id: string
  name: string
  impostor: boolean
}

export interface Vote {
  voterId: string
  targetId: string
}

export const WORDS: Word[] = [
  { id: 'cat', category: 'animals', difficulty: 'easy', fi: 'Kissa', en: 'Cat' },
  { id: 'dog', category: 'animals', difficulty: 'easy', fi: 'Koira', en: 'Dog' },
  { id: 'horse', category: 'animals', difficulty: 'easy', fi: 'Hevonen', en: 'Horse' },
  { id: 'rabbit', category: 'animals', difficulty: 'easy', fi: 'Kani', en: 'Rabbit' },
  { id: 'lion', category: 'animals', difficulty: 'easy', fi: 'Leijona', en: 'Lion' },
  { id: 'elephant', category: 'animals', difficulty: 'easy', fi: 'Norsu', en: 'Elephant' },
  { id: 'penguin', category: 'animals', difficulty: 'easy', fi: 'Pingviini', en: 'Penguin' },
  { id: 'butterfly', category: 'animals', difficulty: 'easy', fi: 'Perhonen', en: 'Butterfly' },
  { id: 'dolphin', category: 'animals', difficulty: 'easy', fi: 'Delfiini', en: 'Dolphin' },
  { id: 'turtle', category: 'animals', difficulty: 'easy', fi: 'Kilpikonna', en: 'Turtle' },
  { id: 'octopus', category: 'animals', difficulty: 'medium', fi: 'Mustekala', en: 'Octopus' },
  { id: 'chameleon', category: 'animals', difficulty: 'medium', fi: 'Kameleontti', en: 'Chameleon' },
  { id: 'flamingo', category: 'animals', difficulty: 'medium', fi: 'Flamingo', en: 'Flamingo' },
  { id: 'hedgehog', category: 'animals', difficulty: 'medium', fi: 'Siili', en: 'Hedgehog' },
  { id: 'crocodile', category: 'animals', difficulty: 'medium', fi: 'Krokotiili', en: 'Crocodile' },
  { id: 'axolotl', category: 'animals', difficulty: 'hard', fi: 'Aksolotli', en: 'Axolotl' },
  { id: 'narwhal', category: 'animals', difficulty: 'hard', fi: 'Narvali', en: 'Narwhal' },
  { id: 'platypus', category: 'animals', difficulty: 'hard', fi: 'Vesinokkaeläin', en: 'Platypus' },

  { id: 'pizza', category: 'food', difficulty: 'easy', fi: 'Pizza', en: 'Pizza' },
  { id: 'chocolate', category: 'food', difficulty: 'easy', fi: 'Suklaa', en: 'Chocolate' },
  { id: 'ice-cream', category: 'food', difficulty: 'easy', fi: 'Jäätelö', en: 'Ice cream' },
  { id: 'apple', category: 'food', difficulty: 'easy', fi: 'Omena', en: 'Apple' },
  { id: 'burger', category: 'food', difficulty: 'easy', fi: 'Hampurilainen', en: 'Hamburger' },
  { id: 'pancake', category: 'food', difficulty: 'easy', fi: 'Pannukakku', en: 'Pancake' },
  { id: 'popcorn', category: 'food', difficulty: 'easy', fi: 'Popcorn', en: 'Popcorn' },
  { id: 'sushi', category: 'food', difficulty: 'medium', fi: 'Sushi', en: 'Sushi' },
  { id: 'lasagna', category: 'food', difficulty: 'medium', fi: 'Lasagne', en: 'Lasagna' },
  { id: 'croissant', category: 'food', difficulty: 'medium', fi: 'Croissant', en: 'Croissant' },
  { id: 'smoothie', category: 'food', difficulty: 'medium', fi: 'Smoothie', en: 'Smoothie' },
  { id: 'guacamole', category: 'food', difficulty: 'medium', fi: 'Guacamole', en: 'Guacamole' },
  { id: 'saffron', category: 'food', difficulty: 'hard', fi: 'Sahrami', en: 'Saffron' },
  { id: 'fondue', category: 'food', difficulty: 'hard', fi: 'Fondue', en: 'Fondue' },
  { id: 'kimchi', category: 'food', difficulty: 'hard', fi: 'Kimchi', en: 'Kimchi' },
  { id: 'sourdough', category: 'food', difficulty: 'hard', fi: 'Hapanjuurileipä', en: 'Sourdough bread' },

  { id: 'beach', category: 'places', difficulty: 'easy', fi: 'Ranta', en: 'Beach' },
  { id: 'school', category: 'places', difficulty: 'easy', fi: 'Koulu', en: 'School' },
  { id: 'airport', category: 'places', difficulty: 'easy', fi: 'Lentokenttä', en: 'Airport' },
  { id: 'hospital', category: 'places', difficulty: 'easy', fi: 'Sairaala', en: 'Hospital' },
  { id: 'castle', category: 'places', difficulty: 'easy', fi: 'Linna', en: 'Castle' },
  { id: 'library', category: 'places', difficulty: 'easy', fi: 'Kirjasto', en: 'Library' },
  { id: 'museum', category: 'places', difficulty: 'medium', fi: 'Museo', en: 'Museum' },
  { id: 'lighthouse', category: 'places', difficulty: 'medium', fi: 'Majakka', en: 'Lighthouse' },
  { id: 'amusement-park', category: 'places', difficulty: 'medium', fi: 'Huvipuisto', en: 'Amusement park' },
  { id: 'aquarium', category: 'places', difficulty: 'medium', fi: 'Akvaario', en: 'Aquarium' },
  { id: 'observatory', category: 'places', difficulty: 'hard', fi: 'Tähtitorni', en: 'Observatory' },
  { id: 'monastery', category: 'places', difficulty: 'hard', fi: 'Luostari', en: 'Monastery' },
  { id: 'labyrinth', category: 'places', difficulty: 'hard', fi: 'Labyrintti', en: 'Labyrinth' },

  { id: 'umbrella', category: 'objects', difficulty: 'easy', fi: 'Sateenvarjo', en: 'Umbrella' },
  { id: 'guitar', category: 'objects', difficulty: 'easy', fi: 'Kitara', en: 'Guitar' },
  { id: 'bicycle', category: 'objects', difficulty: 'easy', fi: 'Polkupyörä', en: 'Bicycle' },
  { id: 'camera', category: 'objects', difficulty: 'easy', fi: 'Kamera', en: 'Camera' },
  { id: 'toothbrush', category: 'objects', difficulty: 'easy', fi: 'Hammasharja', en: 'Toothbrush' },
  { id: 'backpack', category: 'objects', difficulty: 'easy', fi: 'Reppu', en: 'Backpack' },
  { id: 'submarine', category: 'objects', difficulty: 'medium', fi: 'Sukellusvene', en: 'Submarine' },
  { id: 'telescope', category: 'objects', difficulty: 'medium', fi: 'Kaukoputki', en: 'Telescope' },
  { id: 'roller-skates', category: 'objects', difficulty: 'medium', fi: 'Rullaluistimet', en: 'Roller skates' },
  { id: 'microwave', category: 'objects', difficulty: 'medium', fi: 'Mikroaaltouuni', en: 'Microwave' },
  { id: 'hourglass', category: 'objects', difficulty: 'hard', fi: 'Tiimalasi', en: 'Hourglass' },
  { id: 'compass', category: 'objects', difficulty: 'hard', fi: 'Kompassi', en: 'Compass' },
  { id: 'typewriter', category: 'objects', difficulty: 'hard', fi: 'Kirjoituskone', en: 'Typewriter' },

  { id: 'rainbow', category: 'nature', difficulty: 'easy', fi: 'Sateenkaari', en: 'Rainbow' },
  { id: 'waterfall', category: 'nature', difficulty: 'easy', fi: 'Vesiputous', en: 'Waterfall' },
  { id: 'forest', category: 'nature', difficulty: 'easy', fi: 'Metsä', en: 'Forest' },
  { id: 'volcano', category: 'nature', difficulty: 'medium', fi: 'Tulivuori', en: 'Volcano' },
  { id: 'aurora', category: 'nature', difficulty: 'medium', fi: 'Revontulet', en: 'Northern lights' },
  { id: 'reef', category: 'nature', difficulty: 'medium', fi: 'Koralliriutta', en: 'Coral reef' },
  { id: 'glacier', category: 'nature', difficulty: 'hard', fi: 'Jäätikkö', en: 'Glacier' },
  { id: 'geyser', category: 'nature', difficulty: 'hard', fi: 'Geysir', en: 'Geyser' },
  { id: 'mangrove', category: 'nature', difficulty: 'hard', fi: 'Mangrovemetsä', en: 'Mangrove forest' },

  { id: 'phone', category: 'technology', difficulty: 'easy', fi: 'Puhelin', en: 'Phone' },
  { id: 'computer', category: 'technology', difficulty: 'easy', fi: 'Tietokone', en: 'Computer' },
  { id: 'robot', category: 'technology', difficulty: 'medium', fi: 'Robotti', en: 'Robot' },
  { id: 'drone', category: 'technology', difficulty: 'medium', fi: 'Lennokki', en: 'Drone' },
  { id: 'satellite', category: 'technology', difficulty: 'hard', fi: 'Satelliitti', en: 'Satellite' },
  { id: 'hologram', category: 'technology', difficulty: 'hard', fi: 'Hologrammi', en: 'Hologram' },

  { id: 'football', category: 'sports', difficulty: 'easy', fi: 'Jalkapallo', en: 'Football' },
  { id: 'basketball', category: 'sports', difficulty: 'easy', fi: 'Koripallo', en: 'Basketball' },
  { id: 'tennis', category: 'sports', difficulty: 'easy', fi: 'Tennis', en: 'Tennis' },
  { id: 'swimming', category: 'sports', difficulty: 'easy', fi: 'Uinti', en: 'Swimming' },
  { id: 'volleyball', category: 'sports', difficulty: 'medium', fi: 'Lentopallo', en: 'Volleyball' },
  { id: 'ice-hockey', category: 'sports', difficulty: 'medium', fi: 'Jääkiekko', en: 'Ice hockey' },
  { id: 'surfing', category: 'sports', difficulty: 'medium', fi: 'Surffaus', en: 'Surfing' },
  { id: 'badminton', category: 'sports', difficulty: 'medium', fi: 'Sulkapallo', en: 'Badminton' },
  { id: 'fencing', category: 'sports', difficulty: 'hard', fi: 'Miekkailu', en: 'Fencing' },
  { id: 'curling', category: 'sports', difficulty: 'hard', fi: 'Curling', en: 'Curling' },
  { id: 'biathlon', category: 'sports', difficulty: 'hard', fi: 'Ampumahiihto', en: 'Biathlon' },

  { id: 'toy-story', category: 'entertainment', difficulty: 'easy', fi: 'Toy Story', en: 'Toy Story' },
  { id: 'batman', category: 'entertainment', difficulty: 'easy', fi: 'Batman', en: 'Batman' },
  { id: 'shrek', category: 'entertainment', difficulty: 'easy', fi: 'Shrek', en: 'Shrek' },
  { id: 'frozen', category: 'entertainment', difficulty: 'easy', fi: 'Frozen', en: 'Frozen' },
  { id: 'jaws', category: 'entertainment', difficulty: 'medium', fi: 'Tappajahai', en: 'Jaws' },
  { id: 'jurassic-park', category: 'entertainment', difficulty: 'medium', fi: 'Jurassic Park', en: 'Jurassic Park' },
  { id: 'star-wars', category: 'entertainment', difficulty: 'medium', fi: 'Star Wars', en: 'Star Wars' },
  { id: 'harry-potter', category: 'entertainment', difficulty: 'medium', fi: 'Harry Potter', en: 'Harry Potter' },
  { id: 'inception', category: 'entertainment', difficulty: 'hard', fi: 'Inception', en: 'Inception' },
  { id: 'metropolis', category: 'entertainment', difficulty: 'hard', fi: 'Metropolis', en: 'Metropolis' },
  { id: 'piano', category: 'entertainment', difficulty: 'easy', fi: 'Piano', en: 'Piano' },
  { id: 'drum', category: 'entertainment', difficulty: 'easy', fi: 'Rumpu', en: 'Drum' },
  { id: 'saxophone', category: 'entertainment', difficulty: 'medium', fi: 'Saksofoni', en: 'Saxophone' },
  { id: 'karaoke', category: 'entertainment', difficulty: 'medium', fi: 'Karaoke', en: 'Karaoke' },
  { id: 'theremin', category: 'entertainment', difficulty: 'hard', fi: 'Theremin', en: 'Theremin' },
  { id: 'symphony', category: 'entertainment', difficulty: 'hard', fi: 'Sinfonia', en: 'Symphony' },

  { id: 'train', category: 'travel', difficulty: 'easy', fi: 'Juna', en: 'Train' },
  { id: 'hotel', category: 'travel', difficulty: 'easy', fi: 'Hotelli', en: 'Hotel' },
  { id: 'suitcase', category: 'travel', difficulty: 'medium', fi: 'Matkalaukku', en: 'Suitcase' },
  { id: 'cruise', category: 'travel', difficulty: 'medium', fi: 'Risteilyalus', en: 'Cruise ship' },
  { id: 'layover', category: 'travel', difficulty: 'hard', fi: 'Välilasku', en: 'Layover' },

  { id: 'moon', category: 'science', difficulty: 'easy', fi: 'Kuu', en: 'Moon' },
  { id: 'dinosaur', category: 'science', difficulty: 'easy', fi: 'Dinosaurus', en: 'Dinosaur' },
  { id: 'black-hole', category: 'science', difficulty: 'medium', fi: 'Musta aukko', en: 'Black hole' },
  { id: 'fossil', category: 'science', difficulty: 'medium', fi: 'Fossiili', en: 'Fossil' },
  { id: 'photosynthesis', category: 'science', difficulty: 'hard', fi: 'Yhteyttäminen', en: 'Photosynthesis' },
  { id: 'eclipse', category: 'science', difficulty: 'hard', fi: 'Pimennys', en: 'Eclipse' }
]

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

export function randomInt(max: number): number {
  if (max <= 1) return 0
  try {
    if (globalThis.crypto?.getRandomValues) {
      const value = new Uint32Array(1)
      globalThis.crypto.getRandomValues(value)
      return Math.floor((value[0] / 0x1_0000_0000) * max)
    }
  } catch {
    // Fall back to Math.random in restricted browsers.
  }
  return Math.floor(Math.random() * max)
}

export function shuffle<T>(input: readonly T[]): T[] {
  const values = [...input]
  for (let index = values.length - 1; index > 0; index -= 1) {
    const other = randomInt(index + 1)
    ;[values[index], values[other]] = [values[other], values[index]]
  }
  return values
}

export function chooseWord(
  category: Category,
  difficulty: Difficulty,
  history: string[]
): { word: Word; history: string[] } | null {
  const categoryPool = WORDS.filter(
    word => category === 'all' || word.category === category
  )
  if (!categoryPool.length) return null

  const exactPool = categoryPool.filter(word => word.difficulty === difficulty)
  const pool = exactPool.length ? exactPool : categoryPool
  const unused = pool.filter(word => !history.includes(word.id))
  const candidates = unused.length ? unused : pool
  const word = candidates[randomInt(candidates.length)]

  if (!word) return null
  return {
    word,
    history: [...history.filter(id => id !== word.id), word.id].slice(-300)
  }
}

export function cleanNames(names: string[]): string[] {
  return names.map(name => name.trim().replace(/\s+/g, ' '))
}

export function validateNames(
  names: string[]
): { ok: true; names: string[] } | { ok: false; reason: 'empty' | 'duplicate' } {
  const cleaned = cleanNames(names)
  if (cleaned.some(name => name.length === 0)) {
    return { ok: false, reason: 'empty' }
  }
  const normalized = cleaned.map(name => name.toLocaleLowerCase())
  if (new Set(normalized).size !== normalized.length) {
    return { ok: false, reason: 'duplicate' }
  }
  return { ok: true, names: cleaned }
}

export function assignRoles(names: string[], impostorCount: number): Player[] {
  if (names.length < 3) throw new Error('At least three players are required.')
  const count = Math.max(1, Math.min(impostorCount, names.length - 1))
  const impostorIndexes = new Set(shuffle(names.map((_, index) => index)).slice(0, count))
  return names.map((name, index) => ({
    id: `player-${index + 1}`,
    name,
    impostor: impostorIndexes.has(index)
  }))
}

export function voteCounts(votes: Vote[]): Map<string, number> {
  const counts = new Map<string, number>()
  for (const vote of votes) {
    counts.set(vote.targetId, (counts.get(vote.targetId) ?? 0) + 1)
  }
  return counts
}

export function voteLeaders(votes: Vote[]): string[] {
  const counts = voteCounts(votes)
  if (!counts.size) return []
  const maximum = Math.max(...counts.values())
  return [...counts.entries()]
    .filter(([, count]) => count === maximum)
    .map(([id]) => id)
}

export function caughtImpostors(votes: Vote[], players: Player[]): string[] {
  const impostors = new Set(players.filter(player => player.impostor).map(player => player.id))
  return voteLeaders(votes).filter(id => impostors.has(id))
}

export function groupWins(
  votes: Vote[],
  players: Player[],
  catchAll: boolean
): boolean {
  const leaders = voteLeaders(votes)
  if (!leaders.length) return false
  const impostors = players.filter(player => player.impostor).map(player => player.id)
  const caught = leaders.filter(id => impostors.includes(id))
  return catchAll
    ? impostors.every(id => caught.includes(id))
    : caught.length > 0
}

export function guessMatches(guess: string, word: string): boolean {
  return guess.trim().localeCompare(word.trim(), undefined, {
    sensitivity: 'base'
  }) === 0
}
