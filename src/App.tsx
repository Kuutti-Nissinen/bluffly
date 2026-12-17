
import { useState } from 'react'

type Screen = 'home' | 'settings' | 'roles' | 'clues'

type PlayerRole = {
  name: string
  impostor: boolean
}

const wordLists: Record<string, string[]> = {
  Everything: [
    'Airplane', 'Pizza', 'Elephant', 'Hollywood',
    'Volcano', 'Guitar', 'Astronaut', 'Chocolate',
    'Football', 'Waterfall', 'Penguin', 'Rollercoaster',
    'Dinosaur', 'Rainbow', 'Submarine', 'Popcorn'
  ],
  Animals: [
    'Elephant', 'Penguin', 'Dolphin', 'Lion',
    'Giraffe', 'Crocodile', 'Butterfly', 'Kangaroo'
  ],
  'Food & Drinks': [
    'Pizza', 'Chocolate', 'Hamburger', 'Sushi',
    'Popcorn', 'Pancake', 'Ice Cream', 'Lemonade'
  ],
  Places: [
    'Hollywood', 'Paris', 'Airport', 'Hospital',
    'Beach', 'Museum', 'School', 'Amusement Park'
  ],
  Objects: [
    'Guitar', 'Umbrella', 'Backpack', 'Camera',
    'Bicycle', 'Microwave', 'Toothbrush', 'Telephone'
  ],
  'Movies & TV': [
    'Titanic', 'Batman', 'Star Wars', 'Harry Potter',
    'Jurassic Park', 'The Simpsons'
  ],
  Sports: [
    'Football', 'Basketball', 'Tennis', 'Swimming',
    'Ice Hockey', 'Golf'
  ],
}

export default function App() {
  const [players, setPlayers] = useState(5)
  const [screen, setScreen] = useState<Screen>('home')
  const [names, setNames] = useState(
    Array.from({ length: 10 }, (_, i) => `Player ${i + 1}`)
  )
  const [impostors, setImpostors] = useState(1)
  const [category, setCategory] = useState('Everything')
  const [roles, setRoles] = useState<PlayerRole[]>([])
  const [secretWord, setSecretWord] = useState('')
  const [roleIndex, setRoleIndex] = useState(0)
  const [revealed, setRevealed] = useState(false)

  const changePlayers = (amount: number) => {
    const next = Math.max(3, Math.min(10, amount))
    setPlayers(next)
    setImpostors(Math.min(impostors, next - 1))
  }

  const startGame = () => {
    const selectedNames = names.slice(0, players).map(
      (name, i) => name.trim() || `Player ${i + 1}`
    )

    const selectedRoles: PlayerRole[] = selectedNames.map(
      (name) => ({ name, impostor: false })
    )

    const indexes = selectedRoles.map((_, i) => i)

    for (let i = indexes.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[indexes[i], indexes[j]] = [indexes[j], indexes[i]]
    }

    indexes.slice(0, impostors).forEach((index) => {
      selectedRoles[index].impostor = true
    })

    const availableWords = wordLists[category] || wordLists.Everything
    const word = availableWords[
      Math.floor(Math.random() * availableWords.length)
    ]

    setRoles(selectedRoles)
    setSecretWord(word)
    setRoleIndex(0)
    setRevealed(false)
    setScreen('roles')
  }

  const hideAndPass = () => {
    if (roleIndex + 1 < roles.length) {
      setRoleIndex(roleIndex + 1)
      setRevealed(false)
    } else {
      setRevealed(false)
      setScreen('clues')
    }
  }

  const currentRole = roles[roleIndex]

  return (
    <main className="app">
      <nav className="navbar">
        <div className="logo" onClick={() => setScreen('home')}>
          BLUFFLY<span>.</span>
        </div>
        <div className="nav-tag">THE PARTY GAME</div>
      </nav>

      {screen === 'home' && (
        <section className="hero">
          <div className="eyebrow">
            <span className="dot"></span>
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
            <div className="card-label">START A NEW GAME</div>
            <h2>Gather your crew.</h2>
            <p>How many players are joining?</p>

            <div className="player-counter">
              <button onClick={() => changePlayers(players - 1)}>−</button>
              <div className="player-number">
                <strong>{players}</strong>
                <span>PLAYERS</span>
              </div>
              <button onClick={() => changePlayers(players + 1)}>+</button>
            </div>

            <button className="play-button" onClick={() => setScreen('settings')}>
              LET'S PLAY <span>→</span>
            </button>

            <div className="card-footer">
              3–10 PLAYERS <span>·</span> ONE PHONE <span>·</span> FREE
            </div>
          </div>

          <div className="bottom-note">
            MADE FOR FRIENDS. BUILT FOR CHAOS.
          </div>
        </section>
      )}

      {screen === 'settings' && (
        <section className="settings-section">
          <button className="back-button" onClick={() => setScreen('home')}>
            ← BACK
          </button>

          <div className="eyebrow">
            <span className="dot"></span>
            GAME SETUP
          </div>

          <h1>BUILD YOUR <span>GAME.</span></h1>

          <div className="game-card settings-card">
            <h2>Players</h2>

            <div className="player-counter">
              <button onClick={() => changePlayers(players - 1)}>−</button>
              <div className="player-number">
                <strong>{players}</strong>
                <span>PLAYERS</span>
              </div>
              <button onClick={() => changePlayers(players + 1)}>+</button>
            </div>

            <div className="setting-group">
              <label>PLAYER NAMES</label>
              {names.slice(0, players).map((name, index) => (
                <input
                  key={index}
                  value={name}
                  maxLength={18}
                  onChange={(e) => {
                    const updated = [...names]
                    updated[index] = e.target.value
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
                onChange={(e) => setImpostors(Number(e.target.value))}
              >
                {Array.from(
                  { length: Math.min(3, players - 1) },
                  (_, i) => i + 1
                ).map((n) => (
                  <option key={n} value={n}>
                    {n} impostor{n > 1 ? 's' : ''}
                  </option>
                ))}
              </select>
            </div>

            <div className="setting-group">
              <label>WORD CATEGORY</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                {Object.keys(wordLists).map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </div>

            <button className="play-button" onClick={startGame}>
              DEAL THE ROLES →
            </button>
          </div>
        </section>
      )}

      {screen === 'roles' && currentRole && (
        <section className="settings-section">
          <div className="eyebrow">
            <span className="dot"></span>
            SECRET ROLE DISTRIBUTION
          </div>

          <h1>
            PASS THE
            <br />
            <span>PHONE.</span>
          </h1>

          <div className="game-card role-card">
            <div className="card-label">
              PLAYER {roleIndex + 1} OF {roles.length}
            </div>

            <div className="role-progress">
              {roles.map((_, i) => (
                <span
                  key={i}
                  className={i <= roleIndex ? 'progress-active' : ''}
                />
              ))}
            </div>

            {!revealed ? (
              <>
                <h2>Pass the phone to</h2>
                <div className="player-name-display">
                  {currentRole.name}
                </div>
                <p>Make sure nobody else can see the screen.</p>

                <button
                  className="play-button"
                  onClick={() => setRevealed(true)}
                >
                  I'M READY — REVEAL MY ROLE
                </button>
              </>
            ) : (
              <>
                <h2>Your secret role</h2>

                {currentRole.impostor ? (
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

                <button className="play-button" onClick={hideAndPass}>
                  HIDE & PASS PHONE →
                </button>
              </>
            )}

            <div className="card-footer">
              KEEP YOUR ROLE SECRET
            </div>
          </div>
        </section>
      )}

      {screen === 'clues' && (
        <section className="settings-section">
          <div className="eyebrow">
            <span className="dot"></span>
            ROUND 1
          </div>

          <h1>
            TIME FOR
            <br />
            <span>CLUES.</span>
          </h1>

          <div className="game-card">
            <div className="role-icon">💬</div>
            <h2>Everyone takes a turn.</h2>
            <p>
              Go around the circle. Each player says exactly one
              word that relates to the secret word.
            </p>
            <p className="role-hint">
              Don't make it too obvious. Don't make it too vague.
            </p>

            <div className="clue-player-list">
              {roles.map((player, index) => (
                <div className="clue-player" key={index}>
                  <span>{index + 1}</span>
                  <strong>{player.name}</strong>
                </div>
              ))}
            </div>

            <button
              className="play-button"
              onClick={() => alert('Next: simultaneous pointing!')}
            >
              EVERYONE GAVE A CLUE →
            </button>
          </div>
        </section>
      )}
    </main>
  )
}
