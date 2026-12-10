import { useMemo, useState } from 'react'
import { BinChip } from '../components/Bin'
import { BookIcon } from '../components/icons'
import { Leaderboard } from '../components/Leaderboard'
import { Button, Card, Emoji, LanguageToggle, Stat } from '../components/ui'

export function EndScreen({ game, t, lang, onToggleLang, leaderboard, onPlay, onHome, onGuide }) {
  const [name, setName] = useState('')
  const [savedId, setSavedId] = useState(null)
  const [isSaving, setIsSaving] = useState(false)

  const isRanked = game.mode.ranked
  const total = game.results.length
  const accuracy = total === 0 ? 0 : Math.round((game.correctCount / total) * 100)
  const rank = t.ranks.find((candidate) => accuracy >= candidate.min)

  // Každú chybu ukážeme len raz, aj keď sa opakovala
  const mistakes = useMemo(() => {
    const unique = new Map()
    game.results.filter((result) => !result.isCorrect).forEach((result) => unique.set(result.item.id, result.item))
    return [...unique.values()]
  }, [game.results])

  async function handleSave(event) {
    event.preventDefault()
    if (isSaving) return // ochrana proti dvojkliku = dvojitému záznamu
    setIsSaving(true)
    setSavedId(
      await leaderboard.addEntry(name, game.score, accuracy, {
        correct: game.correctCount,
        total,
        mistakes: mistakes.map((item) => item.id),
        attempt: nextAttemptNumber(),
      }),
    )
    setIsSaving(false)
  }

  const savedOnlyLocally = savedId !== null && String(savedId).startsWith('local-') && leaderboard.status !== 'local'

  return (
    <div className="flex flex-1 animate-fade-in flex-col gap-5">
      <header className="flex justify-end">
        <LanguageToggle lang={lang} onToggle={onToggleLang} label={t.language} />
      </header>

      <Card className="text-center">
        {isRanked ? (
          <>
            <h1 className="text-sm font-semibold text-slate-500">{t.gameOver}</h1>
            <p className="mt-1 text-7xl font-black text-emerald-600 tabular-nums">{game.score}</p>
            <p className="mt-2 inline-flex items-center gap-2 rounded-full bg-emerald-50 px-4 py-1.5 font-bold text-emerald-800 ring-1 ring-emerald-200">
              <Emoji>{rank.emoji}</Emoji> {rank.title}
            </p>
          </>
        ) : (
          <>
            <Emoji className="text-5xl">🎓</Emoji>
            <h1 className="mt-2 text-3xl font-black">{t.practiceDone}</h1>
            <p className="mx-auto mt-1 max-w-xs text-slate-600">{t.practiceDoneText}</p>
          </>
        )}

        <div className="mt-5 grid grid-cols-3 gap-2">
          <Stat label={t.accuracy} value={`${accuracy}%`} accent={accuracy >= 80} />
          <Stat label={t.bestCombo} value={game.bestStreak} />
          <Stat label={t.sorted} value={`${game.correctCount}/${total}`} />
        </div>

        {isRanked &&
          (savedId !== null ? (
            <p className={`mt-5 font-semibold ${savedOnlyLocally ? 'text-amber-700' : 'text-emerald-700'}`} role="status">
              {savedOnlyLocally ? t.saveErrorLocal : `✓ ${t.saved}`}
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
                className="min-w-0 flex-1 rounded-2xl bg-white px-4 py-3 text-base ring-1 ring-slate-300 transition outline-none focus:ring-2 focus:ring-emerald-500"
              />
              <Button type="submit" variant="secondary" disabled={isSaving}>
                {isSaving ? t.saving : t.save}
              </Button>
            </form>
          ))}

        <div className="mt-5 grid gap-2 sm:grid-cols-2">
          {isRanked ? (
            <Button onClick={() => onPlay('challenge')} autoFocus>
              {t.playAgain} <span aria-hidden="true">↻</span>
            </Button>
          ) : (
            <>
              <Button onClick={() => onPlay('challenge')} autoFocus>
                {t.tryChallenge} →
              </Button>
              <Button variant="secondary" onClick={() => onPlay('practice')}>
                {t.practiceAgain}
              </Button>
            </>
          )}
          <Button variant="ghost" onClick={onHome} className={isRanked ? '' : 'sm:col-span-2'}>
            {t.backHome}
          </Button>
        </div>
      </Card>

      <div className={`grid gap-5 ${isRanked ? 'sm:grid-cols-2' : ''}`}>
        <Card>
          <div className="mb-3 flex items-center justify-between gap-2">
            <h2 className="text-lg font-bold">{t.learn}</h2>
            <Button variant="ghost" size="sm" onClick={onGuide}>
              <BookIcon className="size-4" /> {t.guideShort}
            </Button>
          </div>
          {mistakes.length === 0 ? (
            <p className="text-sm text-slate-600">{t.perfect}</p>
          ) : (
            <ul className="space-y-3">
              {mistakes.map((item) => (
                <li key={item.id} className="flex gap-3 text-sm">
                  <Emoji className="text-2xl">{item.emoji}</Emoji>
                  <div>
                    <p className="font-semibold">
                      {item.name[lang]} {t.belongsTo} <BinChip binId={item.bin} lang={lang} />
                    </p>
                    <p className="mt-0.5 text-slate-600">{item.tip[lang]}</p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </Card>

        {isRanked && <Leaderboard leaderboard={leaderboard} t={t} highlightId={savedId} />}
      </div>
    </div>
  )
}

// Koľkú uloženú hru hrá tento prehliadač – pre štatistiku „zlepšenie pri ďalšom pokuse“
const ATTEMPT_KEY = 'sortit:attempts:v1'
function nextAttemptNumber() {
  try {
    const next = Number(localStorage.getItem(ATTEMPT_KEY) ?? 0) + 1
    localStorage.setItem(ATTEMPT_KEY, String(next))
    return next
  } catch {
    return 1
  }
}
