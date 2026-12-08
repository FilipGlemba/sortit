import { BinIcon, CheckIcon, CrossIcon, ReturnIcon } from '../components/icons'
import { Button, Card, Emoji, ScreenHeader } from '../components/ui'
import { BINS } from '../data/bins'

export function GuideScreen({ t, lang, onBack, onPractice }) {
  return (
    <div className="flex flex-1 animate-fade-in flex-col gap-5">
      <ScreenHeader onBack={onBack} backLabel={t.back} title={t.guideTitle} />

      <p className="rounded-2xl bg-amber-50 px-4 py-3 text-sm text-amber-900 ring-1 ring-amber-200">
        <Emoji>💡</Emoji> {t.guideIntro}
      </p>

      <div className="grid gap-4 sm:grid-cols-2">
        {BINS.map((bin) => (
          <Card as="article" key={bin.id} className="overflow-hidden p-0! sm:p-0!">
            <header className={`flex items-center gap-3 px-5 py-4 ${bin.classes}`}>
              {bin.id === 'deposit' ? <ReturnIcon className="size-7" /> : <BinIcon className="size-7" />}
              <div>
                <h2 className="text-lg leading-tight font-black">{bin.label[lang]}</h2>
                <p className="text-xs opacity-85">{bin.hint[lang]}</p>
              </div>
            </header>
            <div className="space-y-4 px-5 py-4 text-sm">
              <RuleList title={t.belongs} items={bin.yes[lang]} positive />
              <RuleList title={t.notBelongs} items={bin.no[lang]} />
            </div>
          </Card>
        ))}

        <Card as="article" className="sm:col-span-2">
          <h2 className="mb-3 flex items-center gap-2 text-lg font-black">
            <Emoji>🚫</Emoji> {t.outsideTitle}
          </h2>
          <ul className="grid gap-2 text-sm text-slate-700 sm:grid-cols-2">
            {t.outsideItems.map((text) => (
              <li key={text} className="rounded-xl bg-slate-50 px-3 py-2">
                {text}
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <Button onClick={onPractice} size="lg">
        {t.tryPractice} →
      </Button>
    </div>
  )
}

function RuleList({ title, items, positive = false }) {
  const Icon = positive ? CheckIcon : CrossIcon
  const tone = positive ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-600'
  return (
    <div>
      <h3 className="mb-1.5 text-xs font-bold text-slate-500">{title}</h3>
      <ul className="space-y-1.5">
        {items.map((text) => (
          <li key={text} className="flex gap-2 text-slate-700">
            <span className={`mt-0.5 flex size-4.5 shrink-0 items-center justify-center rounded-full ${tone}`}>
              <Icon className="size-3" />
            </span>
            {text}
          </li>
        ))}
      </ul>
    </div>
  )
}
