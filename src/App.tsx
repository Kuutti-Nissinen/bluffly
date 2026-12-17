
import { useState } from 'react'

export default function App() {
  const [players, setPlayers] = useState(5)
  const [screen, setScreen] = useState<'home' | 'settings'>('home')
  const [names, setNames] = useState(
    Array.from({ length: 10 }, (_, i) => `Player ${i + 1}`)
  )
  const [impostors, setImpostors] = useState(1)
  const [category, setCategory] = useState('Everything')

  const changePlayers = (amount: number) => {
    const next = Math.max(3, Math.min(10, amount))
    setPlayers(next)
    setImpostors(Math.min(impostors, next - 1))
  }

  return (
    <main className="app">
      <nav className="navbar">
        <div className="logo">BLUFFLY<span>.</span></div>
        <div className="nav-tag">THE PARTY GAME</div>
      </nav>

      {screen === 'home' ? (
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

            <button
              className="play-button"
              onClick={() => setScreen('settings')}
            >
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
      ) : (
        <section className="settings-section">
          <button className="back-button" onClick={() => setScreen('home')}>
            ← BACK
          </button>

          <div className="eyebrow">
            <span className="dot"></span>
            GAME SETUP
          </div>

          <h1>
            BUILD YOUR
            <br />
            <span>GAME.</span>
          </h1>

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
                  <option key={n} value={n}>{n} impostor{n > 1 ? 's' : ''}</option>
                ))}
              </select>
            </div>

            <div className="setting-group">
              <label>WORD CATEGORY</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                <option>Everything</option>
                <option>Animals</option>
                <option>Food & Drinks</option>
                <option>Places</option>
                <option>Objects</option>
                <option>Movies & TV</option>
                <option>Sports</option>
              </select>
            </div>

            <button className="play-button" onClick={() => alert('Next: secret roles!')}>
              START GAME <span>→</span>
            </button>
          </div>
        </section>
      )}
    </main>
  )
}
