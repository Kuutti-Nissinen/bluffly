
import { useState } from 'react'

export default function App() {
  const [players, setPlayers] = useState(5)

  return (
    <main className="app">
      <nav className="navbar">
        <div className="logo">BLUFFLY<span>.</span></div>
        <div className="nav-tag">THE PARTY GAME</div>
      </nav>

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
            <button
              onClick={() => setPlayers(Math.max(3, players - 1))}
              aria-label="Remove player"
            >
              −
            </button>

            <div className="player-number">
              <strong>{players}</strong>
              <span>PLAYERS</span>
            </div>

            <button
              onClick={() => setPlayers(Math.min(10, players + 1))}
              aria-label="Add player"
            >
              +
            </button>
          </div>

          <button className="play-button">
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
    </main>
  )
}
