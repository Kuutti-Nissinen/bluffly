import { useState } from 'react'

type Screen = 'home' | 'settings' | 'roles' | 'clues' | 'vote' | 'result'
type Language = 'en' | 'fi'
type Difficulty = 'easy' | 'medium' | 'hard'

type Player = {
  name: string
  impostor: boolean
}

type WordEntry = {
  word: string
  difficulty: Difficulty
}

const WORDS: Record<Language, Record<string, WordEntry[]>> = {
  en: {
    Everything: [
      { word: 'Cat', difficulty: 'easy' },
      { word: 'Dog', difficulty: 'easy' },
      { word: 'Pizza', difficulty: 'easy' },
      { word: 'Moon', difficulty: 'easy' },
      { word: 'Guitar', difficulty: 'easy' },
      { word: 'Castle', difficulty: 'easy' },
      { word: 'Penguin', difficulty: 'easy' },
      { word: 'Chocolate', difficulty: 'easy' },
      { word: 'Airplane', difficulty: 'easy' },
      { word: 'Rainbow', difficulty: 'easy' },
      { word: 'Elephant', difficulty: 'easy' },
      { word: 'Bicycle', difficulty: 'easy' },
      { word: 'Popcorn', difficulty: 'easy' },
      { word: 'Volcano', difficulty: 'easy' },
      { word: 'Umbrella', difficulty: 'easy' },
      { word: 'Waterfall', difficulty: 'easy' },
      { word: 'Robot', difficulty: 'easy' },
      { word: 'Lighthouse', difficulty: 'easy' },
      { word: 'Dinosaur', difficulty: 'easy' },
      { word: 'Campfire', difficulty: 'easy' },
      { word: 'Astronaut', difficulty: 'medium' },
      { word: 'Submarine', difficulty: 'medium' },
      { word: 'Rollercoaster', difficulty: 'medium' },
      { word: 'Telescope', difficulty: 'medium' },
      { word: 'Treasure', difficulty: 'medium' },
      { word: 'Jungle', difficulty: 'medium' },
      { word: 'Mirage', difficulty: 'medium' },
      { word: 'Kaleidoscope', difficulty: 'hard' },
      { word: 'Labyrinth', difficulty: 'hard' },
      { word: 'Eclipse', difficulty: 'hard' },
      { word: 'Paradox', difficulty: 'hard' },
      { word: 'Constellation', difficulty: 'hard' },
      { word: 'Metamorphosis', difficulty: 'hard' }
    ],
    Animals: [
      { word: 'Cat', difficulty: 'easy' },
      { word: 'Dog', difficulty: 'easy' },
      { word: 'Lion', difficulty: 'easy' },
      { word: 'Tiger', difficulty: 'easy' },
      { word: 'Elephant', difficulty: 'easy' },
      { word: 'Penguin', difficulty: 'easy' },
      { word: 'Dolphin', difficulty: 'easy' },
      { word: 'Giraffe', difficulty: 'easy' },
      { word: 'Kangaroo', difficulty: 'easy' },
      { word: 'Butterfly', difficulty: 'easy' },
      { word: 'Turtle', difficulty: 'easy' },
      { word: 'Crocodile', difficulty: 'medium' },
      { word: 'Flamingo', difficulty: 'medium' },
      { word: 'Hedgehog', difficulty: 'medium' },
      { word: 'Octopus', difficulty: 'medium' },
      { word: 'Chameleon', difficulty: 'medium' },
      { word: 'Platypus', difficulty: 'hard' },
      { word: 'Axolotl', difficulty: 'hard' },
      { word: 'Narwhal', difficulty: 'hard' },
      { word: 'Capybara', difficulty: 'hard' }
    ],
    'Food & Drinks': [
      { word: 'Pizza', difficulty: 'easy' },
      { word: 'Pasta', difficulty: 'easy' },
      { word: 'Taco', difficulty: 'easy' },
      { word: 'Coffee', difficulty: 'easy' },
      { word: 'Chocolate', difficulty: 'easy' },
      { word: 'Pancake', difficulty: 'easy' },
      { word: 'Popcorn', difficulty: 'easy' },
      { word: 'Sandwich', difficulty: 'easy' },
      { word: 'Hamburger', difficulty: 'easy' },
      { word: 'Watermelon', difficulty: 'medium' },
      { word: 'Lemonade', difficulty: 'medium' },
      { word: 'Croissant', difficulty: 'medium' },
      { word: 'Guacamole', difficulty: 'medium' },
      { word: 'Casserole', difficulty: 'medium' },
      { word: 'Soufflé', difficulty: 'hard' },
      { word: 'Ratatouille', difficulty: 'hard' },
      { word: 'Worcestershire sauce', difficulty: 'hard' }
    ],
    Places: [
      { word: 'Beach', difficulty: 'easy' },
      { word: 'School', difficulty: 'easy' },
      { word: 'Airport', difficulty: 'easy' },
      { word: 'Hospital', difficulty: 'easy' },
      { word: 'Restaurant', difficulty: 'easy' },
      { word: 'Museum', difficulty: 'easy' },
      { word: 'Castle', difficulty: 'easy' },
      { word: 'Library', difficulty: 'easy' },
      { word: 'Amusement park', difficulty: 'medium' },
      { word: 'Train station', difficulty: 'medium' },
      { word: 'Aquarium', difficulty: 'medium' },
      { word: 'Lighthouse', difficulty: 'medium' },
      { word: 'Observatory', difficulty: 'hard' },
      { word: 'Monastery', difficulty: 'hard' },
      { word: 'Archipelago', difficulty: 'hard' }
    ],
    Objects: [
      { word: 'Chair', difficulty: 'easy' },
      { word: 'Camera', difficulty: 'easy' },
      { word: 'Umbrella', difficulty: 'easy' },
      { word: 'Backpack', difficulty: 'easy' },
      { word: 'Guitar', difficulty: 'easy' },
      { word: 'Toothbrush', difficulty: 'easy' },
      { word: 'Flashlight', difficulty: 'medium' },
      { word: 'Telescope', difficulty: 'medium' },
      { word: 'Compass', difficulty: 'medium' },
      { word: 'Microwave', difficulty: 'medium' },
      { word: 'Kaleidoscope', difficulty: 'hard' },
      { word: 'Hourglass', difficulty: 'hard' },
      { word: 'Periscope', difficulty: 'hard' }
    ],
    'Movies & TV': [
      { word: 'Batman', difficulty: 'easy' },
      { word: 'Titanic', difficulty: 'easy' },
      { word: 'Shrek', difficulty: 'easy' },
      { word: 'Frozen', difficulty: 'easy' },
      { word: 'Toy Story', difficulty: 'easy' },
      { word: 'The Lion King', difficulty: 'easy' },
      { word: 'Jurassic Park', difficulty: 'medium' },
      { word: 'Star Wars', difficulty: 'medium' },
      { word: 'Harry Potter', difficulty: 'medium' },
      { word: 'The Simpsons', difficulty: 'medium' },
      { word: 'Stranger Things', difficulty: 'medium' },
      { word: 'Inception', difficulty: 'hard' },
      { word: 'Interstellar', difficulty: 'hard' }
    ],
    Sports: [
      { word: 'Football', difficulty: 'easy' },
      { word: 'Tennis', difficulty: 'easy' },
      { word: 'Swimming', difficulty: 'easy' },
      { word: 'Basketball', difficulty: 'easy' },
      { word: 'Golf', difficulty: 'easy' },
      { word: 'Ice hockey', difficulty: 'medium' },
      { word: 'Volleyball', difficulty: 'medium' },
      { word: 'Gymnastics', difficulty: 'medium' },
      { word: 'Badminton', difficulty: 'medium' },
      { word: 'Fencing', difficulty: 'hard' },
      { word: 'Curling', difficulty: 'hard' },
      { word: 'Biathlon', difficulty: 'hard' }
    ]
  },

  fi: {
    Kaikki: [
      { word: 'Kissa', difficulty: 'easy' },
      { word: 'Koira', difficulty: 'easy' },
      { word: 'Pizza', difficulty: 'easy' },
      { word: 'Kuu', difficulty: 'easy' },
      { word: 'Kitara', difficulty: 'easy' },
      { word: 'Linna', difficulty: 'easy' },
      { word: 'Pingviini', difficulty: 'easy' },
      { word: 'Suklaa', difficulty: 'easy' },
      { word: 'Lentokone', difficulty: 'easy' },
      { word: 'Sateenkaari', difficulty: 'easy' },
      { word: 'Norsu', difficulty: 'easy' },
      { word: 'Polkupyörä', difficulty: 'easy' },
      { word: 'Popcorn', difficulty: 'easy' },
      { word: 'Tulivuori', difficulty: 'easy' },
      { word: 'Sateenvarjo', difficulty: 'easy' },
      { word: 'Vesiputous', difficulty: 'easy' },
      { word: 'Robotti', difficulty: 'easy' },
      { word: 'Majakka', difficulty: 'easy' },
      { word: 'Dinosaurus', difficulty: 'easy' },
      { word: 'Nuotio', difficulty: 'easy' },
      { word: 'Astronautti', difficulty: 'medium' },
      { word: 'Sukellusvene', difficulty: 'medium' },
      { word: 'Vuoristorata', difficulty: 'medium' },
      { word: 'Kaukoputki', difficulty: 'medium' },
      { word: 'Aarre', difficulty: 'medium' },
      { word: 'Viidakko', difficulty: 'medium' },
      { word: 'kangastus', difficulty: 'medium' },
      { word: 'Kaleidoskooppi', difficulty: 'hard' },
      { word: 'Labyrintti', difficulty: 'hard' },
      { word: 'Auringonpimennys', difficulty: 'hard' },
      { word: 'Paradoksi', difficulty: 'hard' },
      { word: 'Tähtikuvio', difficulty: 'hard' },
      { word: 'Muodonmuutos', difficulty: 'hard' }
    ],
    Eläimet: [
      { word: 'Kissa', difficulty: 'easy' },
      { word: 'Koira', difficulty: 'easy' },
      { word: 'Leijona', difficulty: 'easy' },
      { word: 'Tiikeri', difficulty: 'easy' },
      { word: 'Norsu', difficulty: 'easy' },
      { word: 'Pingviini', difficulty: 'easy' },
      { word: 'Delfiini', difficulty: 'easy' },
      { word: 'Kirahvi', difficulty: 'easy' },
      { word: 'Kenguru', difficulty: 'easy' },
      { word: 'Perhonen', difficulty: 'easy' },
      { word: 'Kilpikonna', difficulty: 'easy' },
      { word: 'Krokotiili', difficulty: 'medium' },
      { word: 'Flamingo', difficulty: 'medium' },
      { word: 'Siili', difficulty: 'medium' },
      { word: 'Mustekala', difficulty: 'medium' },
      { word: 'Kameleontti', difficulty: 'medium' },
      { word: 'Vesinokkaeläin', difficulty: 'hard' },
      { word: 'Aksolotli', difficulty: 'hard' },
      { word: 'Narvaali', difficulty: 'hard' },
      { word: 'Kapibara', difficulty: 'hard' }
    ],
    'Ruoka ja juoma': [
      { word: 'Pizza', difficulty: 'easy' },
      { word: 'Pasta', difficulty: 'easy' },
      { word: 'Taco', difficulty: 'easy' },
      { word: 'Kahvi', difficulty: 'easy' },
      { word: 'Suklaa', difficulty: 'easy' },
      { word: 'Pannukakku', difficulty: 'easy' },
      { word: 'Popcorn', difficulty: 'easy' },
      { word: 'Voileipä', difficulty: 'easy' },
      { word: 'Hampurilainen', difficulty: 'easy' },
      { word: 'Vesimeloni', difficulty: 'medium' },
      { word: 'Limonadi', difficulty: 'medium' },
      { word: 'Croissant', difficulty: 'medium' },
      { word: 'Guacamole', difficulty: 'medium' },
      { word: 'Laatikkoruoka', difficulty: 'medium' },
      { word: 'Kohokas', difficulty: 'hard' },
      { word: 'Ratatouille', difficulty: 'hard' },
      { word: 'Worcestershire-kastike', difficulty: 'hard' }
    ],
    Paikat: [
      { word: 'Ranta', difficulty: 'easy' },
      { word: 'Koulu', difficulty: 'easy' },
      { word: 'Lentokenttä', difficulty: 'easy' },
      { word: 'Sairaala', difficulty: 'easy' },
      { word: 'Ravintola', difficulty: 'easy' },
      { word: 'Museo', difficulty: 'easy' },
      { word: 'Linna', difficulty: 'easy' },
      { word: 'Kirjasto', difficulty: 'easy' },
      { word: 'Huvipuisto', difficulty: 'medium' },
      { word: 'Rautatieasema', difficulty: 'medium' },
      { word: 'Akvaario', difficulty: 'medium' },
      { word: 'Majakka', difficulty: 'medium' },
      { word: 'Tähtitorni', difficulty: 'hard' },
      { word: 'Luostari', difficulty: 'hard' },
      { word: 'Saaristo', difficulty: 'hard' }
    ],
    Esineet: [
      { word: 'Tuoli', difficulty: 'easy' },
      { word: 'Kamera', difficulty: 'easy' },
      { word: 'Sateenvarjo', difficulty: 'easy' },
      { word: 'Reppu', difficulty: 'easy' },
      { word: 'Kitara', difficulty: 'easy' },
      { word: 'Hammasharja', difficulty: 'easy' },
      { word: 'Taskulamppu', difficulty: 'medium' },
      { word: 'Kaukoputki', difficulty: 'medium' },
      { word: 'Kompassi', difficulty: 'medium' },
      { word: 'Mikroaaltouuni', difficulty: 'medium' },
      { word: 'Kaleidoskooppi', difficulty: 'hard' },
      { word: 'Tiimalasi', difficulty: 'hard' },
      { word: 'Periskooppi', difficulty: 'hard' }
    ],
    'Elokuvat ja TV': [
      { word: 'Batman', difficulty: 'easy' },
      { word: 'Titanic', difficulty: 'easy' },
      { word: 'Shrek', difficulty: 'easy' },
      { word: 'Frozen', difficulty: 'easy' },
      { word: 'Toy Story', difficulty: 'easy' },
      { word: 'Leijonakuningas', difficulty: 'easy' },
      { word: 'Jurassic Park', difficulty: 'medium' },
      { word: 'Star Wars', difficulty: 'medium' },
      { word: 'Harry Potter', difficulty: 'medium' },
      { word: 'Simpsonit', difficulty: 'medium' },
      { word: 'Stranger Things', difficulty: 'medium' },
      { word: 'Inception', difficulty: 'hard' },
      { word: 'Interstellar', difficulty: 'hard' }
    ],
    Urheilu: [
      { word: 'Jalkapallo', difficulty: 'easy' },
      { word: 'Tennis', difficulty: 'easy' },
      { word: 'Uinti', difficulty: 'easy' },
      { word: 'Koripallo', difficulty: 'easy' },
      { word: 'Golf', difficulty: 'easy' },
      { word: 'Jääkiekko', difficulty: 'medium' },
      { word: 'Lentopallo', difficulty: 'medium' },
      { word: 'Telinevoimistelu', difficulty: 'medium' },
      { word: 'Sulkapallo', difficulty: 'medium' },
      { word: 'Miekkailu', difficulty: 'hard' },
      { word: 'Curling', difficulty: 'hard' },
      { word: 'Ampumahiihto', difficulty: 'hard' }
    ]
  }
}

const DIFFICULTY_LABELS: Record<Language, Record<Difficulty, string>> = {
  en: {
    easy: 'Easy',
    medium: 'Medium',
    hard: 'Hard'
  },
  fi: {
    easy: 'Helppo',
    medium: 'Keskitaso',
    hard: 'Vaikea'
  }
}

function pickWordWithoutRepeat(
  language: Language,
  category: string,
  difficulty: Difficulty,
  usedWords: string[]
): { word: string; nextUsedWords: string[] } {
  const categoryWords = WORDS[language][category] ?? Object.values(WORDS[language]).flat()
  const difficultyWords = categoryWords.filter(item => item.difficulty === difficulty)

  // Jos kategoriassa ei ole kyseisen vaikeustason sanoja, käytetään kaikkia sen sanoja.
  const pool = difficultyWords.length > 0 ? difficultyWords : categoryWords
  const available = pool.filter(item => !usedWords.includes(item.word))
  const source = available.length > 0 ? available : pool
  const selected = source[Math.floor(Math.random() * source.length)]

  return {
    word: selected.word,
    nextUsedWords: available.length > 0
      ? [...usedWords, selected.word]
      : [selected.word]
  }
}

export default function App() {
  const [screen, setScreen] = useState<Screen>('home')
  const [players, setPlayers] = useState(5)
  const [names, setNames] = useState(
    Array.from({ length: 10 }, (_, i) => `Player ${i + 1}`)
  )
  const [impostors, setImpostors] = useState(1)
  const [language, setLanguage] = useState<Language>('en')
  const [category, setCategory] = useState('Everything')
  const [difficulty, setDifficulty] = useState<Difficulty>('easy')
  const [roles, setRoles] = useState<Player[]>([])
  const [secretWord, setSecretWord] = useState('')
  const [usedWordsByPool, setUsedWordsByPool] = useState<Record<string, string[]>>({})
  const [starterIndex, setStarterIndex] = useState(0)
  const [roleIndex, setRoleIndex] = useState(0)
  const [revealed, setRevealed] = useState(false)
  const [gameOutcome, setGameOutcome] = useState<'caught' | 'escaped' | null>(null)

  const currentPlayer = roles[roleIndex]
  const impostorPlayers = roles.filter(player => player.impostor)
  const starterPlayer = roles[starterIndex]

  function updatePlayers(amount: number) {
    const next = Math.max(3, Math.min(10, amount))
    setPlayers(next)
    setImpostors(current => Math.min(current, next - 1))
  }

  function startGame() {
    const selectedNames = names.slice(0, players).map(
      (name, i) => name.trim() || `Player ${i + 1}`
    )

    const impostorIndices = new Set<number>()
    while (impostorIndices.size < Math.min(impostors, selectedNames.length - 1)) {
      impostorIndices.add(Math.floor(Math.random() * selectedNames.length))
    }

    const assignedRoles: Player[] = selectedNames.map((name, index) => ({
      name,
      impostor: impostorIndices.has(index)
    }))

    const poolKey = `${language}:${category}:${difficulty}`
    const { word, nextUsedWords } = pickWordWithoutRepeat(
      language,
      category,
      difficulty,
      usedWordsByPool[poolKey] ?? []
    )

    const randomStarter = Math.floor(Math.random() * assignedRoles.length)

    setRoles(assignedRoles)
    setSecretWord(word)
    setUsedWordsByPool(current => ({
      ...current,
      [poolKey]: nextUsedWords
    }))
    setStarterIndex(randomStarter)
    setRoleIndex(0)
    setRevealed(false)
    setGameOutcome(null)
    setScreen('roles')
  }

  function nextPlayer() {
    if (roleIndex + 1 < roles.length) {
      setRoleIndex(roleIndex + 1)
      setRevealed(false)
    } else {
      setScreen('clues')
    }
  }

  function playAgain() {
    startGame()
  }

  function changeLanguage(nextLanguage: Language) {
    setLanguage(nextLanguage)
    setCategory(nextLanguage === 'en' ? 'Everything' : 'Kaikki')
  }

  return (
    <main className="app">
      <nav className="navbar">
        <button className="logo" onClick={() => setScreen('home')}>
          BLUFFLY<span>.</span>
        </button>
        <div className="nav-tag">THE PARTY GAME</div>
      </nav>

      {screen === 'home' && (
        <section className="hero">
          <div className="eyebrow">
            <span className="dot" />
            THE ULTIMATE SOCIAL DEDUCTION GAME
          </div>

          <h1>
            TRUST NO ONE.
            <br />
            <span>SPOT THE IMPOSTOR.</span>
          </h1>

          <p className="description">
            One secret word. One hidden impostor.
            Everyone has something to hide.
          </p>

          <div className="game-card">
            <div className="card-label">THE PARTY GAME</div>
            <h2>Gather your crew.</h2>
            <p>How many players are joining?</p>

            <div className="player-counter">
              <button type="button" onClick={() => updatePlayers(players - 1)}>−</button>
              <div className="player-number">
                <strong>{players}</strong>
                <span>PLAYERS</span>
              </div>
              <button type="button" onClick={() => updatePlayers(players + 1)}>+</button>
            </div>

            <button type="button" className="play-button" onClick={() => setScreen('settings')}>
              LET'S PLAY <span>→</span>
            </button>

            <div className="card-footer">
              3–10 PLAYERS <span>·</span> ONE PHONE <span>·</span> FREE
            </div>
          </div>

          <div className="bottom-note">MADE FOR FRIENDS. BUILT FOR CHAOS.</div>
        </section>
      )}

      {screen === 'settings' && (
        <section className="settings-section">
          <button type="button" className="back-button" onClick={() => setScreen('home')}>
            ← BACK
          </button>

          <div className="eyebrow">
            <span className="dot" /> GAME SETUP
          </div>

          <h1>BUILD YOUR <span>GAME.</span></h1>

          <div className="game-card settings-card">
            <h2>Players</h2>

            <div className="player-counter">
              <button type="button" onClick={() => updatePlayers(players - 1)}>−</button>
              <div className="player-number">
                <strong>{players}</strong>
                <span>PLAYERS</span>
              </div>
              <button type="button" onClick={() => updatePlayers(players + 1)}>+</button>
            </div>

            <div className="setting-group">
              <label>PLAYER NAMES</label>
              {names.slice(0, players).map((name, index) => (
                <input
                  key={index}
                  value={name}
                  maxLength={18}
                  onChange={event => {
                    const updated = [...names]
                    updated[index] = event.target.value
                    setNames(updated)
                  }}
                  placeholder={`Player ${index + 1}`}
                />
              ))}
            </div>

            <div className="setting-group">
              <label>NUMBER OF IMPOSTORS</label>
              <select
                value={impostors}
                onChange={event => setImpostors(Number(event.target.value))}
              >
                {Array.from({ length: Math.min(3, players - 1) }, (_, i) => i + 1)
                  .map(number => (
                    <option key={number} value={number}>
                      {number} impostor{number > 1 ? 's' : ''}
                    </option>
                  ))}
              </select>
            </div>

            <div className="setting-group">
              <label>LANGUAGE / KIELI</label>
              <select
                value={language}
                onChange={event => changeLanguage(event.target.value as Language)}
              >
                <option value="en">English</option>
                <option value="fi">Suomi</option>
              </select>
            </div>

            <div className="setting-group">
              <label>WORD CATEGORY / SANAKATEGORIA</label>
              <select value={category} onChange={event => setCategory(event.target.value)}>
                {Object.keys(WORDS[language]).map(item => (
                  <option key={item} value={item}>{item}</option>
                ))}
              </select>
            </div>

            <div className="setting-group">
              <label>DIFFICULTY / VAIKEUSTASO</label>
              <select
                value={difficulty}
                onChange={event => setDifficulty(event.target.value as Difficulty)}
              >
                {(['easy', 'medium', 'hard'] as Difficulty[]).map(level => (
                  <option key={level} value={level}>
                    {DIFFICULTY_LABELS[language][level]}
                  </option>
                ))}
              </select>
            </div>

            <button type="button" className="play-button" onClick={startGame}>
              DEAL THE ROLES →
            </button>
          </div>
        </section>
      )}

      {screen === 'roles' && currentPlayer && (
        <section className="settings-section">
          <div className="eyebrow">
            <span className="dot" /> SECRET ROLE DISTRIBUTION
          </div>

          <h1>PASS THE <span>PHONE.</span></h1>

          <div className="game-card role-card">
            <div className="card-label">
              PLAYER {roleIndex + 1} OF {roles.length}
            </div>

            <div className="role-progress">
              {roles.map((_, index) => (
                <span key={index} className={index <= roleIndex ? 'progress-active' : ''} />
              ))}
            </div>

            {!revealed ? (
              <>
                <h2>Pass the phone to</h2>
                <div className="player-name-display">{currentPlayer.name}</div>
                <p>Make sure nobody else can see the screen.</p>

                <button type="button" className="play-button" onClick={() => setRevealed(true)}>
                  I'M READY — REVEAL MY ROLE
                </button>
              </>
            ) : (
              <>
                <h2>Your secret role</h2>

                {currentPlayer.impostor ? (
                  <div className="secret-reveal impostor-reveal">
                    <div className="role-icon">🕵️</div>
                    <div className="role-title">YOU ARE THE IMPOSTOR</div>
                    <p>You don't know the secret word.</p>
                    <p className="role-hint">
                      Listen carefully. Blend in. Don't get caught.
                    </p>
                  </div>
                ) : (
                  <div className="secret-reveal">
                    <div className="role-icon">🔐</div>
                    <div className="role-title">THE SECRET WORD</div>
                    <div className="secret-word">{secretWord}</div>
                    <p>Remember the word. Keep it secret.</p>
                  </div>
                )}

                <button type="button" className="play-button" onClick={nextPlayer}>
                  {roleIndex + 1 === roles.length ? 'START CLUE ROUND →' : 'HIDE & PASS PHONE →'}
                </button>
              </>
            )}

            <div className="card-footer">KEEP YOUR ROLE SECRET</div>
          </div>
        </section>
      )}

      {screen === 'clues' && (
        <section className="settings-section">
          <div className="eyebrow"><span className="dot" /> ROUND 1</div>
          <h1>TIME FOR <span>CLUES.</span></h1>

          <div className="game-card">
            <div className="role-icon">💬</div>
            <h2>Everyone takes a turn.</h2>
            <p>Go around the circle. Each player says exactly one word related to the secret word.</p>
            {starterPlayer && (
              <p className="role-hint">
                Starting player: <strong>{starterPlayer.name}</strong>
              </p>
            )}

            <div className="clue-player-list">
              {roles.map((player, index) => (
                <div
                  className={`clue-player ${index === starterIndex ? 'starter-player' : ''}`}
                  key={index}
                >
                  <span>{index + 1}</span>
                  <strong>{player.name}</strong>
                  {index === starterIndex && <span className="starter-badge">STARTS</span>}
                </div>
              ))}
            </div>

            <button type="button" className="play-button" onClick={() => setScreen('vote')}>
              EVERYONE GAVE A CLUE →
            </button>
          </div>
        </section>
      )}

      {screen === 'vote' && (
        <section className="settings-section">
          <div className="eyebrow"><span className="dot" /> THE FINAL VOTE</div>
          <h1>WHO IS <span>THE IMPOSTOR?</span></h1>

          <div className="game-card vote-card">
            <div className="role-icon">👀</div>
            <div className="card-label">EVERYONE READY?</div>
            <h2>Point at the suspect!</h2>

            <div className="countdown">
              <span>3</span>
              <span>2</span>
              <span>1</span>
            </div>

            <div className="point-text">POINT!</div>

            <p>Everyone points at the person they think is the impostor. No phones. No hesitation.</p>

            <div className="setting-group">
              <label>WHAT WAS THE RESULT?</label>
              <button
                type="button"
                className="play-button"
                onClick={() => {
                  setGameOutcome('caught')
                  setScreen('result')
                }}
              >
                WE CAUGHT THE IMPOSTOR ✓
              </button>
              <button
                type="button"
                className="secondary-button"
                onClick={() => {
                  setGameOutcome('escaped')
                  setScreen('result')
                }}
              >
                THE IMPOSTOR ESCAPED →
              </button>
            </div>
          </div>
        </section>
      )}

      {screen === 'result' && (
        <section className="settings-section">
          <div className="eyebrow"><span className="dot" /> GAME OVER</div>
          <h1>THE TRUTH <span>IS OUT.</span></h1>

          <div className="game-card result-card">
            <div className="role-icon">{gameOutcome === 'caught' ? '🎉' : '🕵️'}</div>
            <div className="card-label">THE RESULT</div>

            <h2>{gameOutcome === 'caught' ? 'The group wins!' : 'The impostor wins!'}</h2>

            <p>
              {gameOutcome === 'caught'
                ? 'Great teamwork. You found the impostor!'
                : 'The impostor fooled everyone. Better luck next time!'}
            </p>

            <div className="setting-group">
              <label>THE IMPOSTOR{impostorPlayers.length > 1 ? 'S' : ''}</label>
              {impostorPlayers.map((player, index) => (
                <div className="revealed-player" key={index}>
                  <span>🕵️</span>
                  <strong>{player.name}</strong>
                  <span className="impostor-tag">IMPOSTOR</span>
                </div>
              ))}
            </div>

            <div className="setting-group">
              <label>THE SECRET WORD</label>
              <div className="secret-word">{secretWord}</div>
            </div>

            <button type="button" className="play-button" onClick={playAgain}>
              PLAY AGAIN ↻
            </button>

            <button type="button" className="secondary-button" onClick={() => setScreen('home')}>
              BACK TO HOME
            </button>
          </div>
        </section>
      )}
    </main>
  )
}
