import { BINS } from '../data/bins'
import { Leaderboard } from './Leaderboard'
import { Button, Card, LanguageToggle, Logo } from './ui'

export function StartScreen({ t, lang, onToggleLang, onStart, leaderboard }) {
  return (
    <div className="flex flex-1 animate-fade-in flex-col gap-5">
      <header className="flex justify-end">
        <LanguageToggle lang={lang} onToggle={onToggleLang} label={t.language} />
      </header>

      <div className="py-4 text-center sm:py-8">
        <h1>
          <Logo />
        </h1>
        <p className="mx-auto mt-3 max-w-md text-lg text-balance text-slate-600">{t.tagline}</p>

        {/* Ukážka farieb košov */}
        <ul className="mt-6 flex justify-center gap-1.5" aria-hidden="true">
          {BINS.map((bin) => (
            <li key={bin.id} className={`h-3 w-8 rounded-full ${bin.classes}`} />
          ))}
        </ul>

        <Button onClick={onStart} className="mt-8 px-12 py-4 text-xl" autoFocus>
          {t.start} <span aria-hidden="true">→</span>
        </Button>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Card>
          <h2 className="mb-3 text-lg font-bold">{t.howToPlay}</h2>
          <ol className="space-y-2 text-sm text-slate-700">
            {t.rules.map((rule, index) => (
              <li key={rule} className="flex gap-3">
                <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-xs font-bold text-emerald-700">
                  {index + 1}
                </span>
                {rule}
              </li>
            ))}
          </ol>
        </Card>

        <Leaderboard entries={leaderboard.entries} t={t} />
      </div>
    </div>
  )
}
