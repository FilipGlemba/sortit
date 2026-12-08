import { useMemo, useState } from 'react'
import { BIN_BY_ID } from '../data/bins'
import { Leaderboard } from './Leaderboard'
import { Button, Card, LanguageToggle, Stat } from './ui'

export function EndScreen({ game, t, lang, onToggleLang, leaderboard }) {
  const [name, setName] = useState('')
  const [savedDate, setSavedDate] = useState(null)

  const total = game.results.length
  const accuracy = total === 0 ? 0 : Math.round((game.correctCount / total) * 100)

  // Každú chybu ukážeme len raz, aj keď sa opakovala
  const mistakes = useMemo(() => {
    const seen = new Map()
    game.results.filter((result) => !result.isCorrect).forEach((result) => seen.set(result.item.id, result.item))
    return [...seen.values()]
  }, [game.results])

  function handleSave(event) {
    event.preventDefault()
    setSavedDate(leaderboard.addEntry(name, game.score))
  }

  return (
    <div className="flex flex-1 animate-fade-in flex-col gap-5">
      <header className="flex justify-end">
        <LanguageToggle lang={lang} onToggle={onToggleLang} label={t.language} />
      </header>

      <Card className="text-center">
        <h1 className="text-sm font-semibold tracking-widest text-slate-500 uppercase">{t.gameOver}</h1>
        <p className="mt-1 text-6xl font-black text-emerald-600 tabular-nums">{game.score}</p>
        <p className="text-sm text-slate-500">{t.score}</p>

        <div className="mt-5 grid grid-cols-3 gap-2">
          <Stat label={t.accuracy} value={`${accuracy}%`} accent={accuracy >= 80} />
          <Stat label={t.bestCombo} value={game.bestStreak} />
          <Stat label={t.sorted} value={`${game.correctCount}/${total}`} />
        </div>

        {savedDate ? (
          <p className="mt-5 font-semibold text-emerald-700" role="status">
            ✓ {t.saved}
          </p>
        ) : (
          <form onSubmit={handleSave} className="mt-5 flex gap-2">
            <label htmlFor="player-name" className="sr-only">
              {t.yourName}
            </label>
            <input
              id="player-name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              maxLength={leaderboard.maxNameLength}
              placeholder={t.yourName}
              autoComplete="nickname"
              className="min-w-0 flex-1 rounded-2xl bg-white px-4 py-3 ring-1 ring-slate-300 transition outline-none focus:ring-2 focus:ring-emerald-500"
            />
            <Button type="submit" variant="secondary">
              {t.save}
            </Button>
          </form>
        )}

        <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:justify-center">
          <Button onClick={game.start} autoFocus>
            {t.playAgain} <span aria-hidden="true">↻</span>
          </Button>
          <Button variant="ghost" onClick={game.reset}>
            {t.backHome}
          </Button>
        </div>
      </Card>

      <div className="grid gap-5 sm:grid-cols-2">
        <Card>
          <h2 className="mb-3 text-lg font-bold">{t.learn}</h2>
          {mistakes.length === 0 ? (
            <p className="text-sm text-slate-600">{t.perfect}</p>
          ) : (
            <ul className="space-y-3">
              {mistakes.map((item) => {
                const bin = BIN_BY_ID[item.bin]
                return (
                  <li key={item.id} className="flex gap-3 text-sm">
                    <span className="text-2xl leading-none" aria-hidden="true">
                      {item.emoji}
                    </span>
                    <div>
                      <p className="font-semibold">
                        {item.name[lang]} {t.belongsTo}{' '}
                        <span className={`inline-block rounded-md px-1.5 py-0.5 text-xs ${bin.classes}`}>
                          {bin.label[lang]}
                        </span>
                      </p>
                      <p className="mt-0.5 text-slate-600">{item.tip[lang]}</p>
                    </div>
                  </li>
                )
              })}
            </ul>
          )}
        </Card>

        <Leaderboard entries={leaderboard.entries} t={t} highlightDate={savedDate} />
      </div>
    </div>
  )
}
