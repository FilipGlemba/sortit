import { useEffect } from 'react'
import { BinButton, BinChip } from '../components/Bin'
import { CloseIcon, PauseIcon } from '../components/icons'
import { ItemCard } from '../components/ItemCard'
import { Button, Emoji, Modal } from '../components/ui'
import { BINS } from '../data/bins'

export function GameScreen({ game, t, lang, onQuit }) {
  const { current, feedback, awaiting, status, mode, answer, miss, pause, resume, proceed } = game
  const isTimed = mode.durationMs !== null
  const isPaused = status === 'paused'

  // Klávesnica: 1–6 koše, Space/Escape pauza, Enter pokračovať v tréningu
  useEffect(() => {
    function handleKeyDown(event) {
      if (event.repeat || event.ctrlKey || event.metaKey || event.altKey) return
      if (awaiting) {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault()
          proceed()
        }
        return
      }
      if (isTimed && (event.key === ' ' || event.key === 'Escape')) {
        event.preventDefault()
        if (isPaused) resume()
        else pause()
        return
      }
      if (isPaused) return
      const bin = BINS[Number(event.key) - 1]
      if (bin) answer(bin.id)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [answer, pause, resume, proceed, awaiting, isPaused, isTimed])

  // Keď hráč prepne kartu alebo zamkne mobil, výzva sa sama pozastaví
  useEffect(() => {
    if (!isTimed) return undefined
    const handleVisibility = () => document.hidden && pause()
    document.addEventListener('visibilitychange', handleVisibility)
    return () => document.removeEventListener('visibilitychange', handleVisibility)
  }, [isTimed, pause])

  const showFirstHint = game.results.length === 0 && !feedback

  return (
    <div className="flex flex-1 flex-col gap-3">
      <Hud game={game} t={t} onPause={pause} onQuit={onQuit} />

      <div className="relative min-h-64 flex-1 overflow-hidden rounded-3xl bg-white/70 ring-1 ring-slate-200">
        {/* Jemná bodková mriežka na pozadí */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(rgb(148_163_184/0.25)_1px,transparent_1px)] bg-size-[1.25rem_1.25rem]"
        />
        {/* „Zem“, na ktorú predmet dopadá */}
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1.5 bg-linear-to-r from-emerald-200 via-teal-200 to-sky-200" />

        {!mode.pauseOnMistake && <FeedbackToast feedback={feedback} t={t} lang={lang} />}

        {current && (
          <div
            key={current.uid}
            className="absolute left-1/2 z-10 animate-fall"
            style={{ '--fall-duration': `${game.fallDuration}s`, animationPlayState: isPaused ? 'paused' : 'running' }}
            onAnimationEnd={(event) => event.target === event.currentTarget && miss(current.uid)}
          >
            <ItemCard item={current.item} lang={lang} wobble={!isPaused} />
          </div>
        )}

        {showFirstHint && (
          <p className="pointer-events-none absolute inset-x-0 bottom-5 animate-hint text-center text-sm font-semibold text-emerald-700">
            {t.firstHint} ↓
          </p>
        )}
      </div>

      {/* Pre čítačky obrazovky: oznámi, čo práve padá */}
      <p className="sr-only" aria-live="polite">
        {current?.item.name[lang]}
      </p>

      <div className="grid grid-cols-3 gap-2 pb-[env(safe-area-inset-bottom)] sm:grid-cols-6">
        {BINS.map((bin, index) => (
          <BinButton
            key={bin.id}
            bin={bin}
            index={index}
            lang={lang}
            state={getBinState(bin.id, feedback)}
            shakeKey={feedback?.chosen === bin.id ? feedback.id : 'idle'}
            onClick={answer}
            disabled={isPaused || Boolean(awaiting)}
          />
        ))}
      </div>

      {isPaused && (
        <Modal title={t.paused} onClose={resume}>
          <p className="mt-2 text-center text-slate-600">{t.pausedText}</p>
          <div className="mt-6 grid gap-2">
            <Button onClick={resume} autoFocus>
              {t.resume}
            </Button>
            <Button variant="ghost" onClick={onQuit}>
              {t.quit}
            </Button>
          </div>
        </Modal>
      )}

      {awaiting && <MistakeModal awaiting={awaiting} t={t} lang={lang} onContinue={proceed} />}
    </div>
  )
}

function getBinState(binId, feedback) {
  if (!feedback) return 'idle'
  if (feedback.chosen === binId) return feedback.isCorrect ? 'correct' : 'wrong'
  // Pri chybe ukážeme aj správny kôš – aby sa hráč niečo naučil
  if (!feedback.isCorrect && feedback.item.bin === binId) return 'answer'
  return 'idle'
}

function Hud({ game, t, onPause, onQuit }) {
  const { mode } = game
  const isTimed = mode.durationMs !== null
  const seconds = isTimed ? Math.ceil((game.timeLeft ?? 0) / 1000) : null
  const progress = isTimed
    ? ((game.timeLeft ?? 0) / mode.durationMs) * 100
    : (game.results.length / mode.itemLimit) * 100
  const isHurry = isTimed && seconds <= 10

  return (
    <div className="rounded-3xl bg-white/85 p-3 shadow-sm ring-1 ring-slate-200 backdrop-blur">
      <div className="grid grid-cols-[1fr_1fr_1fr_auto] items-center gap-2 px-1">
        <HudValue label={t.score} value={game.score} bumpKey={game.score} />
        <HudValue
          label={t.combo}
          value={game.multiplier > 1 ? `×${game.multiplier}` : game.streak}
          highlight={game.multiplier > 1}
          bumpKey={game.multiplier}
        />
        {isTimed ? (
          <HudValue label={t.time} value={`${seconds}s`} danger={isHurry} />
        ) : (
          <HudValue label={t.progress} value={`${Math.min(game.results.length + 1, mode.itemLimit)}/${mode.itemLimit}`} />
        )}
        {isTimed ? (
          <Button variant="secondary" size="icon" onClick={onPause} aria-label={t.pause} aria-keyshortcuts="Space">
            <PauseIcon />
          </Button>
        ) : (
          <Button variant="secondary" size="icon" onClick={onQuit} aria-label={t.quit}>
            <CloseIcon />
          </Button>
        )}
      </div>
      <div className="mt-2.5 h-2 overflow-hidden rounded-full bg-slate-100" aria-hidden="true">
        <div
          className={`h-full rounded-full transition-[width] ease-linear ${isTimed ? 'duration-100' : 'duration-300'} ${
            isHurry ? 'bg-red-500' : 'bg-linear-to-r from-emerald-500 to-teal-400'
          }`}
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  )
}

function HudValue({ label, value, highlight = false, danger = false, bumpKey }) {
  const color = danger ? 'text-red-600' : highlight ? 'text-emerald-600' : 'text-slate-900'
  return (
    <div className="text-center">
      <p className="text-[11px] font-medium text-slate-500">{label}</p>
      <p key={bumpKey} className={`text-2xl font-black tabular-nums transition-colors ${color} ${bumpKey ? 'animate-bump' : ''}`}>
        {value}
      </p>
    </div>
  )
}

function FeedbackToast({ feedback, t, lang }) {
  if (!feedback) return null

  if (feedback.isCorrect) {
    return (
      <p
        key={feedback.id}
        role="status"
        className="pointer-events-none absolute top-3 right-3 z-20 animate-pop rounded-full bg-emerald-600 px-4 py-1.5 text-sm font-bold text-white shadow-lg"
      >
        {t.correct} +{feedback.points}
      </p>
    )
  }

  return (
    <div
      key={feedback.id}
      role="status"
      className="pointer-events-none absolute inset-x-3 top-3 z-20 animate-toast rounded-2xl bg-white/95 p-3 text-sm shadow-lg ring-1 ring-red-200"
    >
      <p className="flex flex-wrap items-center gap-1.5 font-bold text-red-700">
        {feedback.chosen ? t.wrong : t.missed} <BinChip binId={feedback.item.bin} lang={lang} />
      </p>
      <p className="mt-1 text-slate-700">
        <Emoji>{feedback.item.emoji}</Emoji> {feedback.item.tip[lang]}
      </p>
    </div>
  )
}

// Tréning: pri chybe hra zastane a poriadne vysvetlí, prečo
function MistakeModal({ awaiting, t, lang, onContinue }) {
  const { item, chosen } = awaiting
  return (
    <Modal title={chosen ? t.wrongTitle : t.missedTitle}>
      <div className="mt-4 flex flex-col items-center gap-3 text-center">
        <Emoji className="text-6xl">{item.emoji}</Emoji>
        <p className="font-semibold">
          {item.name[lang]} {t.belongsTo}
        </p>
        <BinChip binId={item.bin} lang={lang} className="px-3 py-1.5 text-sm" />
        <p className="rounded-2xl bg-slate-50 px-4 py-3 text-sm text-slate-700">{item.tip[lang]}</p>
      </div>
      <Button onClick={onContinue} className="mt-5 w-full" autoFocus>
        {t.continue} <kbd className="rounded bg-white/20 px-1.5 text-xs">Enter</kbd>
      </Button>
    </Modal>
  )
}
