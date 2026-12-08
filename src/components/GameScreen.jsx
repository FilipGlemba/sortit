import { useEffect } from 'react'
import { BINS, BIN_BY_ID } from '../data/bins'
import { GAME_DURATION_MS } from '../hooks/useGame'

export function GameScreen({ game, t, lang }) {
  const { current, feedback, answer, miss } = game

  // Klávesy 1–7 = koše v poradí na obrazovke
  useEffect(() => {
    function handleKeyDown(event) {
      if (event.repeat || event.ctrlKey || event.metaKey || event.altKey) return
      const bin = BINS[Number(event.key) - 1]
      if (bin) answer(bin.id)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [answer])

  return (
    <div className="flex flex-1 flex-col gap-3">
      <Hud game={game} t={t} />

      <div className="relative min-h-64 flex-1 overflow-hidden rounded-3xl bg-white/60 ring-1 ring-slate-200">
        {/* Jemné vodiace čiary na pozadí */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(rgb(148_163_184/0.25)_1px,transparent_1px)] bg-size-[1.25rem_1.25rem]"
        />

        <FeedbackToast feedback={feedback} t={t} lang={lang} />

        {current && (
          <FallingItem
            key={current.uid}
            item={current.item}
            lang={lang}
            duration={game.fallDuration}
            onLand={() => miss(current.uid)}
          />
        )}
      </div>

      {/* Pre čítačky obrazovky: oznámi, čo práve padá */}
      <p className="sr-only" aria-live="polite">
        {current?.item.name[lang]}
      </p>

      <BinGrid feedback={feedback} lang={lang} onChoose={answer} />
    </div>
  )
}

function Hud({ game, t }) {
  const seconds = Math.ceil(game.timeLeft / 1000)
  const progress = (game.timeLeft / GAME_DURATION_MS) * 100
  const isHurry = seconds <= 10

  return (
    <div className="rounded-3xl bg-white/80 p-3 shadow-sm ring-1 ring-slate-200 backdrop-blur">
      <div className="flex items-center justify-between gap-3 px-1">
        <HudValue label={t.score} value={game.score} />
        <HudValue
          label={t.combo}
          value={game.multiplier > 1 ? `×${game.multiplier}` : game.streak}
          highlight={game.multiplier > 1}
        />
        <HudValue label={t.time} value={`${seconds}s`} highlight={isHurry} danger={isHurry} />
      </div>
      <div className="mt-2.5 h-2 overflow-hidden rounded-full bg-slate-100" aria-hidden="true">
        <div
          className={`h-full rounded-full transition-[width] duration-100 ease-linear ${
            isHurry ? 'bg-red-500' : 'bg-linear-to-r from-emerald-500 to-teal-400'
          }`}
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  )
}

function HudValue({ label, value, highlight = false, danger = false }) {
  const color = danger ? 'text-red-600' : highlight ? 'text-emerald-600' : 'text-slate-900'
  return (
    <div className="text-center">
      <p className="text-[11px] font-medium tracking-wide text-slate-500 uppercase">{label}</p>
      <p className={`text-2xl font-black tabular-nums transition-colors ${color}`}>{value}</p>
    </div>
  )
}

function FallingItem({ item, lang, duration, onLand }) {
  return (
    <div
      className="absolute left-1/2 z-10 animate-fall"
      style={{ '--fall-duration': `${duration}s` }}
      onAnimationEnd={onLand}
    >
      <div className="flex w-40 flex-col items-center gap-1 rounded-2xl bg-white px-3 py-2.5 shadow-lg ring-1 ring-slate-200 sm:w-48">
        <span className="text-5xl leading-none drop-shadow-sm" aria-hidden="true">
          {item.emoji}
        </span>
        <span className="text-center text-xs leading-snug font-semibold text-slate-700 sm:text-sm">
          {item.name[lang]}
        </span>
      </div>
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

  const correctBin = BIN_BY_ID[feedback.item.bin]
  return (
    <div
      key={feedback.id}
      role="status"
      className="pointer-events-none absolute inset-x-3 top-3 z-20 animate-toast rounded-2xl bg-red-50/95 p-3 text-sm shadow-lg ring-1 ring-red-200"
    >
      <p className="font-bold text-red-700">
        {feedback.chosen ? t.wrong : t.missed}{' '}
        <span className={`ml-1 inline-block rounded-lg px-2 py-0.5 text-xs ${correctBin.classes}`}>
          {correctBin.label[lang]}
        </span>
      </p>
      <p className="mt-1 text-slate-700">
        <span aria-hidden="true">{feedback.item.emoji} </span>
        {feedback.item.tip[lang]}
      </p>
    </div>
  )
}

function BinGrid({ feedback, lang, onChoose }) {
  return (
    <div className="grid grid-cols-4 gap-2 pb-[env(safe-area-inset-bottom)] sm:grid-cols-7">
      {BINS.map((bin, index) => {
        const isChosen = feedback?.chosen === bin.id
        const isWrongChoice = isChosen && !feedback.isCorrect
        // Pri chybe ukážeme aj správny kôš – aby sa hráč niečo naučil
        const isRightAnswer = feedback && !feedback.isCorrect && feedback.item.bin === bin.id

        let state = ''
        if (isChosen && feedback.isCorrect) state = 'ring-4 ring-emerald-300'
        if (isWrongChoice) state = 'ring-4 ring-red-300'
        if (isRightAnswer) state = 'ring-4 ring-emerald-400'

        return (
          <button
            key={bin.id}
            type="button"
            onClick={() => onChoose(bin.id)}
            aria-keyshortcuts={String(index + 1)}
            className={`${bin.gridClass ?? ''} relative flex min-h-20 flex-col items-center justify-center gap-1 rounded-2xl px-1 py-2 text-center font-semibold shadow-sm transition duration-150 select-none hover:-translate-y-0.5 hover:shadow-md active:scale-95 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-slate-900 ${bin.classes} ${state}`}
          >
            <span className="absolute top-1 left-2 text-[10px] font-bold opacity-70" aria-hidden="true">
              {index + 1}
            </span>
            <span
              key={isWrongChoice ? feedback.id : 'idle'}
              className={`flex flex-col items-center gap-1 ${isWrongChoice ? 'animate-shake' : ''}`}
            >
              {bin.id === 'deposit' ? <ReturnIcon /> : <BinIcon />}
              <span className="text-[11px] leading-tight sm:text-xs">{bin.label[lang]}</span>
            </span>
          </button>
        )
      })}
    </div>
  )
}

// Jednoduché SVG ikony – farbu preberajú z textu tlačidla (currentColor)
function BinIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M4 7h16M9 7V4.5h6V7M6 7l1 13h10l1-13" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M10 11v5M14 11v5" strokeLinecap="round" />
    </svg>
  )
}

function ReturnIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M4 10h11a5 5 0 0 1 0 10H9" strokeLinecap="round" strokeLinejoin="round" />
      <path d="m8 6-4 4 4 4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
