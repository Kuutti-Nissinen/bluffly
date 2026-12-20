import { useMemo, useState } from 'react'
import {
  assignRoles,
  CATEGORY_LABELS,
  caughtImpostors,
  chooseWord,
  groupWins,
  guessMatches,
  randomInt,
  recommendedImpostors,
  validateNames,
  voteCounts,
  voteLeaders,
  WORDS,
  type Category,
  type Difficulty,
  type GameMode,
  type Language,
  type Player,
  type Vote
} from './game'

type Screen = 'home' | 'setup' | 'roles' | 'clues' | 'vote' | 'results'

type Outcome = {
  winner: 'group' | 'impostor'
  votes: Vote[]
  caughtIds: string[]
  reason: 'vote' | 'correct-guess' | 'wrong-guess'
}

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

const translations = {
  en: {
    language: 'Language',
    homeEyebrow: 'A SOCIAL DEDUCTION PARTY GAME',
    homeTitle: 'TRUST NO ONE.',
    homeAccent: 'FIND THE IMPOSTOR.',
    homeIntro:
      'Everyone knows the secret word — except the impostor. Give clues, read the room, and catch the bluff.',
    play: 'START PLAYING',
    facts: '3–20 PLAYERS · ONE SHARED DEVICE · NO ACCOUNT NEEDED',
    how: 'HOW TO PLAY',
    step1: 'Pass the device around. Everyone secretly checks their role.',
    step2: 'Take turns giving one clue. The impostor tries to blend in.',
    step3: 'Vote for the suspected impostor and reveal the truth.',
    setup: 'GAME SETUP',
    back: '← BACK',
    players: 'PLAYERS',
    names: 'PLAYER NAMES',
    add: 'Add player',
    remove: 'Remove player',
    impostors: 'IMPOSTORS',
    category: 'CHOOSE A WORD CATEGORY',
    categoryHint:
      'Choose a category. Word counts are hidden to keep the game a surprise.',
    allCategories: 'Surprise me',
    difficulty: 'DIFFICULTY',
    easy: 'Easy',
    medium: 'Medium',
    hard: 'Hard',
    rounds: 'CLUE ROUNDS',
    roundsHelp: 'Every player gives one spoken clue per round.',
    mode: 'GAME MODE',
    classic: 'Classic',
    classicHelp: 'The standard Bluffly game.',
    double: 'Double Impostor',
    doubleHelp: 'Two impostors try to blend in.',
    hardMode: 'Hard Mode',
    hardHelp: 'Use challenging words and play one clue round.',
    sudden: 'Sudden Death',
    suddenHelp: 'Only one clue round before the vote.',
    mystery: 'Mystery Category',
    mysteryHelp: 'The category stays secret until the game ends.',
    extra: 'Extra Clue Round',
    extraHelp: 'Play one more clue round than selected.',
    custom: 'Custom Rules',
    customHelp: 'Choose your own category, difficulty, and rules.',
    voting: 'VOTING',
    secret: 'Secret votes',
    open: 'Open votes',
    secretHelp: 'Votes stay hidden until everyone has voted.',
    openHelp: 'Votes are shown as they are submitted.',
    winRule: 'WIN CONDITION',
    catchAny: 'Catching any impostor is enough',
    catchAll: 'Catch all impostors to win',
    finalGuess: 'FINAL IMPOSTOR GUESS',
    guessHelp: 'A caught impostor can try to guess the secret word.',
    start: 'DEAL THE ROLES →',
    emptyName: 'Please enter a name for every player.',
    duplicateName: 'Player names must be unique.',
    roleDistribution: 'PRIVATE ROLE DISTRIBUTION',
    pass: 'PASS THE DEVICE',
    player: 'PLAYER',
    handTo: 'Hand the device to',
    private: 'Make sure nobody else can see the screen.',
    ready: 'I’M READY — REVEAL MY ROLE',
    yourRole: 'YOUR SECRET ROLE',
    secretWord: 'YOUR SECRET WORD',
    remember: 'Remember the word. Keep it secret.',
    impostor: 'YOU ARE THE IMPOSTOR',
    noWord: 'You do not know the secret word.',
    impostorTip: 'Listen carefully, blend in, and avoid giving yourself away.',
    hidePass: 'HIDE ROLE & PASS DEVICE →',
    startClues: 'START CLUES →',
    keepSecret: 'KEEP YOUR ROLE SECRET',
    round: 'ROUND',
    clueTitle: 'TIME FOR CLUES',
    clueInstructions:
      'Go around the group. Say one clue connected to the secret word. Do not say the word itself.',
    starting: 'Starting player',
    turn: 'YOUR TURN',
    next: 'NEXT PLAYER →',
    nextRound: 'NEXT ROUND →',
    goVote: 'GO TO THE VOTE →',
    vote: 'FINAL VOTE',
    voteTitle: 'WHO IS THE IMPOSTOR?',
    voteInstructions:
      'Each player chooses one person they suspect. The answer stays hidden until voting is complete.',
    voter: 'VOTING PLAYER',
    passTo: 'Pass the device to',
    select: 'Choose a player',
    submit: 'SUBMIT VOTE',
    revealVotes: 'REVEAL VOTES →',
    remaining: 'VOTES REMAINING',
    votesHidden: 'Votes stay hidden until everyone has voted.',
    tie: 'IT’S A TIE',
    tieHelp: 'Vote again among the tied players only.',
    revote: 'REVOTE →',
    results: 'GAME RESULTS',
    groupWins: 'THE GROUP WINS',
    impostorsWin: 'THE IMPOSTOR WINS',
    wordWas: 'The secret word was',
    caught: 'CAUGHT IMPOSTORS',
    uncaught: 'IMPOSTORS NOT CAUGHT',
    guessTitle: 'ONE LAST GUESS',
    guessPass: 'Pass the device to an identified impostor.',
    guessLabel: 'Enter your guess',
    lockGuess: 'LOCK IN GUESS',
    correct: 'The impostor guessed the word. The impostor wins!',
    wrong: 'Wrong guess. The group wins!',
    again: 'PLAY AGAIN ↻',
    home: 'BACK TO HOME',
    saved: 'Preferences are saved on this device.',
    unavailable: 'No words match this category and difficulty.',
    selfVote: 'You cannot vote for yourself.',
    footer: 'Made for friends. Built for a little mystery.',
    footerCredit: 'Free and open-source · MIT License',
    footerAuthor: '· Made by Kuutti Nissinen',
    github: 'GitHub repository',
    categoryHidden: 'Mystery category',
    categoryLabel: 'CATEGORY'
  },
  fi: {
    language: 'Kieli',
    homeEyebrow: 'SEURAPELI, JOSSA SELVITETÄÄN HUJARI',
    homeTitle: 'ÄLÄ LUOTA.',
    homeAccent: 'LÖYDÄ HUJARI.',
    homeIntro:
      'Kaikki tietävät salaisen sanan — paitsi huijari. Antakaa vihjeitä, lukekaa tilannetta ja paljastakaa bluffi.',
    play: 'ALOITA PELI',
    facts: '3–20 PELAAJAA · YKSI YHTEINEN LAITE · EI TILIÄ',
    how: 'NÄIN PELATAAN',
    step1: 'Kierrättäkää laitetta. Jokainen tarkistaa oman roolinsa salassa.',
    step2: 'Antakaa vuorotellen yksi vihje. Huijari yrittää sulautua joukkoon.',
    step3: 'Äänestäkää epäiltyä huijaria ja paljastakaa totuus.',
    setup: 'PELIASETUKSET',
    back: '← TAKAISIN',
    players: 'PELAAJAMÄÄRÄ',
    names: 'PELAAJIEN NIMET',
    add: 'Lisää pelaaja',
    remove: 'Vähennä pelaajaa',
    impostors: 'HUJAREITA',
    category: 'VALITSE SANAKATEGORIA',
    categoryHint:
      'Valitse kategoria. Sanamäärät on piilotettu yllätyksen säilyttämiseksi.',
    allCategories: 'Yllätä minut',
    difficulty: 'VAIKEUSTASO',
    easy: 'Helppo',
    medium: 'Keskitaso',
    hard: 'Vaikea',
    rounds: 'VIHJEKIERROKSET',
    roundsHelp: 'Jokainen antaa yhden ääneen sanotun vihjeen kierroksella.',
    mode: 'PELIMUOTO',
    classic: 'Klassinen',
    classicHelp: 'Tavallinen Bluffly-peli.',
    double: 'Kaksoishuijari',
    doubleHelp: 'Kaksi huijaria yrittää sulautua joukkoon.',
    hardMode: 'Vaikea',
    hardHelp: 'Käytä haastavia sanoja ja pelaa yksi vihjekierros.',
    sudden: 'Äkkikuolema',
    suddenHelp: 'Vain yksi vihjekierros ennen äänestystä.',
    mystery: 'Salainen kategoria',
    mysteryHelp: 'Kategoria pysyy salassa pelin loppuun asti.',
    extra: 'Lisäkierros',
    extraHelp: 'Pelaa yksi vihjekierros valitsemaasi enemmän.',
    custom: 'Omat säännöt',
    customHelp: 'Valitse kategoria, vaikeustaso ja säännöt itse.',
    voting: 'ÄÄNESTYS',
    secret: 'Salaiset äänet',
    open: 'Avoin äänestys',
    secretHelp: 'Äänet pysyvät piilossa, kunnes kaikki ovat äänestäneet.',
    openHelp: 'Äänet näytetään sitä mukaa kuin ne annetaan.',
    winRule: 'VOITTOEHTO',
    catchAny: 'Yhdenkin huijarin kiinni saaminen riittää',
    catchAll: 'Kaikki huijarit pitää saada kiinni',
    finalGuess: 'HUJARIN VIIMEINEN ARVAUS',
    guessHelp: 'Kiinni jäänyt huijari voi yrittää arvata salaisen sanan.',
    start: 'JAA ROOLIT →',
    emptyName: 'Anna nimi jokaiselle pelaajalle.',
    duplicateName: 'Pelaajien nimien pitää olla yksilöllisiä.',
    roleDistribution: 'SALAISTEN ROOLIEN JAKO',
    pass: 'ANNA LAITE ETEENPÄIN',
    player: 'PELAAJA',
    handTo: 'Anna laite pelaajalle',
    private: 'Varmista, ettei kukaan muu näe näyttöä.',
    ready: 'OLEN VALMIS — NÄYTÄ ROOLINI',
    yourRole: 'SALAINEN ROOLISI',
    secretWord: 'SALAINEN SANA',
    remember: 'Muista sana. Pidä se salassa.',
    impostor: 'OLET HUJARI',
    noWord: 'Et tiedä salaista sanaa.',
    impostorTip: 'Kuuntele tarkasti, sulautu joukkoon äläkä paljasta itseäsi.',
    hidePass: 'PIILOTA ROOLI JA ANNA LAITE →',
    startClues: 'ALOITA VIHJEET →',
    keepSecret: 'PIDÄ ROOLISI SALASSA',
    round: 'KIERROS',
    clueTitle: 'VIHJEIDEN AIKA',
    clueInstructions:
      'Kiertäkää ryhmässä. Sanokaa yksi salaiseen sanaan liittyvä vihje. Itse sanaa ei saa sanoa.',
    starting: 'Aloittaja',
    turn: 'VUOROSSA',
    next: 'SEURAAVA PELAAJA →',
    nextRound: 'SEURAAVA KIERROS →',
    goVote: 'SIIRRY ÄÄNESTYKSEEN →',
    vote: 'LOPPUÄÄNESTYS',
    voteTitle: 'KUKA ON HUJARI?',
    voteInstructions:
      'Jokainen valitsee yhden epäillyn. Oikeaa vastausta ei paljasteta ennen äänestyksen päättymistä.',
    voter: 'ÄÄNESTÄJÄ',
    passTo: 'Anna laite pelaajalle',
    select: 'Valitse pelaaja',
    submit: 'ANNA ÄÄNI',
    revealVotes: 'PALJASTA ÄÄNET →',
    remaining: 'ÄÄNIÄ JÄLJELLÄ',
    votesHidden: 'Äänet pysyvät piilossa, kunnes kaikki ovat äänestäneet.',
    tie: 'TULI TASATILANNE',
    tieHelp: 'Äänestäkää uudelleen vain tasatuloksessa olevia pelaajia.',
    revote: 'UUSINTAÄÄNESTYS →',
    results: 'PELIN TULOS',
    groupWins: 'RYHMÄ VOITTAA',
    impostorsWin: 'HUJARI VOITTAA',
    wordWas: 'Salainen sana oli',
    caught: 'KIINNI JÄÄNEET HUJARIT',
    uncaught: 'TUNNISTAMATTOMAT HUJARIT',
    guessTitle: 'VIELÄ YKSI ARVAUS',
    guessPass: 'Anna laite tunnistetulle huijarille.',
    guessLabel: 'Kirjoita arvaus',
    lockGuess: 'LUKITSE ARVAUS',
    correct: 'Huijari arvasi sanan oikein ja voittaa!',
    wrong: 'Arvaus meni väärin. Ryhmä voittaa!',
    again: 'PELAA UUDELLEEN ↻',
    home: 'TAKAISIN ALKUUN',
    saved: 'Asetukset tallennetaan tälle laitteelle.',
    unavailable: 'Tälle kategorialle ja vaikeustasolle ei löytynyt sanoja.',
    selfVote: 'Et voi äänestää itseäsi.',
    footer: 'Tehty ystäville. Pientä mysteeriä varten.',
    footerCredit: 'Ilmainen ja avoimen lähdekoodin projekti · MIT-lisenssi',
    footerAuthor: 'Tekijä: Kuutti Nissinen',
    github: 'GitHub-repositorio',
    categoryHidden: 'Salainen kategoria',
    categoryLabel: 'KATEGORIA'
  }
} as const

const categoryIcons: Record<Category, string> = {
  all: '✨',
  animals: '🐾',
  food: '🍕',
  places: '📍',
  objects: '🎒',
  nature: '🌿',
  technology: '⚡',
  sports: '🏆',
  entertainment: '🎭',
  travel: '✈️',
  science: '🔬'
}

const categories = Object.keys(CATEGORY_LABELS.en) as Category[]

function detectLanguage(): Language {
  try {
    const stored = localStorage.getItem('bluffly-language')
    if (stored === 'fi' || stored === 'en') return stored
  } catch {
    // Use browser language if storage is unavailable.
  }

  return navigator.language?.toLowerCase().startsWith('fi') ? 'fi' : 'en'
}

function defaults(): Settings {
  return {
    language: detectLanguage(),
    playerCount: 5,
    names: Array.from({ length: 20 }, (_, index) => `Player ${index + 1}`),
    impostorCount: 1,
    category: 'all',
    difficulty: 'easy',
    rounds: 1,
    mode: 'classic',
    secretVoting: true,
    catchAll: false,
    finalGuess: true
  }
}

function loadSettings(): Settings {
  const fallback = defaults()

  try {
    const raw = localStorage.getItem('bluffly-settings')
    if (!raw) return fallback

    const saved = JSON.parse(raw) as Partial<Settings>
    const count = Math.max(3, Math.min(20, Number(saved.playerCount) || 5))

    const names = Array.from({ length: 20 }, (_, index) => {
      const savedName = Array.isArray(saved.names)
        ? saved.names[index]
        : undefined

      return typeof savedName === 'string'
        ? savedName.slice(0, 20)
        : `Player ${index + 1}`
    })

    const savedImpostorCount = Number(saved.impostorCount)
    const impostorCount = Number.isFinite(savedImpostorCount)
      ? Math.max(1, Math.min(count - 1, savedImpostorCount))
      : recommendedImpostors(count)

    return {
      ...fallback,
      ...saved,
      language:
        saved.language === 'fi' || saved.language === 'en'
          ? saved.language
          : fallback.language,
      playerCount: count,
      names,
      impostorCount,
      rounds: Math.max(1, Math.min(3, Number(saved.rounds) || 1))
    }
  } catch {
    return fallback
  }
}

function historyFor(language: Language): string[] {
  try {
    const value = JSON.parse(
      localStorage.getItem('bluffly-word-history') || '{}'
    ) as Record<string, unknown>

    const history = value[language]

    return Array.isArray(history)
      ? history.filter((item): item is string => typeof item === 'string')
      : []
  } catch {
    return []
  }
}

export default function App() {
  const [settings, setSettings] = useState<Settings>(loadSettings)
  const [screen, setScreen] = useState<Screen>('home')
  const [players, setPlayers] = useState<Player[]>([])
  const [word, setWord] = useState('')
  const [secretCategory, setSecretCategory] = useState<Category>('all')
  const [startingIndex, setStartingIndex] = useState(0)
  const [roleIndex, setRoleIndex] = useState(0)
  const [roleVisible, setRoleVisible] = useState(false)
  const [roundIndex, setRoundIndex] = useState(0)
  const [turnIndex, setTurnIndex] = useState(0)
  const [votes, setVotes] = useState<Vote[]>([])
  const [voterIndex, setVoterIndex] = useState(0)
  const [voteTarget, setVoteTarget] = useState('')
  const [revoteIds, setRevoteIds] = useState<string[] | null>(null)
  const [outcome, setOutcome] = useState<Outcome | null>(null)
  const [guessInput, setGuessInput] = useState('')
  const [guessPlayerId, setGuessPlayerId] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const t = translations[settings.language]
  const labels = CATEGORY_LABELS[settings.language]
  const currentRole = players[roleIndex]
  const currentVoter = players[voterIndex]

  const actualRounds = useMemo(() => {
    if (settings.mode === 'hard' || settings.mode === 'sudden') return 1
    if (settings.mode === 'extra') return Math.min(4, settings.rounds + 1)
    return settings.rounds
  }, [settings.mode, settings.rounds])

  const actualDifficulty: Difficulty =
    settings.mode === 'hard' ? 'hard' : settings.difficulty

  function updateSettings(update: Partial<Settings>) {
    setSettings(previous => {
      const next = { ...previous, ...update }

      try {
        localStorage.setItem('bluffly-settings', JSON.stringify(next))
      } catch {
        // Keep settings active for this session.
      }

      return next
    })

    setError('')
  }

  function changeLanguage(language: Language) {
    try {
      localStorage.setItem('bluffly-language', language)
    } catch {
      // Language still changes for this session.
    }

    updateSettings({ language })
  }

  function setCount(nextCount: number) {
    const playerCount = Math.max(3, Math.min(20, nextCount))
    const recommended = recommendedImpostors(playerCount)

    updateSettings({
      playerCount,
      impostorCount: Math.max(
        1,
        Math.min(
          playerCount - 1,
          Math.max(settings.impostorCount, recommended)
        )
      )
    })
  }

  function setName(index: number, name: string) {
    const names = [...settings.names]
    names[index] = name.slice(0, 20)
    updateSettings({ names })
  }

  function startGame() {
    if (busy) return

    const validation = validateNames(
      settings.names.slice(0, settings.playerCount)
    )

    if (!validation.ok) {
      setError(validation.reason === 'empty' ? t.emptyName : t.duplicateName)
      return
    }

    setBusy(true)

    let category = settings.category

    if (settings.mode === 'mystery' || category === 'all') {
      const availableCategories = categories.filter(
        categoryItem =>
          categoryItem !== 'all' &&
          WORDS.some(
            item =>
              item.category === categoryItem &&
              item.difficulty === actualDifficulty
          )
      )

      if (availableCategories.length === 0) {
        setError(t.unavailable)
        setBusy(false)
        return
      }

      category = availableCategories[randomInt(availableCategories.length)]
    }

    const selection = chooseWord(
      category,
      actualDifficulty,
      historyFor(settings.language)
    )

    if (!selection) {
      setError(t.unavailable)
      setBusy(false)
      return
    }

    try {
      const stored = JSON.parse(
        localStorage.getItem('bluffly-word-history') || '{}'
      ) as Record<string, unknown>

      localStorage.setItem(
        'bluffly-word-history',
        JSON.stringify({
          ...stored,
          [settings.language]: selection.history
        })
      )
    } catch {
      // The game works without saved word history.
    }

    const impostorCount =
      settings.mode === 'double'
        ? Math.min(2, settings.playerCount - 1)
        : Math.min(settings.impostorCount, settings.playerCount - 1)

    const assigned = assignRoles(validation.names, impostorCount)

    setPlayers(assigned)
    setWord(selection.word[settings.language])
    setSecretCategory(category)
    setStartingIndex(randomInt(assigned.length))
    setRoleIndex(0)
    setRoleVisible(false)
    setRoundIndex(0)
    setTurnIndex(0)
    setVotes([])
    setVoterIndex(0)
    setVoteTarget('')
    setRevoteIds(null)
    setOutcome(null)
    setGuessInput('')
    setGuessPlayerId('')
    setError('')
    setScreen('roles')
    setBusy(false)
  }

  function passRole() {
    if (!roleVisible) return

    if (roleIndex + 1 < players.length) {
      setRoleIndex(index => index + 1)
      setRoleVisible(false)
    } else {
      setRoundIndex(0)
      setTurnIndex(0)
      setScreen('clues')
    }
  }

  function nextClueTurn() {
    if (turnIndex + 1 < players.length) {
      setTurnIndex(index => index + 1)
    } else if (roundIndex + 1 < actualRounds) {
      setRoundIndex(index => index + 1)
      setTurnIndex(0)
    } else {
      setVotes([])
      setVoterIndex(0)
      setVoteTarget('')
      setRevoteIds(null)
      setScreen('vote')
    }
  }

  function finishVoting(finalVotes: Vote[]) {
    const leaders = voteLeaders(finalVotes)

    if (leaders.length > 1 && revoteIds === null) {
      setRevoteIds(leaders)
      setVotes([])
      setVoterIndex(0)
      setVoteTarget('')
      return
    }

    const caughtIds = caughtImpostors(finalVotes, players)
    const groupWon = groupWins(finalVotes, players, settings.catchAll)

    const result: Outcome = {
      winner: groupWon ? 'group' : 'impostor',
      votes: finalVotes,
      caughtIds,
      reason: 'vote'
    }

    setOutcome(result)

    if (groupWon && settings.finalGuess) {
      const firstCaught = players.find(player => caughtIds.includes(player.id))
      if (firstCaught) setGuessPlayerId(firstCaught.id)
    }

    setScreen('results')
  }

  function submitVote() {
    if (!currentVoter || !voteTarget) return

    if (voteTarget === currentVoter.id) {
      setError(t.selfVote)
      return
    }

    if (revoteIds && !revoteIds.includes(voteTarget)) return

    const nextVotes = [
      ...votes,
      { voterId: currentVoter.id, targetId: voteTarget }
    ]

    setVotes(nextVotes)
    setVoteTarget('')
    setError('')

    if (voterIndex + 1 < players.length) {
      setVoterIndex(index => index + 1)
    } else {
      finishVoting(nextVotes)
    }
  }

  function submitGuess() {
    if (!outcome || !guessInput.trim()) return

    const correct = guessMatches(guessInput, word)

    setOutcome({
      ...outcome,
      winner: correct ? 'impostor' : 'group',
      reason: correct ? 'correct-guess' : 'wrong-guess'
    })

    setGuessInput('')
  }

  function playAgain() {
    setPlayers([])
    setWord('')
    setVotes([])
    setOutcome(null)
    setError('')
    setScreen('setup')
  }

  const cluePlayerIndex =
    players.length > 0
      ? (startingIndex + turnIndex) % players.length
      : 0

  const caughtPlayers = outcome
    ? players.filter(player => outcome.caughtIds.includes(player.id))
    : []

  const uncaughtPlayers = outcome
    ? players.filter(
        player => player.impostor && !outcome.caughtIds.includes(player.id)
      )
    : []

  return (
    <main className="app-shell">
      <header className="topbar">
        <button
          className="brand"
          type="button"
          onClick={() => setScreen('home')}
        >
          <img src="/favicon/logo.webp" alt="" />
          <span>BLUFFLY</span>
        </button>

        <div className="language-control">
          <span className="language-caption">{t.language}</span>
          <div
            className="language-switch"
            role="group"
            aria-label={t.language}
          >
            <button
              type="button"
              className={
                settings.language === 'en'
                  ? 'language-option active'
                  : 'language-option'
              }
              aria-pressed={settings.language === 'en'}
              onClick={() => changeLanguage('en')}
            >
              <span className="flag" aria-hidden="true">
                🇬🇧
              </span>
              <span>EN</span>
            </button>

            <button
              type="button"
              className={
                settings.language === 'fi'
                  ? 'language-option active'
                  : 'language-option'
              }
              aria-pressed={settings.language === 'fi'}
              onClick={() => changeLanguage('fi')}
            >
              <span className="flag" aria-hidden="true">
                🇫🇮
              </span>
              <span>FI</span>
            </button>
          </div>
        </div>
      </header>

      {screen === 'home' && (
        <section className="home-screen screen-enter">
          <div className="eyebrow">
            <span />
            {t.homeEyebrow}
          </div>

          <h1>
            {t.homeTitle}
            <br />
            <span className="gradient-text">{t.homeAccent}</span>
          </h1>

          <p className="intro">{t.homeIntro}</p>

          <div className="panel home-panel">
            <div className="brand-symbol" aria-hidden="true">
              ◈
            </div>
            <div className="home-facts">{t.facts}</div>

            <button
              className="primary-button"
              type="button"
              onClick={() => setScreen('setup')}
            >
              {t.play}
              <span aria-hidden="true">→</span>
            </button>
          </div>

          <div className="panel how-panel">
            <h2>{t.how}</h2>
            <ol>
              <li>{t.step1}</li>
              <li>{t.step2}</li>
              <li>{t.step3}</li>
            </ol>
          </div>

          <footer className="site-footer">
            <div className="footer-socials" aria-label="Bluffly social media">
              <a
                className="social-link"
                href="https://www.tiktok.com/@blufflylive"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Bluffly TikTokissa"
              >
                <svg
                  className="social-icon tiktok-icon"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M19.6 6.2a6.7 6.7 0 0 1-4-4.1V2h-4.2v13.8a2.9 2.9 0 1 1-2.9-2.9c.4 0 .8.1 1.1.2V8.8a7.2 7.2 0 1 0 6 7.1V9a10.8 10.8 0 0 0 4 1V6.2Z" />
                </svg>
                <span>@blufflylive</span>
              </a>

              <a
                className="social-link"
                href="https://www.instagram.com/blufflylive/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Bluffly Instagramissa"
              >
                <svg
                  className="social-icon instagram-icon"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle className="instagram-dot" cx="17.5" cy="6.7" r="1" />
                </svg>
                <span>@blufflylive</span>
              </a>
            </div>

            <div className="footer-info">
              <span>{t.footerCredit}</span>
              <span>{t.footerAuthor}</span>
              <a
                href="https://github.com/Kuutti-Nissinen/bluffly/"
                target="_blank"
                rel="noopener noreferrer"
              >
                {t.github}
              </a>
            </div>
          </footer>
        </section>
      )}

      {screen === 'setup' && (
        <section className="content-screen screen-enter">
          <button
            className="back-button"
            type="button"
            onClick={() => setScreen('home')}
          >
            {t.back}
          </button>

          <div className="eyebrow">
            <span />
            {t.setup}
          </div>
          <h1 className="screen-title">{t.setup}</h1>

          <div className="panel setup-panel">
            <div className="field">
              <label>{t.players}</label>
              <div className="counter">
                <button
                  type="button"
                  aria-label={t.remove}
                  disabled={settings.playerCount <= 3}
                  onClick={() => setCount(settings.playerCount - 1)}
                >
                  −
                </button>
                <strong>{settings.playerCount}</strong>
                <button
                  type="button"
                  aria-label={t.add}
                  disabled={settings.playerCount >= 20}
                  onClick={() => setCount(settings.playerCount + 1)}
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
                      value={name}
                      maxLength={20}
                      aria-label={`${t.names} ${index + 1}`}
                      onChange={event => setName(index, event.target.value)}
                    />
                  ))}
              </div>
            </div>

            <div className="field">
              <label htmlFor="mode">{t.mode}</label>
              <select
                id="mode"
                value={settings.mode}
                onChange={event =>
                  updateSettings({ mode: event.target.value as GameMode })
                }
              >
                <option value="classic">{t.classic}</option>
                <option value="double">{t.double}</option>
                <option value="hard">{t.hardMode}</option>
                <option value="sudden">{t.sudden}</option>
                <option value="mystery">{t.mystery}</option>
                <option value="extra">{t.extra}</option>
                <option value="custom">{t.custom}</option>
              </select>
              <small>{t[`${settings.mode}Help`]}</small>
            </div>

            <div className="field">
              <label htmlFor="impostors">{t.impostors}</label>
              <select
                id="impostors"
                value={settings.mode === 'double' ? 2 : settings.impostorCount}
                disabled={settings.mode === 'double'}
                onChange={event =>
                  updateSettings({ impostorCount: Number(event.target.value) })
                }
              >
                {Array.from(
                  { length: Math.min(6, settings.playerCount - 1) },
                  (_, index) => index + 1
                ).map(count => (
                  <option value={count} key={count}>
                    {count}{' '}
                    {settings.language === 'fi'
                      ? count === 1
                        ? 'huijari'
                        : 'huijaria'
                      : count === 1
                        ? 'impostor'
                        : 'impostors'}
                  </option>
                ))}
              </select>

              <small>
                {settings.language === 'fi'
                  ? `Suositus ${recommendedImpostors(settings.playerCount)} huijaria tämän kokoiselle ryhmälle.`
                  : `Recommended for this group: ${recommendedImpostors(settings.playerCount)} impostor(s).`}
              </small>
            </div>

            <section
              className="category-section"
              aria-labelledby="category-title"
            >
              <div className="category-heading">
                <div>
                  <h2 id="category-title">{t.category}</h2>
                  <p>{t.categoryHint}</p>
                </div>
              </div>

              <div className="category-grid">
                {categories.map(category => (
                  <button
                    key={category}
                    type="button"
                    className={`category-card ${
                      settings.category === category ? 'selected' : ''
                    }`}
                    aria-pressed={settings.category === category}
                    disabled={settings.mode === 'mystery'}
                    onClick={() => updateSettings({ category })}
                  >
                    <span className="category-icon" aria-hidden="true">
                      {categoryIcons[category]}
                    </span>
                    <span className="category-name">
                      {category === 'all'
                        ? t.allCategories
                        : labels[category]}
                    </span>
                    {settings.category === category && (
                      <span className="category-check" aria-hidden="true">
                        ✓
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </section>

            <div className="field">
              <label htmlFor="difficulty">{t.difficulty}</label>
              <select
                id="difficulty"
                value={settings.difficulty}
                disabled={settings.mode === 'hard'}
                onChange={event =>
                  updateSettings({
                    difficulty: event.target.value as Difficulty
                  })
                }
              >
                <option value="easy">{t.easy}</option>
                <option value="medium">{t.medium}</option>
                <option value="hard">{t.hard}</option>
              </select>
            </div>

            <div className="field">
              <label htmlFor="rounds">{t.rounds}</label>
              <select
                id="rounds"
                value={settings.rounds}
                disabled={
                  settings.mode === 'hard' || settings.mode === 'sudden'
                }
                onChange={event =>
                  updateSettings({ rounds: Number(event.target.value) })
                }
              >
                {[1, 2, 3].map(round => (
                  <option value={round} key={round}>
                    {round}
                  </option>
                ))}
              </select>
              <small>{t.roundsHelp}</small>
            </div>

            <div className="field">
              <label htmlFor="voting">{t.voting}</label>
              <select
                id="voting"
                value={settings.secretVoting ? 'secret' : 'open'}
                onChange={event =>
                  updateSettings({
                    secretVoting: event.target.value === 'secret'
                  })
                }
              >
                <option value="secret">{t.secret}</option>
                <option value="open">{t.open}</option>
              </select>
              <small>
                {settings.secretVoting ? t.secretHelp : t.openHelp}
              </small>
            </div>

            <div className="field">
              <label htmlFor="win-rule">{t.winRule}</label>
              <select
                id="win-rule"
                value={settings.catchAll ? 'all' : 'any'}
                onChange={event =>
                  updateSettings({ catchAll: event.target.value === 'all' })
                }
              >
                <option value="any">{t.catchAny}</option>
                <option value="all">{t.catchAll}</option>
              </select>
            </div>

            <label className="check-row">
              <input
                type="checkbox"
                checked={settings.finalGuess}
                onChange={event =>
                  updateSettings({ finalGuess: event.target.checked })
                }
              />
              <span>
                <strong>{t.finalGuess}</strong>
                <small>{t.guessHelp}</small>
              </span>
            </label>

            {error && (
              <p className="error-message" role="alert">
                {error}
              </p>
            )}

            <button
              className="primary-button"
              type="button"
              disabled={busy}
              onClick={startGame}
            >
              {busy ? '…' : t.start}
            </button>

            <p className="storage-note">{t.saved}</p>
          </div>
        </section>
      )}

      {screen === 'roles' && currentRole && (
        <section className="content-screen screen-enter">
          <div className="eyebrow">
            <span />
            {t.roleDistribution}
          </div>
          <h1 className="screen-title">{t.pass}</h1>

          <div className="panel game-panel">
            <div className="card-kicker">
              {t.player} {roleIndex + 1} / {players.length}
            </div>

            <div className="progress-track">
              {players.map((player, index) => (
                <span
                  className={index <= roleIndex ? 'filled' : ''}
                  key={player.id}
                />
              ))}
            </div>

            {!roleVisible ? (
              <>
                <div className="big-symbol" aria-hidden="true">
                  ◉
                </div>
                <h2>{t.handTo}</h2>
                <div className="player-name">{currentRole.name}</div>
                <p>{t.private}</p>
                <button
                  className="primary-button"
                  type="button"
                  onClick={() => setRoleVisible(true)}
                >
                  {t.ready}
                </button>
              </>
            ) : (
              <>
                <h2>{t.yourRole}</h2>
                <div
                  className={`role-reveal ${
                    currentRole.impostor ? 'impostor-reveal' : ''
                  }`}
                >
                  <div className="role-emoji" aria-hidden="true">
                    {currentRole.impostor ? '🕵️' : '🔐'}
                  </div>

                  {currentRole.impostor ? (
                    <>
                      <strong>{t.impostor}</strong>
                      <p>{t.noWord}</p>
                      <small>{t.impostorTip}</small>
                    </>
                  ) : (
                    <>
                      <span className="card-kicker">{t.secretWord}</span>
                      <strong className="secret-word">{word}</strong>
                      <p>{t.remember}</p>
                    </>
                  )}
                </div>

                <button
                  className="primary-button"
                  type="button"
                  onClick={passRole}
                >
                  {roleIndex + 1 === players.length
                    ? t.startClues
                    : t.hidePass}
                </button>
              </>
            )}

            <div className="privacy-note">{t.keepSecret}</div>
          </div>
        </section>
      )}

      {screen === 'clues' && players.length > 0 && (
        <section className="content-screen screen-enter">
          <div className="eyebrow">
            <span />
            {t.round} {roundIndex + 1} / {actualRounds}
          </div>
          <h1 className="screen-title">{t.clueTitle}</h1>

          <div className="panel game-panel">
            <div className="big-symbol" aria-hidden="true">
              ✦
            </div>
            <p>{t.clueInstructions}</p>

            {settings.mode === 'mystery' ? (
              <span className="category-chip">{t.categoryHidden}</span>
            ) : (
              <span className="category-chip">
                {t.categoryLabel}: {labels[secretCategory]}
              </span>
            )}

            <div className="turn-card">
              <span>{t.turn}</span>
              <strong>{players[cluePlayerIndex]?.name}</strong>
            </div>

            <div className="player-order">
              {players.map((_, offset) => {
                const index = (startingIndex + offset) % players.length
                const player = players[index]
                const current = offset === turnIndex

                return (
                  <div
                    className={`player-row ${current ? 'is-current' : ''}`}
                    key={player.id}
                  >
                    <span className="player-number">{offset + 1}</span>
                    <strong>{player.name}</strong>
                    {current && <span className="turn-badge">{t.turn}</span>}
                  </div>
                )
              })}
            </div>

            <button
              className="primary-button"
              type="button"
              onClick={nextClueTurn}
            >
              {turnIndex + 1 < players.length
                ? t.next
                : roundIndex + 1 < actualRounds
                  ? t.nextRound
                  : t.goVote}
            </button>
          </div>
        </section>
      )}

      {screen === 'vote' && currentVoter && (
        <section className="content-screen screen-enter">
          <div className="eyebrow">
            <span />
            {revoteIds ? t.tie : t.vote}
          </div>
          <h1 className="screen-title">{t.voteTitle}</h1>

          <div className="panel game-panel">
            {revoteIds && (
              <div className="tie-notice">
                <strong>{t.tie}</strong>
                <p>{t.tieHelp}</p>
                <div>
                  {players
                    .filter(player => revoteIds.includes(player.id))
                    .map(player => player.name)
                    .join(' · ')}
                </div>
              </div>
            )}

            <div className="big-symbol" aria-hidden="true">
              ◎
            </div>
            <p>{t.voteInstructions}</p>

            <div className="vote-turn">
              <span>{settings.secretVoting ? t.passTo : t.voter}</span>
              <strong>{currentVoter.name}</strong>
              {settings.secretVoting && <small>{t.private}</small>}
            </div>

            <div className="field">
              <label htmlFor="vote-target">{t.select}</label>
              <select
                id="vote-target"
                value={voteTarget}
                onChange={event => setVoteTarget(event.target.value)}
              >
                <option value="">{t.select}</option>
                {players
                  .filter(player => player.id !== currentVoter.id)
                  .filter(
                    player => !revoteIds || revoteIds.includes(player.id)
                  )
                  .map(player => (
                    <option value={player.id} key={player.id}>
                      {player.name}
                    </option>
                  ))}
              </select>
            </div>

            {settings.secretVoting ? (
              <p className="storage-note">{t.votesHidden}</p>
            ) : votes.length > 0 ? (
              <div className="open-vote-list" aria-live="polite">
                {votes.map(vote => (
                  <div className="player-row" key={vote.voterId}>
                    <strong>
                      {players.find(player => player.id === vote.voterId)?.name}
                    </strong>
                    <span>→</span>
                    <strong>
                      {players.find(player => player.id === vote.targetId)?.name}
                    </strong>
                  </div>
                ))}
              </div>
            ) : null}

            {error && (
              <p className="error-message" role="alert">
                {error}
              </p>
            )}

            <button
              className="primary-button"
              type="button"
              disabled={!voteTarget}
              onClick={submitVote}
            >
              {voterIndex + 1 === players.length
                ? revoteIds
                  ? t.revote
                  : t.revealVotes
                : t.submit}
            </button>
          </div>
        </section>
      )}

      {screen === 'results' && outcome && (
        <section className="content-screen screen-enter">
          <div className="eyebrow">
            <span />
            {t.results}
          </div>

          <h1 className="screen-title">
            {outcome.winner === 'group' ? t.groupWins : t.impostorsWin}
          </h1>

          {outcome.reason === 'vote' &&
          outcome.winner === 'group' &&
          settings.finalGuess &&
          caughtPlayers.length > 0 ? (
            <div className="panel game-panel">
              <div className="big-symbol" aria-hidden="true">
                🕵️
              </div>
              <h2>{t.guessTitle}</h2>
              <p>{t.guessPass}</p>

              <div className="field">
                <label htmlFor="guess-player">{t.passTo}</label>
                <select
                  id="guess-player"
                  value={guessPlayerId}
                  onChange={event => setGuessPlayerId(event.target.value)}
                >
                  {caughtPlayers.map(player => (
                    <option value={player.id} key={player.id}>
                      {player.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="field">
                <label htmlFor="guess-input">{t.guessLabel}</label>
                <input
                  id="guess-input"
                  value={guessInput}
                  maxLength={80}
                  onChange={event => setGuessInput(event.target.value)}
                />
              </div>

              <button
                className="primary-button"
                type="button"
                disabled={!guessInput.trim()}
                onClick={submitGuess}
              >
                {t.lockGuess}
              </button>

              <button
                className="secondary-button"
                type="button"
                onClick={() =>
                  setOutcome({ ...outcome, reason: 'wrong-guess' })
                }
              >
                {t.again}
              </button>
            </div>
          ) : (
            <div className="panel game-panel">
              <div className="big-symbol" aria-hidden="true">
                {outcome.winner === 'group' ? '✦' : '🕵️'}
              </div>

              {outcome.reason === 'correct-guess' && <p>{t.correct}</p>}
              {outcome.reason === 'wrong-guess' && <p>{t.wrong}</p>}
              <p>{t.wordWas}</p>
              <div className="secret-word">{word}</div>

              {caughtPlayers.length > 0 && (
                <div className="result-group">
                  <h2>{t.caught}</h2>
                  {caughtPlayers.map(player => (
                    <div className="player-row impostor-row" key={player.id}>
                      <span>🕵️</span>
                      <strong>{player.name}</strong>
                    </div>
                  ))}
                </div>
              )}

              {uncaughtPlayers.length > 0 && (
                <div className="result-group">
                  <h2>{t.uncaught}</h2>
                  {uncaughtPlayers.map(player => (
                    <div className="player-row" key={player.id}>
                      <span>🕵️</span>
                      <strong>{player.name}</strong>
                    </div>
                  ))}
                </div>
              )}

              <div className="result-group">
                <h2>{t.vote}</h2>
                {[...voteCounts(outcome.votes).entries()].map(
                  ([id, count]) => (
                    <div className="player-row" key={id}>
                      <strong>
                        {players.find(player => player.id === id)?.name}
                      </strong>
                      <span>{count}</span>
                    </div>
                  )
                )}
              </div>

              <button
                className="primary-button"
                type="button"
                onClick={playAgain}
              >
                {t.again}
              </button>

              <button
                className="secondary-button"
                type="button"
                onClick={() => setScreen('home')}
              >
                {t.home}
              </button>
            </div>
          )}
        </section>
      )}
    </main>
  )
}
