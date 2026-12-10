import { DropDemo } from '../components/DropDemo'
import { BookIcon, HelpIcon, SproutIcon, TimerIcon } from '../components/icons'
import { Leaderboard } from '../components/Leaderboard'
import { Button, LanguageToggle, Logo } from '../components/ui'
import { isSharedLeaderboard } from '../lib/scoresApi'

export function HomeScreen({ t, lang, onToggleLang, onPlay, onTutorial, onGuide, leaderboard }) {
  return (
    <div className="flex flex-1 animate-fade-in flex-col gap-6">
      <header className="flex justify-end">
        <LanguageToggle lang={lang} onToggle={onToggleLang} label={t.language} />
      </header>

      <section className="text-center">
        <h1>
          <Logo />
        </h1>
        <p className="mx-auto mt-3 max-w-md text-lg text-balance text-slate-600">{t.tagline}</p>
        <div className="mx-auto mt-4 max-w-sm">
          <DropDemo lang={lang} />
        </div>
      </section>

      <section aria-labelledby="mode-heading">
        <h2 id="mode-heading" className="mb-3 text-sm font-semibold text-slate-500">
          {t.chooseMode}
        </h2>
        <div className="grid gap-3 sm:grid-cols-2">
          <ModeCard
            onClick={() => onPlay('practice')}
            icon={<SproutIcon className="size-6" />}
            title={t.practiceTitle}
            description={t.practiceDesc}
            meta={t.practiceMeta}
            badge={t.recommended}
            tone="light"
          />
          <ModeCard
            onClick={() => onPlay('challenge')}
            icon={<TimerIcon className="size-6" />}
            title={t.challengeTitle}
            description={t.challengeDesc}
            meta={t.challengeMeta}
            tone="dark"
          />
        </div>
      </section>

      <div className="grid grid-cols-2 gap-3">
        <Button variant="secondary" onClick={onTutorial}>
          <HelpIcon className="size-4" /> {t.howToPlay}
        </Button>
        <Button variant="secondary" onClick={onGuide}>
          <BookIcon className="size-4" /> {t.guideShort}
        </Button>
      </div>

      <Leaderboard leaderboard={leaderboard} t={t} limit={5} />

      {isSharedLeaderboard && (
        <p className="text-center">
          <a href="#live" className="text-sm font-semibold text-emerald-700 underline-offset-4 hover:underline">
            📺 {t.liveLink}
          </a>
        </p>
      )}
    </div>
  )
}

function ModeCard({ onClick, icon, title, description, meta, badge, tone }) {
  const tones = {
    light: 'bg-white text-slate-900 ring-1 ring-emerald-200 hover:ring-emerald-400',
    dark: 'bg-linear-to-br from-emerald-600 to-teal-600 text-white shadow-lg shadow-emerald-700/20',
  }
  const iconTone = tone === 'dark' ? 'bg-white/15 text-white' : 'bg-emerald-100 text-emerald-700'
  const metaTone = tone === 'dark' ? 'text-emerald-50/80' : 'text-slate-500'

  return (
    <button
      type="button"
      onClick={onClick}
      className={`group relative flex flex-col gap-3 rounded-3xl p-5 text-left transition duration-200 hover:-translate-y-0.5 hover:shadow-xl active:scale-[0.98] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 ${tones[tone]}`}
    >
      <div className="flex items-start justify-between gap-2">
        <span className={`flex size-11 items-center justify-center rounded-2xl ${iconTone}`}>{icon}</span>
        {badge && (
          <span className="rounded-full bg-emerald-100 px-2.5 py-1 text-[11px] font-bold text-emerald-800">{badge}</span>
        )}
      </div>
      <div>
        <p className="text-xl font-black">{title}</p>
        <p className={`mt-1 text-sm ${tone === 'dark' ? 'text-emerald-50' : 'text-slate-600'}`}>{description}</p>
      </div>
      <p className={`flex items-center justify-between text-xs font-semibold ${metaTone}`}>
        {meta}
        <span className="text-lg transition group-hover:translate-x-1" aria-hidden="true">
          →
        </span>
      </p>
    </button>
  )
}
