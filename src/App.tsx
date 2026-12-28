import { useState } from 'react'
import {
  assignRoles,
  CATEGORY_LABELS,
  chooseWord,
  guessMatches,
  randomInt,
  validateNames,
  voteCounts,
  voteLeaders,
  WORDS,
  type Category,
  type Difficulty,
  type GameMode,
  type Language,
  type Player,
  type Vote,
} from './game'

type Screen = 'home' | 'setup' | 'roles' | 'clues' | 'vote' | 'results'

type Settings = {
  language: Language
  playerCount: number
  names: string[]
  impostorCount: number
  category: Category
  difficulty: Difficulty
  rounds: number
  mode: GameMode
  secretVoting: boolean
  catchAll: boolean
  finalGuess: boolean
}

type Result = {
  winner: 'group' | 'impostor'
  reason: 'vote' | 'correct-guess' | 'wrong-guess'
  caughtIds: string[]
  votes: Vote[]
}

const modes: GameMode[] = [
  'classic',
  'double',
  'hard',
  'sudden',
  'mystery',
  'extra',
  'custom',
]

const categories = Object.keys(CATEGORY_LABELS.en) as Category[]

const dictionary = {
  fi: {
    play: 'ALOITA PELI',
    setup: 'PELIASETUKSET',
    back: 'TAKAISIN',
    players: 'PELAAJAT',
    names: 'PELAAJIEN NIMET',
    mode: 'PELIMUOTO',
    impostors: 'HUJAREITA',
    category: 'KATEGORIA',
    difficulty: 'VAIKEUSTASO',
    rounds: 'VIHJEKIERROKSET',
    voting: 'ÄÄNESTYS',
    secret: 'Salainen',
    open: 'Avoin',
    win: 'VOITTOEHTO',
    any: 'Yksi huijari riittää',
    all: 'Kaikki huijarit kiinni',
    guess: 'Huijarin viimeinen arvaus',
    start: 'JAA ROOLIT',
    pass: 'Anna puhelin pelaajalle',
    reveal: 'NÄYTÄ ROOLI',
    hide: 'PIILOTA JA JATKA',
    word: 'SALAINEN SANA',
    impostor: 'OLET HUIJARI',
    noWord: 'Et tiedä salaista sanaa. Kuuntele vihjeitä!',
    clues: 'VIHJEKIERROS',
    turn: 'VUOROSSA',
    next: 'SEURAAVA',
    nextRound: 'SEURAAVA KIERROS',
    toVote: 'ÄÄNESTYKSEEN',
    vote: 'KUKA ON HUIJARI?',
    select: 'Valitse epäilty',
    submit: 'ANNA ÄÄNI',
    remaining: 'Ääniä annettu',
    tie: 'Tasatilanne: uusintaäänestys',
    groupWins: 'RYHMÄ VOITTAA',
    impostorsWin: 'HUIJARIT VOITTAVAT',
    secretWord: 'Salainen sana oli',
    caught: 'Kiinni jääneet huijarit',
    uncaught: 'Tunnistamattomat huijarit',
    lastGuess: 'HUIJARIN VIIMEINEN ARVAUS',
    guessLabel: 'Arvaa salainen sana',
    lock: 'LUKITSE ARVAUS',
    skip: 'OHITA ARVAUS',
    again: 'PELAA UUDELLEEN',
    home: 'ETUSIVULLE',
    empty: 'Anna jokaiselle pelaajalle nimi.',
    duplicate: 'Pelaajien nimien on oltava erilaisia.',
    unavailable: 'Sanoja ei löytynyt.',
    self: 'Valitse pelaaja, jota voit äänestää.',
    mystery: 'Salainen kategoria',
    instructions:
      'Jokainen sanoo vuorollaan yhden sanaan liittyvän vihjeen. Älä sano salaista sanaa.',
    privacy: 'Varmista, ettei kukaan muu näe näyttöä.',
    classic: 'Klassinen',
    double: 'Kaksoishuijari',
    hard: 'Vaikea',
    sudden: 'Äkkikuolema',
    mysteryMode: 'Salainen kategoria',
    extra: 'Lisäkierros',
    custom: 'Omat säännöt',
    easy: 'Helppo',
    medium: 'Keskitaso',
    difficult: 'Vaikea',
    intro:
      'Kaikki tietävät salaisen sanan paitsi huijari. Antakaa vihjeitä ja paljastakaa bluffi!',
    how: 'Kierrättäkää puhelinta, katsokaa roolit salassa, antakaa vihjeet ja äänestäkää.',
    countError: 'Valitse vähemmän huijareita.',
    doubleCountError: 'Kaksoishuijari vaatii vähintään neljä pelaajaa.',
    noCandidate:
      'Tasatilanteessa ei ole sallittuja ääniä. Ratkaiskaa tasapeli keskustelemalla ja aloittakaa uusi peli.',
    guessed: 'Huijari arvasi oikein!',
    missed: 'Arvaus meni väärin.',
    confirm: 'Lopetetaanko keskeneräinen peli?',
    openVote: 'Avoin äänestys: kaikki näkevät annetut äänet.',
    secretVote: 'Salainen äänestys: aiempia ääniä ei näytetä.',
    voteTally: 'Äänitilanne',
    noVotes: 'Ääniä ei ole vielä annettu.',
    votes: 'ääntä',
  },
  en: {
    play: 'START PLAYING',
    setup: 'GAME SETUP',
    back: 'BACK',
    players: 'PLAYERS',
    names: 'PLAYER NAMES',
    mode: 'GAME MODE',
    impostors: 'IMPOSTORS',
    category: 'CATEGORY',
    difficulty: 'DIFFICULTY',
    rounds: 'CLUE ROUNDS',
    voting: 'VOTING',
    secret: 'Secret',
    open: 'Open',
    win: 'WIN CONDITION',
    any: 'Catch any impostor',
    all: 'Catch all impostors',
    guess: 'Final impostor guess',
    start: 'DEAL ROLES',
    pass: 'Pass the phone to',
    reveal: 'REVEAL ROLE',
    hide: 'HIDE AND CONTINUE',
    word: 'SECRET WORD',
    impostor: 'YOU ARE THE IMPOSTOR',
    noWord: 'You do not know the word. Listen to the clues!',
    clues: 'CLUE ROUND',
    turn: 'CURRENT PLAYER',
    next: 'NEXT',
    nextRound: 'NEXT ROUND',
    toVote: 'GO TO VOTE',
    vote: 'WHO IS THE IMPOSTOR?',
    select: 'Choose suspect',
    submit: 'SUBMIT VOTE',
    remaining: 'Votes cast',
    tie: 'Tie: revote',
    groupWins: 'GROUP WINS',
    impostorsWin: 'IMPOSTORS WIN',
    secretWord: 'The secret word was',
    caught: 'Caught impostors',
    uncaught: 'Uncaught impostors',
    lastGuess: 'FINAL IMPOSTOR GUESS',
    guessLabel: 'Guess the secret word',
    lock: 'LOCK GUESS',
    skip: 'SKIP GUESS',
    again: 'PLAY AGAIN',
    home: 'HOME',
    empty: 'Enter a name for each player.',
    duplicate: 'Player names must be unique.',
    unavailable: 'No matching words.',
    self: 'Choose a player you are allowed to vote for.',
    mystery: 'Mystery category',
    instructions:
      'Take turns saying one clue related to the word. Do not say the word itself.',
    privacy: 'Make sure nobody else sees the screen.',
    classic: 'Classic',
    double: 'Double Impostor',
    hard: 'Hard Mode',
    sudden: 'Sudden Death',
    mysteryMode: 'Mystery Category',
    extra: 'Extra Clue Round',
    custom: 'Custom Rules',
    easy: 'Easy',
    medium: 'Medium',
    difficult: 'Hard',
    intro:
      'Everyone knows the secret word except the impostor. Give clues and catch the bluff!',
    how: 'Pass the phone, secretly reveal roles, give clues and vote.',
    countError: 'Choose fewer impostors.',
    doubleCountError: 'Double Impostor requires at least four players.',
    noCandidate:
      'No eligible candidates in the tie. Resolve it together and start a new game.',
    guessed: 'The impostor guessed correctly!',
    missed: 'Incorrect guess.',
    confirm: 'End the current game?',
    openVote: 'Open voting: everyone can see votes as they are cast.',
    secretVote: 'Secret voting: previous votes are hidden.',
    voteTally: 'Current vote tally',
    noVotes: 'No votes have been cast yet.',
    votes: 'votes',
  },
} as const

function makeDefaultNames(language: Language): string[] {
  const prefix = language === 'fi' ? 'Pelaaja' : 'Player'
  return Array.from({ length: 20 }, (_, index) => `${prefix} ${index + 1}`)
}

function initial(): Settings {
  let language: Language = 'en'

  if (
    typeof navigator !== 'undefined' &&
    navigator.language.toLowerCase().startsWith('fi')
  ) {
    language = 'fi'
  }

  try {
    const savedLanguage = localStorage.getItem('bluffly-language')
    if (savedLanguage === 'fi' || savedLanguage === 'en') {
      language = savedLanguage
    }
  } catch {
    // localStorage may be unavailable
  }

  const base: Settings = {
    language,
    playerCount: 5,
    names: makeDefaultNames(language),
    impostorCount: 1,
    category: 'all',
    difficulty: 'easy',
    rounds: 1,
    mode: 'classic',
    secretVoting: true,
    catchAll: false,
    finalGuess: true,
  }

  try {
    const saved = JSON.parse(
      localStorage.getItem('bluffly-settings') || 'null'
    ) as Partial<Settings> | null

    if (!saved) return base

    const savedLanguage: Language =
      saved.language === 'fi' || saved.language === 'en'
        ? saved.language
        : language

    const playerCount = Math.max(
      3,
      Math.min(20, Math.trunc(Number(saved.playerCount) || 5))
    )

    const savedNames = Array.isArray(saved.names) ? saved.names : []
    const defaults = makeDefaultNames(savedLanguage)
    const oldPrefix = saved.language === 'fi' ? 'Pelaaja ' : 'Player '
    const newPrefix = savedLanguage === 'fi' ? 'Pelaaja ' : 'Player '

    const names = defaults.map((defaultName, index) => {
      const savedName = savedNames[index]
      if (typeof savedName !== 'string') return defaultName

      const trimmed = savedName.trim()
      if (!trimmed) return defaultName

      // Päivitä vain automaattisesti luodut nimet kielen vaihtuessa.
      if (
        saved.language !== savedLanguage &&
        trimmed === `${oldPrefix}${index + 1}`
      ) {
        return `${newPrefix}${index + 1}`
      }

      return trimmed.slice(0, 20)
    })

    const savedDifficulty = saved.difficulty as Difficulty | undefined

    return {
      ...base,
      language: savedLanguage,
      playerCount,
      names,
      impostorCount: Math.max(
        1,
        Math.min(
          6,
          playerCount - 1,
          Math.trunc(Number(saved.impostorCount) || 1)
        )
      ),
      rounds: Math.max(1, Math.min(3, Math.trunc(Number(saved.rounds) || 1))),
      mode: modes.includes(saved.mode as GameMode)
        ? (saved.mode as GameMode)
        : 'classic',
      category: categories.includes(saved.category as Category)
        ? (saved.category as Category)
        : 'all',
      difficulty:
        savedDifficulty && ['easy', 'medium', 'hard'].includes(savedDifficulty)
          ? savedDifficulty
          : 'easy',
      secretVoting:
        typeof saved.secretVoting === 'boolean' ? saved.secretVoting : true,
      catchAll: typeof saved.catchAll === 'boolean' ? saved.catchAll : false,
      finalGuess: typeof saved.finalGuess === 'boolean' ? saved.finalGuess : true,
    }
  } catch {
    return base
  }
}

export default function App() {
  const [settings, setSettings] = useState<Settings>(initial)
  const [screen, setScreen] = useState<Screen>('home')
  const [players, setPlayers] = useState<Player[]>([])
  const [word, setWord] = useState('')
  const [category, setCategory] = useState<Category>('all')
  const [roleIndex, setRoleIndex] = useState(0)
  const [roleVisible, setRoleVisible] = useState(false)
  const [startIndex, setStartIndex] = useState(0)
  const [round, setRound] = useState(0)
  const [turn, setTurn] = useState(0)
  const [votes, setVotes] = useState<Vote[]>([])
  const [voterIndex, setVoterIndex] = useState(0)
  const [target, setTarget] = useState('')
  const [eligible, setEligible] = useState<string[] | null>(null)
  const [eliminated, setEliminated] = useState<string[]>([])
  const [ballots, setBallots] = useState<Vote[]>([])
  const [result, setResult] = useState<Result | null>(null)
  const [guess, setGuess] = useState('')
  const [error, setError] = useState('')

  const t = dictionary[settings.language]
  const labels = CATEGORY_LABELS[settings.language]

  const actualRounds =
    settings.mode === 'hard' || settings.mode === 'sudden'
      ? 1
      : settings.mode === 'extra'
        ? Math.min(4, settings.rounds + 1)
        : settings.rounds

  const difficulty: Difficulty =
    settings.mode === 'hard' ? 'hard' : settings.difficulty

  const impostorCount =
    settings.mode === 'double' ? 2 : settings.impostorCount

  const remaining = players.filter(
    (player) => !eliminated.includes(player.id)
  )
  const currentVoter = remaining[voterIndex]

  const eligibleTargets = remaining.filter(
    (player) =>
      player.id !== currentVoter?.id &&
      (!eligible || eligible.includes(player.id))
  )

  const caught = players.filter(
    (player) => player.impostor && eliminated.includes(player.id)
  )
  const uncaught = players.filter(
    (player) => player.impostor && !eliminated.includes(player.id)
  )

  const canGuess =
    result?.winner === 'group' &&
    result.reason === 'vote' &&
    settings.finalGuess &&
    caught.length > 0

  const currentVoteCounts = voteCounts(votes)

  function update(patch: Partial<Settings>) {
    const next = { ...settings, ...patch }
    setSettings(next)
    setError('')

    try {
      localStorage.setItem('bluffly-settings', JSON.stringify(next))
      localStorage.setItem('bluffly-language', next.language)
    } catch {
      // localStorage may be unavailable
    }
  }

  function changeLanguage(language: Language) {
    const oldPrefix = settings.language === 'fi' ? 'Pelaaja ' : 'Player '
    const newPrefix = language === 'fi' ? 'Pelaaja ' : 'Player '

    const names = settings.names.map((name, index) =>
      name.trim() === `${oldPrefix}${index + 1}`
        ? `${newPrefix}${index + 1}`
        : name
    )

    update({ language, names })
  }

  function changeCount(count: number) {
    const playerCount = Math.max(3, Math.min(20, count))

    update({
      playerCount,
      impostorCount: Math.min(
        settings.impostorCount,
        6,
        playerCount - 1
      ),
    })
  }

  function resetGame() {
    setPlayers([])
    setWord('')
    setCategory('all')
    setRoleIndex(0)
    setRoleVisible(false)
    setStartIndex(0)
    setRound(0)
    setTurn(0)
    setVotes([])
    setVoterIndex(0)
    setTarget('')
    setEligible(null)
    setEliminated([])
    setBallots([])
    setResult(null)
    setGuess('')
    setError('')
  }

  function begin() {
    const checked = validateNames(
      settings.names.slice(0, settings.playerCount)
    )

    if (!checked.ok) {
      setError(checked.reason === 'duplicate' ? t.duplicate : t.empty)
      return
    }

    if (settings.mode === 'double' && settings.playerCount < 4) {
      setError(t.doubleCountError)
      return
    }

    if (impostorCount >= settings.playerCount) {
      setError(t.countError)
      return
    }

    const available = categories.filter(
      (item) =>
        item !== 'all' &&
        WORDS.some(
          (entry) =>
            entry.category === item && entry.difficulty === difficulty
        )
    )

    let chosen = settings.category

    if (settings.mode === 'mystery' || chosen === 'all') {
      if (!available.length) {
        setError(t.unavailable)
        return
      }
      chosen = available[randomInt(available.length)]
    }

    let history: string[] = []

    try {
      const saved = JSON.parse(
        localStorage.getItem('bluffly-word-history') || '{}'
      ) as Record<string, string[]>

      history = Array.isArray(saved[settings.language])
        ? saved[settings.language]
        : []
    } catch {
      // Ignore invalid or unavailable storage
    }

    const selected = chooseWord(chosen, difficulty, history)

    if (!selected) {
      setError(t.unavailable)
      return
    }

    try {
      const saved = JSON.parse(
        localStorage.getItem('bluffly-word-history') || '{}'
      ) as Record<string, string[]>

      localStorage.setItem(
        'bluffly-word-history',
        JSON.stringify({
          ...saved,
          [settings.language]: selected.history,
        })
      )
    } catch {
      // Ignore unavailable storage
    }

    const assigned = assignRoles(checked.names, impostorCount)

    resetGame()
    setPlayers(assigned)
    setWord(selected.word[settings.language])
    setCategory(chosen)
    setStartIndex(randomInt(assigned.length))
    setScreen('roles')
  }

  function nextRole() {
    if (roleIndex + 1 < players.length) {
      setRoleIndex(roleIndex + 1)
      setRoleVisible(false)
    } else {
      setRound(0)
      setTurn(0)
      setScreen('clues')
    }
  }

  function nextClue() {
    if (turn + 1 < players.length) {
      setTurn(turn + 1)
      return
    }

    if (round + 1 < actualRounds) {
      setRound(round + 1)
      setTurn(0)
      return
    }

    setVotes([])
    setVoterIndex(0)
    setEligible(null)
    setTarget('')
    setError('')
    setScreen('vote')
  }

  function resolve(ballot: Vote[]) {
    const leaders = voteLeaders(ballot)

    if (leaders.length > 1) {
      // Uusintaäänestys on mahdollinen vain, jos tasatuloksen ehdokkaista
      // vähintään yhtä voi äänestää joku muu jäljellä oleva pelaaja.
      const hasEligibleCandidate = leaders.some((id) =>
        remaining.some((player) => player.id !== id)
      )

      if (!hasEligibleCandidate) {
        setEligible(null)
        setVotes([])
        setVoterIndex(0)
        setTarget('')
        setError(t.noCandidate)
        return
      }

      setEligible(leaders)
      setVotes([])
      setVoterIndex(0)
      setTarget('')
      setError('')
      return
    }

    const eliminatedId = leaders[0]

    if (!eliminatedId) {
      setError(t.noCandidate)
      return
    }

    const nextEliminated = [...eliminated, eliminatedId]
    const nextBallots = [...ballots, ...ballot]

    setEliminated(nextEliminated)
    setBallots(nextBallots)
    setEligible(null)
    setVotes([])
    setVoterIndex(0)
    setTarget('')

    const totalImpostors = players.filter(
      (player) => player.impostor
    ).length

    const caughtCount = players.filter(
      (player) =>
        player.impostor && nextEliminated.includes(player.id)
    ).length

    const groupWon = settings.catchAll
      ? caughtCount === totalImpostors
      : caughtCount > 0

    const remainingAfterElimination = players.filter(
      (player) => !nextEliminated.includes(player.id)
    ).length

    // Jos ryhmällä ei ole enää vähintään kahta pelaajaa, se ei voi jatkaa
    // huijarien etsimistä.
    const groupCanStillWin = remainingAfterElimination > 1

    if (groupWon || !groupCanStillWin) {
      setResult({
        winner: groupWon ? 'group' : 'impostor',
        reason: 'vote',
        caughtIds: players
          .filter(
            (player) =>
              player.impostor && nextEliminated.includes(player.id)
          )
          .map((player) => player.id),
        votes: nextBallots,
      })
      setScreen('results')
      return
    }

    setScreen('vote')
  }

  function submitVote() {
    if (
      !currentVoter ||
      !target ||
      target === currentVoter.id ||
      !eligibleTargets.some((player) => player.id === target)
    ) {
      setError(t.self)
      return
    }

    const nextVotes = [
      ...votes,
      { voterId: currentVoter.id, targetId: target },
    ]

    setVotes(nextVotes)
    setTarget('')
    setError('')

    if (voterIndex + 1 < remaining.length) {
      setVoterIndex(voterIndex + 1)
    } else {
      resolve(nextVotes)
    }
  }

  function finishGuess() {
    if (!canGuess || !guess.trim()) return

    const correct = guessMatches(guess, word)

    setResult((previous) =>
      previous
        ? {
            ...previous,
            winner: correct ? 'impostor' : 'group',
            reason: correct ? 'correct-guess' : 'wrong-guess',
          }
        : previous
    )

    setGuess('')
  }

  function skipGuess() {
    setGuess('')
    setResult((previous) =>
      previous
        ? { ...previous, winner: 'group', reason: 'wrong-guess' }
        : previous
    )
  }

  function endGame() {
    if (
      screen !== 'home' &&
      screen !== 'setup' &&
      !window.confirm(t.confirm)
    ) {
      return
    }

    resetGame()
    setScreen('home')
  }

  const select = (
    id: string,
    label: string,
    value: string,
    options: { value: string; label: string }[],
    onChange: (value: string) => void,
    disabled = false
  ) => (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <select
        id={id}
        value={value}
        disabled={disabled}
        onChange={(event) => onChange(event.target.value)}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  )

  return (
    <main className="app-shell">
      <header className="topbar">
        <button type="button" className="brand" onClick={endGame}>
          <img src="/favicon/logo.webp" alt="" />
          <span>BLUFFLY</span>
        </button>

        <div className="language-switch" role="group" aria-label="Language">
          <button
            type="button"
            className={`language-option ${
              settings.language === 'fi' ? 'active' : ''
            }`}
            onClick={() => changeLanguage('fi')}
          >
            🇫🇮 FI
          </button>
          <button
            type="button"
            className={`language-option ${
              settings.language === 'en' ? 'active' : ''
            }`}
            onClick={() => changeLanguage('en')}
          >
            🇬🇧 EN
          </button>
        </div>
      </header>

      {screen === 'home' && (
        <section className="home-screen screen-enter">
          <div className="eyebrow">
            <span />
            BLUFFLY
          </div>

          <h1>
            {settings.language === 'fi' ? 'ÄLÄ LUOTA.' : 'TRUST NO ONE.'}
            <br />
            <span className="gradient-text">
              {settings.language === 'fi'
                ? 'LÖYDÄ HUIJARI.'
                : 'FIND THE IMPOSTOR.'}
            </span>
          </h1>

          <p className="intro">{t.intro}</p>

          <div className="panel home-panel">
            <div className="brand-symbol">◈</div>
            <div className="home-facts">
              3–20 ·{' '}
              {settings.language === 'fi'
                ? 'YKSI PUHELIN · EI KIRJAUTUMISTA'
                : 'ONE PHONE · NO SIGN-UP'}
            </div>
            <button
              type="button"
              className="primary-button"
              onClick={() => setScreen('setup')}
            >
              {t.play} →
            </button>
          </div>

          <div className="panel how-panel">
            <h2>
              {settings.language === 'fi' ? 'NÄIN PELATAAN' : 'HOW TO PLAY'}
            </h2>
            <p>{t.how}</p>
          </div>

          <footer className="site-footer">
            <div className="footer-socials">
              <a
                className="social-link"
                href="https://www.tiktok.com/@blufflylive"
                target="_blank"
                rel="noopener noreferrer"
              >
                TikTok
              </a>
              <a
                className="social-link"
                href="https://www.instagram.com/blufflylive/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Instagram
              </a>
            </div>
            <div className="footer-info">
              <span>© Bluffly · MIT</span>
              <a
                href="https://github.com/Kuutti-Nissinen/bluffly/"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </a>
            </div>
          </footer>
        </section>
      )}

      {screen === 'setup' && (
        <section className="content-screen screen-enter">
          <button
            type="button"
            className="back-button"
            onClick={() => setScreen('home')}
          >
            ← {t.back}
          </button>

          <h1 className="screen-title">{t.setup}</h1>

          <div className="panel setup-panel">
            <div className="field">
              <label>{t.players}</label>
              <div className="counter">
                <button
                  type="button"
                  disabled={settings.playerCount <= 3}
                  onClick={() => changeCount(settings.playerCount - 1)}
                >
                  −
                </button>
                <strong>{settings.playerCount}</strong>
                <button
                  type="button"
                  disabled={settings.playerCount >= 20}
                  onClick={() => changeCount(settings.playerCount + 1)}
                >
                  +
                </button>
              </div>
            </div>

            <div className="field">
              <label>{t.names}</label>
              <div className="name-list">
                {settings.names
                  .slice(0, settings.playerCount)
                  .map((name, index) => (
                    <input
                      key={index}
                      aria-label={`${t.names} ${index + 1}`}
                      maxLength={20}
                      value={name}
                      onChange={(event) => {
                        const names = [...settings.names]
                        names[index] = event.target.value
                        update({ names })
                      }}
                    />
                  ))}
              </div>
            </div>

            {select(
              'mode',
              t.mode,
              settings.mode,
              modes.map((mode) => ({
                value: mode,
                label:
                  mode === 'mystery'
                    ? t.mysteryMode
                    : mode === 'hard'
                      ? t.hard
                      : mode === 'double'
                        ? t.double
                        : mode === 'sudden'
                          ? t.sudden
                          : mode === 'extra'
                            ? t.extra
                            : mode === 'custom'
                              ? t.custom
                              : t.classic,
              })),
              (value) => update({ mode: value as GameMode })
            )}

            {select(
              'impostors',
              t.impostors,
              String(impostorCount),
              Array.from(
                { length: Math.min(6, settings.playerCount - 1) },
                (_, index) => ({
                  value: String(index + 1),
                  label: String(index + 1),
                })
              ),
              (value) => update({ impostorCount: Number(value) }),
              settings.mode === 'double'
            )}

            <section className="category-section">
              <div className="category-heading">
                <h2>{t.category}</h2>
              </div>
              <div className="category-grid">
                {categories.map((item) => (
                  <button
                    type="button"
                    key={item}
                    className={`category-card ${
                      settings.category === item ? 'selected' : ''
                    }`}
                    disabled={settings.mode === 'mystery'}
                    aria-pressed={settings.category === item}
                    onClick={() => update({ category: item })}
                  >
                    <span className="category-icon">
                      {item === 'all' ? '✨' : '◈'}
                    </span>
                    <span className="category-name">{labels[item]}</span>
                    {settings.category === item && (
                      <span className="category-check">✓</span>
                    )}
                  </button>
                ))}
              </div>
            </section>

            {select(
              'difficulty',
              t.difficulty,
              difficulty,
              [
                { value: 'easy', label: t.easy },
                { value: 'medium', label: t.medium },
                { value: 'hard', label: t.difficult },
              ],
              (value) => update({ difficulty: value as Difficulty }),
              settings.mode === 'hard'
            )}

            {select(
              'rounds',
              t.rounds,
              String(settings.rounds),
              [1, 2, 3].map((count) => ({
                value: String(count),
                label: String(count),
              })),
              (value) => update({ rounds: Number(value) }),
              settings.mode === 'hard' || settings.mode === 'sudden'
            )}

            {select(
              'voting',
              t.voting,
              settings.secretVoting ? 'secret' : 'open',
              [
                { value: 'secret', label: t.secret },
                { value: 'open', label: t.open },
              ],
              (value) =>
                update({ secretVoting: value === 'secret' })
            )}

            {select(
              'win',
              t.win,
              settings.catchAll ? 'all' : 'any',
              [
                { value: 'any', label: t.any },
                { value: 'all', label: t.all },
              ],
              (value) => update({ catchAll: value === 'all' })
            )}

            <label className="check-row">
              <input
                type="checkbox"
                checked={settings.finalGuess}
                onChange={(event) =>
                  update({ finalGuess: event.target.checked })
                }
              />
              <span>
                <strong>{t.guess}</strong>
              </span>
            </label>

            {error && (
              <p className="error-message" role="alert">
                {error}
              </p>
            )}

            <button
              type="button"
              className="primary-button"
              onClick={begin}
            >
              {t.start} →
            </button>
          </div>
        </section>
      )}

      {screen === 'roles' && players[roleIndex] && (
        <section className="content-screen screen-enter">
          <h1 className="screen-title">{t.pass}</h1>

          <div className="panel game-panel">
            <div className="card-kicker">
              {roleIndex + 1} / {players.length}
            </div>

            <div className="progress-track">
              {players.map((player, index) => (
                <span
                  key={player.id}
                  className={index <= roleIndex ? 'filled' : ''}
                />
              ))}
            </div>

            {!roleVisible ? (
              <>
                <div className="big-symbol">◉</div>
                <div className="player-name">{players[roleIndex].name}</div>
                <p>{t.privacy}</p>
                <button
                  type="button"
                  className="primary-button"
                  onClick={() => setRoleVisible(true)}
                >
                  {t.reveal}
                </button>
              </>
            ) : (
              <>
                <div
                  className={`role-reveal ${
                    players[roleIndex].impostor ? 'impostor-reveal' : ''
                  }`}
                >
                  <div className="role-emoji">
                    {players[roleIndex].impostor ? '🕵️' : '🔐'}
                  </div>

                  {players[roleIndex].impostor ? (
                    <>
                      <strong>{t.impostor}</strong>
                      <p>{t.noWord}</p>
                    </>
                  ) : (
                    <>
                      <span className="card-kicker">{t.word}</span>
                      <strong className="secret-word">{word}</strong>
                    </>
                  )}
                </div>

                <button
                  type="button"
                  className="primary-button"
                  onClick={nextRole}
                >
                  {t.hide} →
                </button>
              </>
            )}
          </div>
        </section>
      )}

      {screen === 'clues' && players.length > 0 && (
        <section className="content-screen screen-enter">
          <div className="eyebrow">
            <span />
            {round + 1} / {actualRounds}
          </div>

          <h1 className="screen-title">{t.clues}</h1>

          <div className="panel game-panel">
            <p>{t.instructions}</p>

            <span className="category-chip">
              {settings.mode === 'mystery' ? t.mystery : labels[category]}
            </span>

            <div className="turn-card">
              <span>{t.turn}</span>
              <strong>
                {players[(startIndex + turn) % players.length].name}
              </strong>
            </div>

            <div className="player-order">
              {players.map((_, index) => {
                const player = players[(startIndex + index) % players.length]

                return (
                  <div
                    key={player.id}
                    className={`player-row ${
                      turn === index ? 'is-current' : ''
                    }`}
                  >
                    <span className="player-number">{index + 1}</span>
                    <strong>{player.name}</strong>
                  </div>
                )
              })}
            </div>

            <button
              type="button"
              className="primary-button"
              onClick={nextClue}
            >
              {turn + 1 < players.length
                ? t.next
                : round + 1 < actualRounds
                  ? t.nextRound
                  : t.toVote}{' '}
              →
            </button>
          </div>
        </section>
      )}

      {screen === 'vote' && currentVoter && (
        <section className="content-screen screen-enter">
          <h1 className="screen-title">{t.vote}</h1>

          <div className="panel game-panel">
            {eligible && (
              <div className="tie-notice">
                <strong>{t.tie}</strong>
                <p>
                  {eligible
                    .map(
                      (id) =>
                        players.find((player) => player.id === id)?.name
                    )
                    .filter(Boolean)
                    .join(' · ')}
                </p>
              </div>
            )}

            <div className="vote-turn">
              <span>{t.pass}</span>
              <strong>{currentVoter.name}</strong>
              <small>
                {settings.secretVoting ? t.secretVote : t.openVote}
              </small>
            </div>

            <div className="field">
              <label htmlFor="target">{t.select}</label>
              <select
                id="target"
                value={target}
                onChange={(event) => setTarget(event.target.value)}
              >
                <option value="">{t.select}</option>
                {eligibleTargets.map((player) => (
                  <option key={player.id} value={player.id}>
                    {player.name}
                  </option>
                ))}
              </select>
            </div>

            <p className="storage-note">
              {t.remaining}: {votes.length}/{remaining.length}
            </p>

            {!settings.secretVoting && (
              <section className="open-vote-list" aria-live="polite">
                <h2>{t.voteTally}</h2>

                {votes.length === 0 ? (
                  <p>{t.noVotes}</p>
                ) : (
                  <>
                    <div className="open-vote-ballots">
                      {votes.map((vote, index) => {
                        const voterName = players.find(
                          (player) => player.id === vote.voterId
                        )?.name
                        const targetName = players.find(
                          (player) => player.id === vote.targetId
                        )?.name

                        return (
                          <div
                            className="player-row"
                            key={`${vote.voterId}-${index}`}
                          >
                            <strong>{voterName ?? '—'}</strong>
                            <span> → </span>
                            <strong>{targetName ?? '—'}</strong>
                          </div>
                        )
                      })}
                    </div>

                    <div className="open-vote-counts">
                      {remaining.map((player) => {
                        const count =
                          currentVoteCounts.get(player.id) ?? 0

                        return (
                          <div className="player-row" key={player.id}>
                            <strong>{player.name}</strong>
                            <span>
                              {count} {t.votes}
                            </span>
                          </div>
                        )
                      })}
                    </div>
                  </>
                )}
              </section>
            )}

            {error && (
              <p className="error-message" role="alert">
                {error}
              </p>
            )}

            <button
              type="button"
              className="primary-button"
              disabled={!target}
              onClick={submitVote}
            >
              {t.submit} →
            </button>
          </div>
        </section>
      )}

      {screen === 'results' && result && (
        <section className="content-screen screen-enter">
          <h1 className="screen-title">
            {result.winner === 'group' ? t.groupWins : t.impostorsWin}
          </h1>

          <div className="panel game-panel">
            {canGuess ? (
              <>
                <div className="big-symbol">🕵️</div>
                <h2>{t.lastGuess}</h2>
                <p>{caught.map((player) => player.name).join(', ')}</p>

                <div className="field">
                  <label htmlFor="guess">{t.guessLabel}</label>
                  <input
                    id="guess"
                    maxLength={80}
                    value={guess}
                    onChange={(event) => setGuess(event.target.value)}
                  />
                </div>

                <button
                  type="button"
                  className="primary-button"
                  disabled={!guess.trim()}
                  onClick={finishGuess}
                >
                  {t.lock}
                </button>

                <button
                  type="button"
                  className="secondary-button"
                  onClick={skipGuess}
                >
                  {t.skip}
                </button>
              </>
            ) : (
              <>
                <div className="big-symbol">
                  {result.winner === 'group' ? '✦' : '🕵️'}
                </div>

                {result.reason === 'correct-guess' && <p>{t.guessed}</p>}
                {result.reason === 'wrong-guess' && <p>{t.missed}</p>}

                <p>{t.secretWord}</p>
                <strong className="secret-word">{word}</strong>

                <div className="result-group">
                  <h2>{t.caught}</h2>
                  {caught.length ? (
                    caught.map((player) => (
                      <div
                        className="player-row impostor-row"
                        key={player.id}
                      >
                        <strong>{player.name}</strong>
                      </div>
                    ))
                  ) : (
                    <p>−</p>
                  )}
                </div>

                <div className="result-group">
                  <h2>{t.uncaught}</h2>
                  {uncaught.length ? (
                    uncaught.map((player) => (
                      <div className="player-row" key={player.id}>
                        <strong>{player.name}</strong>
                      </div>
                    ))
                  ) : (
                    <p>−</p>
                  )}
                </div>

                <div className="result-group">
                  <h2>{t.voting}</h2>
                  {[...voteCounts(result.votes)].map(([id, count]) => (
                    <div className="player-row" key={id}>
                      <strong>
                        {players.find((player) => player.id === id)?.name ??
                          '—'}
                      </strong>
                      <span>
                        {count} {t.votes}
                      </span>
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  className="primary-button"
                  onClick={() => {
                    resetGame()
                    setScreen('setup')
                  }}
                >
                  {t.again}
                </button>

                <button
                  type="button"
                  className="secondary-button"
                  onClick={() => {
                    resetGame()
                    setScreen('home')
                  }}
                >
                  {t.home}
                </button>
              </>
            )}
          </div>
        </section>
      )}
    </main>
  )
}
