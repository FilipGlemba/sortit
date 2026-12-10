import { useCallback, useEffect, useState } from 'react'
import { STRINGS } from './data/i18n'
import { useGame } from './hooks/useGame'
import { useLeaderboard } from './hooks/useLeaderboard'
import { useStoredFlag } from './hooks/useStoredFlag'
import { CountdownScreen } from './screens/CountdownScreen'
import { EndScreen } from './screens/EndScreen'
import { GameScreen } from './screens/GameScreen'
import { GuideScreen } from './screens/GuideScreen'
import { HomeScreen } from './screens/HomeScreen'
import { LiveBoardScreen } from './screens/LiveBoardScreen'
import { TutorialScreen } from './screens/TutorialScreen'

// Obrazovky mimo hry: 'home' | 'tutorial' | 'guide' | 'countdown'
// Počas hry a po nej rozhoduje game.status ('playing' | 'paused' | 'ended')

export default function App() {
  const [lang, setLang] = useState('sk')
  const [screen, setScreen] = useState('home')
  const [pendingMode, setPendingMode] = useState('practice')
  const [tutorialSeen, markTutorialSeen] = useStoredFlag('sortit:tutorial-seen:v1')
  const game = useGame()
  const leaderboard = useLeaderboard()
  const { start, reset } = game
  const t = STRINGS[lang]
  const isLiveBoard = useHashRoute() === '#live'

  // Správny jazyk stránky = čítačka obrazovky číta so správnou výslovnosťou
  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  // Pri zmene obrazovky skoč hore (na mobile by inak ostala odscrollovaná)
  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [screen, game.status])

  const toggleLang = () => setLang((current) => (current === 'sk' ? 'en' : 'sk'))

  const goHome = useCallback(() => {
    reset()
    setScreen('home')
  }, [reset])

  // Kto hrá prvýkrát, uvidí najprv návod
  const requestPlay = useCallback(
    (modeId) => {
      reset()
      setPendingMode(modeId)
      setScreen(tutorialSeen ? 'countdown' : 'tutorial')
    },
    [reset, tutorialSeen],
  )

  const finishTutorial = useCallback(
    (modeId) => {
      markTutorialSeen()
      setPendingMode(modeId)
      setScreen('countdown')
    },
    [markTutorialSeen],
  )

  const closeTutorial = useCallback(() => {
    markTutorialSeen()
    setScreen('home')
  }, [markTutorialSeen])

  const startGame = useCallback(() => start(pendingMode), [start, pendingMode])

  const openGuide = useCallback(() => {
    reset()
    setScreen('guide')
  }, [reset])

  // Obrazovka na projektor má vlastné rozloženie na celú plochu
  if (isLiveBoard) return <LiveBoardScreen t={t} lang={lang} onToggleLang={toggleLang} />

  let content
  if (game.status === 'playing' || game.status === 'paused') {
    content = <GameScreen game={game} t={t} lang={lang} onQuit={goHome} />
  } else if (game.status === 'ended') {
    content = (
      <EndScreen
        game={game}
        t={t}
        lang={lang}
        onToggleLang={toggleLang}
        leaderboard={leaderboard}
        onPlay={requestPlay}
        onHome={goHome}
        onGuide={openGuide}
      />
    )
  } else if (screen === 'tutorial') {
    content = <TutorialScreen t={t} lang={lang} onFinish={finishTutorial} onClose={closeTutorial} />
  } else if (screen === 'guide') {
    content = <GuideScreen t={t} lang={lang} onBack={() => setScreen('home')} onPractice={() => requestPlay('practice')} />
  } else if (screen === 'countdown') {
    content = <CountdownScreen t={t} onDone={startGame} />
  } else {
    content = (
      <HomeScreen
        t={t}
        lang={lang}
        onToggleLang={toggleLang}
        onPlay={requestPlay}
        onTutorial={() => setScreen('tutorial')}
        onGuide={openGuide}
        leaderboard={leaderboard}
      />
    )
  }

  return <main className="mx-auto flex min-h-full w-full max-w-3xl flex-col px-4 py-4 sm:py-8">{content}</main>
}

// Jednoduché „smerovanie“ cez #hash – funguje aj na statickom hostingu bez nastavení
function useHashRoute() {
  const [hash, setHash] = useState(() => window.location.hash)
  useEffect(() => {
    const handleChange = () => setHash(window.location.hash)
    window.addEventListener('hashchange', handleChange)
    return () => window.removeEventListener('hashchange', handleChange)
  }, [])
  return hash
}
