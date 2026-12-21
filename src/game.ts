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

type WordSeed = [
  Category,
  Difficulty,
  string,
  string
]


export const WORDS: Word[] = WORD_SEEDS.map(
  ([category, difficulty, fi, en], index) => ({
    id: `${category}-${index + 1}`,
    category: category as Exclude<Category, 'all'>,
    difficulty,
    fi: fi.trim(),
    en: en.trim()
  })
)

// --------------------------------------------------
// CATEGORY LABELS
// --------------------------------------------------

export const CATEGORY_LABELS: Record<
  Language,
  Record<Category, string>
> = {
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
    food: 'Food & Drinks',
    places: 'Places',
    objects: 'Objects',
    nature: 'Nature',
    technology: 'Technology',
    sports: 'Sports',
    entertainment: 'Entertainment & Music',
    travel: 'Travel',
    science: 'Science'
  }
}

// --------------------------------------------------
// RANDOM NUMBER GENERATION
// --------------------------------------------------

const UINT32_RANGE = 0x1_0000_0000

/**
 * Generates an unbiased random integer in [0, max).
 * Uses Web Crypto when available.
 */
export function randomInt(max: number): number {
  if (
    !Number.isSafeInteger(max) ||
    max < 1 ||
    max > UINT32_RANGE
  ) {
    throw new RangeError(
      'max must be an integer between 1 and 2^32.'
    )
  }

  if (max === 1) return 0

  try {
    const cryptoApi = globalThis.crypto

    if (cryptoApi?.getRandomValues) {
      const limit = Math.floor(UINT32_RANGE / max) * max
      const value = new Uint32Array(1)

      do {
        cryptoApi.getRandomValues(value)
      } while (value[0] >= limit)

      return value[0] % max
    }
  } catch {
    // Fall back to Math.random if Web Crypto is unavailable.
  }

  return Math.floor(Math.random() * max)
}

// --------------------------------------------------
// ARRAY UTILITIES
// --------------------------------------------------

/**
 * Returns a shuffled copy without modifying the original array.
 * Uses the Fisher-Yates algorithm.
 */
export function shuffle<T>(input: readonly T[]): T[] {
  const values = [...input]

  for (let index = values.length - 1; index > 0; index--) {
    const other = randomInt(index + 1)

    ;[values[index], values[other]] = [
      values[other],
      values[index]
    ]
  }

  return values
}

// --------------------------------------------------
// WORD SELECTION
// --------------------------------------------------

/**
 * Selects a word based on category and difficulty.
 *
 * Previously used words are avoided whenever possible.
 * If all eligible words have been used, the history
 * automatically resets for the selected pool.
 */
export function chooseWord(
  category: Category,
  difficulty: Difficulty,
  history: string[]
): { word: Word; history: string[] } | null {
  const categoryPool = WORDS.filter(
    word => category === 'all' || word.category === category
  )

  if (categoryPool.length === 0) {
    return null
  }

  const exactPool = categoryPool.filter(
    word => word.difficulty === difficulty
  )

  const pool = exactPool.length > 0
    ? exactPool
    : categoryPool

  const usedIds = new Set(history)

  const unused = pool.filter(
    word => !usedIds.has(word.id)
  )

  const candidates = unused.length > 0
    ? unused
    : pool

  const word = candidates[randomInt(candidates.length)]

  if (!word) return null

  const nextHistory = [
    ...history.filter(id => id !== word.id),
    word.id
  ].slice(-500)

  return {
    word,
    history: nextHistory
  }
}

// --------------------------------------------------
// PLAYER NAME NORMALIZATION
// --------------------------------------------------

/**
 * Normalizes player names by removing unnecessary
 * whitespace and applying Unicode normalization.
 */
export function cleanNames(names: string[]): string[] {
  return names.map(name =>
    name
      .normalize('NFKC')
      .trim()
      .replace(/\s+/g, ' ')
  )
}

/**
 * Validates player names.
 *
 * Rejects empty names and duplicates, ignoring
 * capitalization and Unicode normalization differences.
 */
export function validateNames(
  names: string[]
):
  | { ok: true; names: string[] }
  | { ok: false; reason: 'empty' | 'duplicate' } {

  const cleaned = cleanNames(names)

  if (cleaned.some(name => name.length === 0)) {
    return {
      ok: false,
      reason: 'empty'
    }
  }

  const normalized = cleaned.map(name =>
    name.toLocaleLowerCase('fi-FI')
  )

  if (new Set(normalized).size !== normalized.length) {
    return {
      ok: false,
      reason: 'duplicate'
    }
  }

  return {
    ok: true,
    names: cleaned
  }
}

// --------------------------------------------------
// IMPOSTOR CONFIGURATION
// --------------------------------------------------

/**
 * Recommended impostor count.
 *
 * Minimum: 1
 * Maximum: approximately one third of players.
 * Default: approximately one impostor per six players.
 */
export function recommendedImpostors(
  playerCount: number
): number {
  if (!Number.isFinite(playerCount)) {
    return 1
  }

  const safeCount = Math.max(
    3,
    Math.min(20, Math.floor(playerCount))
  )

  return Math.max(
    1,
    Math.min(
      Math.ceil(safeCount / 6),
      Math.floor(safeCount / 3)
    )
  )
}

// --------------------------------------------------
// ROLE ASSIGNMENT
// --------------------------------------------------

/**
 * Assigns player roles randomly.
 *
 * Every player receives exactly one role.
 * At least one player must remain a non-impostor.
 */
export function assignRoles(
  names: string[],
  impostorCount: number
): Player[] {
  const validation = validateNames(names)

  if (!validation.ok) {
    throw new Error(
      validation.reason === 'empty'
        ? 'Player names cannot be empty.'
        : 'Player names must be unique.'
    )
  }

  const validNames = validation.names

  if (validNames.length < 3) {
    throw new Error(
      'At least three players are required.'
    )
  }

  if (validNames.length > 20) {
    throw new Error(
      'A maximum of 20 players is supported.'
    )
  }

  const requestedCount = Number.isFinite(impostorCount)
    ? Math.floor(impostorCount)
    : 1

  const count = Math.max(
    1,
    Math.min(requestedCount, validNames.length - 1)
  )

  const impostorIndexes = new Set(
    shuffle(
      validNames.map((_, index) => index)
    ).slice(0, count)
  )

  return validNames.map((name, index) => ({
    id: `player-${index + 1}`,
    name,
    impostor: impostorIndexes.has(index)
  }))
}

// --------------------------------------------------
// VOTING SYSTEM
// --------------------------------------------------

/**
 * Returns the latest vote from each voter.
 *
 * If a player changes their vote, their latest
 * vote replaces their previous vote.
 */
function getUniqueVotes(votes: Vote[]): Vote[] {
  const latestVotes = new Map<string, Vote>()

  for (const vote of votes) {
    if (!vote.voterId || !vote.targetId) continue

    latestVotes.set(vote.voterId, vote)
  }

  return [...latestVotes.values()]
}

/**
 * Counts votes for each target.
 */
export function voteCounts(
  votes: Vote[]
): Map<string, number> {
  const counts = new Map<string, number>()

  for (const vote of getUniqueVotes(votes)) {
    counts.set(
      vote.targetId,
      (counts.get(vote.targetId) ?? 0) + 1
    )
  }

  return counts
}

/**
 * Returns all players tied for the highest vote count.
 */
export function voteLeaders(
  votes: Vote[]
): string[] {
  const counts = voteCounts(votes)

  if (counts.size === 0) {
    return []
  }

  const maximum = Math.max(...counts.values())

  return [...counts.entries()]
    .filter(([, count]) => count === maximum)
    .map(([id]) => id)
}

// --------------------------------------------------
// IMPOSTOR DETECTION
// --------------------------------------------------

/**
 * Returns impostors who received the highest number
 * of votes.
 */
export function caughtImpostors(
  votes: Vote[],
  players: Player[]
): string[] {
  const impostors = new Set(
    players
      .filter(player => player.impostor)
      .map(player => player.id)
  )

  return voteLeaders(votes).filter(
    id => impostors.has(id)
  )
}

// --------------------------------------------------
// WIN CONDITION
// --------------------------------------------------

/**
 * Determines whether the group wins.
 *
 * catchAll = false:
 * At least one impostor must be among the vote leaders.
 *
 * catchAll = true:
 * Every impostor must be among the vote leaders.
 *
 * Tied vote leaders are all considered.
 */
export function groupWins(
  votes: Vote[],
  players: Player[],
  catchAll: boolean
): boolean {
  const leaders = voteLeaders(votes)

  if (leaders.length === 0) {
    return false
  }

  const impostors = players
    .filter(player => player.impostor)
    .map(player => player.id)

  if (impostors.length === 0) {
    return false
  }

  const caught = new Set(
    leaders.filter(id => impostors.includes(id))
  )

  return catchAll
    ? impostors.every(id => caught.has(id))
    : caught.size > 0
}

// --------------------------------------------------
// WORD GUESS VALIDATION
// --------------------------------------------------

/**
 * Compares a guess with the correct word.
 *
 * Ignores:
 * - Leading and trailing whitespace
 * - Repeated whitespace
 * - Capitalization
 * - Unicode normalization differences
 * - Accent differences
 */
export function guessMatches(
  guess: string,
  word: string
): boolean {
  const normalize = (value: string): string =>
    value
      .normalize('NFKC')
      .trim()
      .replace(/\s+/g, ' ')

  return normalize(guess).localeCompare(
    normalize(word),
    undefined,
    {
      sensitivity: 'base'
    }
  ) === 0
}

