import { useEffect, useState } from 'react'
import { EndScreen } from './components/EndScreen'
import { GameScreen } from './components/GameScreen'
import { StartScreen } from './components/StartScreen'
import { STRINGS } from './data/i18n'
import { useGame } from './hooks/useGame'
import { useLeaderboard } from './hooks/useLeaderboard'

export default function App() {
  const [lang, setLang] = useState('sk')
  const game = useGame()
  const leaderboard = useLeaderboard()
  const t = STRINGS[lang]

  // Správny jazyk stránky = čítačka obrazovky číta so správnou výslovnosťou
  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  const toggleLang = () => setLang((current) => (current === 'sk' ? 'en' : 'sk'))

  return (
    <main className="mx-auto flex min-h-full w-full max-w-3xl flex-col px-4 py-4 sm:py-8">
      {game.status === 'idle' && (
        <StartScreen t={t} lang={lang} onToggleLang={toggleLang} onStart={game.start} leaderboard={leaderboard} />
      )}
      {game.status === 'playing' && <GameScreen game={game} t={t} lang={lang} />}
      {game.status === 'ended' && (
        <EndScreen game={game} t={t} lang={lang} onToggleLang={toggleLang} leaderboard={leaderboard} />
      )}
    </main>
  )
}
