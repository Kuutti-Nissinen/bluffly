import { useState } from 'react'

type Screen = 'home' | 'settings' | 'roles' | 'clues' | 'vote' | 'result'

type Player = {
  name: string
  impostor: boolean
}

const WORDS: Record<string, string[]> = {
  Everything: [
    'Airplane', 'Pizza', 'Elephant', 'Hollywood', 'Volcano',
    'Guitar', 'Astronaut', 'Chocolate', 'Football', 'Waterfall',
    'Penguin', 'Rollercoaster', 'Dinosaur', 'Rainbow',
    'Submarine', 'Popcorn', 'Castle', 'Spaceship'
  ],
  Animals: [
    'Elephant', 'Penguin', 'Dolphin', 'Lion', 'Giraffe',
    'Crocodile', 'Butterfly', 'Kangaroo', 'Tiger', 'Octopus'
  ],
  'Food & Drinks': [
    'Pizza', 'Chocolate', 'Hamburger', 'Sushi', 'Popcorn',
    'Pancake', 'Ice Cream', 'Lemonade', 'Taco', 'Pasta'
  ],
  Places: [
    'Hollywood', 'Paris', 'Airport', 'Hospital', 'Beach',
    'Museum', 'School', 'Amusement Park', 'Restaurant'
  ],
  Objects: [
    'Guitar', 'Umbrella', 'Backpack', 'Camera', 'Bicycle',
    'Microwave', 'Toothbrush', 'Telephone', 'Laptop'
  ],
  'Movies & TV': [
    'Titanic', 'Batman', 'Star Wars', 'Harry Potter',
    'Jurassic Park', 'The Simpsons', 'Spider-Man'
  ],
  Sports: [
    'Football', 'Basketball', 'Tennis', 'Swimming',
    'Ice Hockey', 'Golf', 'Volleyball', 'Boxing'
  ]
}

function pickWordWithoutImmediateRepeat(category: string, usedWords: string[]): {
  word: string
  nextUsedWords: string[]
} {
  const pool = WORDS[category] || WORDS.Everything
  const available = pool.filter(item => !usedWords.includes(item))
  const source = available.length > 0 ? available : pool
  const word = source[Math.floor(Math.random() * source.length)]

  const updatedUsed =
    available.length > 0 ? [...usedWords, word] : [word]

  return { word, nextUsedWords: updatedUsed }
}

export default function App() {
  const [screen, setScreen] = useState<Screen>('home')
  const [players, setPlayers] = useState(5)
  const [names, setNames] = useState(
    Array.from({ length: 10 }, (_, i) => `Player ${i + 1}`)
  )
  const [impostors, setImpostors] = useState(1)
  const [category, setCategory] = useState('Everything')
  const [roles, setRoles] = useState<Player[]>([])
  const [secretWord, setSecretWord] = useState('')
  const [usedWords, setUsedWords] = useState<string[]>([])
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

    const { word, nextUsedWords } = pickWordWithoutImmediateRepeat(category, usedWords)
    const randomStarter = Math.floor(Math.random() * assignedRoles.length)

    setRoles(assignedRoles)
    setSecretWord(word)
    setUsedWords(nextUsedWords)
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
              <label>WORD CATEGORY</label>
              <select value={category} onChange={event => setCategory(event.target.value)}>
                {Object.keys(WORDS).map(item => (
                  <option key={item} value={item}>{item}</option>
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
