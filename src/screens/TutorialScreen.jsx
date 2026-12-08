import { useCallback, useEffect, useState } from 'react'
import { BinChip } from '../components/Bin'
import { DropDemo } from '../components/DropDemo'
import { ArrowLeftIcon, ArrowRightIcon, BinIcon, ReturnIcon } from '../components/icons'
import { ItemCard } from '../components/ItemCard'
import { Button, Card, Emoji } from '../components/ui'
import { BINS } from '../data/bins'
import { ITEMS } from '../data/items'

const DEPOSIT_ITEM = ITEMS.find((item) => item.id === 'pet-deposit')

export function TutorialScreen({ t, lang, onFinish, onClose }) {
  const [step, setStep] = useState(0)
  const steps = t.tutorialSteps
  const isLast = step === steps.length - 1

  const goNext = useCallback(() => setStep((current) => Math.min(current + 1, steps.length - 1)), [steps.length])
  const goBack = useCallback(() => setStep((current) => Math.max(current - 1, 0)), [])

  // Šípky prepínajú kroky, Escape preskočí návod
  useEffect(() => {
    function handleKey(event) {
      if (event.key === 'ArrowRight') goNext()
      if (event.key === 'ArrowLeft') goBack()
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [goNext, goBack, onClose])

  const illustrations = [
    <FallIllustration key="fall" lang={lang} />,
    <BinsIllustration key="bins" lang={lang} />,
    <PointsIllustration key="points" t={t} />,
    <DepositIllustration key="deposit" lang={lang} />,
  ]

  return (
    <div className="flex flex-1 animate-fade-in flex-col gap-4">
      <header className="flex items-center justify-between">
        <p className="text-sm font-semibold text-slate-500 tabular-nums">
          {step + 1} / {steps.length}
        </p>
        <Button variant="ghost" size="sm" onClick={onClose}>
          {t.skip}
        </Button>
      </header>

      <Card className="flex flex-1 flex-col">
        {/* key = pri zmene kroku sa obsah znova jemne objaví */}
        <div key={step} className="flex flex-1 animate-fade-in flex-col">
          <div className="flex min-h-56 flex-1 items-center justify-center">{illustrations[step]}</div>
          <div className="mt-6 text-center" aria-live="polite">
            <h1 className="text-2xl font-black text-balance">{steps[step].title}</h1>
            <p className="mx-auto mt-2 max-w-md text-slate-600 text-pretty">{steps[step].text}</p>
          </div>
        </div>

        {/* Bodky = kde v návode som */}
        <div className="mt-6 flex justify-center gap-2" aria-hidden="true">
          {steps.map((_, index) => (
            <span
              key={index}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === step ? 'w-6 bg-emerald-600' : 'w-2 bg-slate-200'
              }`}
            />
          ))}
        </div>
      </Card>

      {isLast ? (
        <div className="grid gap-2 sm:grid-cols-2">
          <Button onClick={() => onFinish('practice')} autoFocus>
            {t.startPractice}
          </Button>
          <Button variant="secondary" onClick={() => onFinish('challenge')}>
            {t.startChallenge}
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-[auto_1fr] gap-2">
          <Button variant="secondary" onClick={goBack} disabled={step === 0} aria-label={t.back}>
            <ArrowLeftIcon />
          </Button>
          <Button onClick={goNext} autoFocus>
            {t.next} <ArrowRightIcon className="size-4" />
          </Button>
        </div>
      )}
    </div>
  )
}

function FallIllustration({ lang }) {
  return (
    <div className="w-full max-w-xs">
      <DropDemo lang={lang} itemIds={['banana']} highlightId="bio" />
      <div className="mt-3 flex justify-center gap-1.5" aria-hidden="true">
        {BINS.map((bin, index) => (
          <kbd
            key={bin.id}
            className="flex size-9 items-center justify-center rounded-lg bg-slate-100 text-sm font-bold text-slate-600 shadow-[inset_0_-2px_0_rgb(203_213_225)] sm:size-11"
          >
            {index + 1}
          </kbd>
        ))}
      </div>
    </div>
  )
}

function BinsIllustration({ lang }) {
  return (
    <div className="grid w-full max-w-md grid-cols-3 gap-2">
      {BINS.map((bin) => (
        <div key={bin.id} className={`flex flex-col items-center gap-0.5 rounded-2xl px-1 py-3 text-center ${bin.classes}`}>
          {bin.id === 'deposit' ? <ReturnIcon className="size-6" /> : <BinIcon className="size-6" />}
          <span className="text-[13px] leading-tight font-bold">{bin.label[lang]}</span>
          <span className="text-[10px] opacity-80">{bin.hint[lang]}</span>
        </div>
      ))}
    </div>
  )
}

function PointsIllustration({ t }) {
  const tiles = [
    { value: '+10', label: t.pointsCorrect, tone: 'bg-emerald-50 text-emerald-700 ring-emerald-200' },
    { value: '−5', label: t.pointsWrong, tone: 'bg-red-50 text-red-700 ring-red-200' },
    { value: '×3', label: t.comboLabel, tone: 'bg-amber-50 text-amber-700 ring-amber-200' },
  ]
  return (
    <div className="grid w-full max-w-sm grid-cols-3 gap-2">
      {tiles.map((tile) => (
        <div key={tile.value} className={`rounded-2xl px-2 py-5 text-center ring-1 ${tile.tone}`}>
          <p className="text-3xl font-black tabular-nums">{tile.value}</p>
          <p className="mt-1 text-xs font-semibold">{tile.label}</p>
        </div>
      ))}
    </div>
  )
}

function DepositIllustration({ lang }) {
  return (
    <div className="flex flex-col items-center gap-3 sm:flex-row sm:gap-5">
      <ItemCard item={DEPOSIT_ITEM} lang={lang} wobble />
      <span className="text-2xl text-slate-400 sm:rotate-0" aria-hidden="true">
        <span className="hidden sm:inline">→</span>
        <span className="sm:hidden">↓</span>
      </span>
      <div className="flex flex-col items-center gap-2">
        <BinChip binId="deposit" lang={lang} className="px-3 py-1.5 text-sm" />
        <p className="text-3xl font-black text-teal-700">
          +15 c <Emoji>🪙</Emoji>
        </p>
      </div>
    </div>
  )
}
