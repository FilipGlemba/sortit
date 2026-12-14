import { useEffect, useRef, useState } from 'react'
import { ClassStats } from '../components/ClassStats'
import { Emoji, Logo } from '../components/ui'
import { computeClassStats } from '../lib/classStats'
import { fetchRoundStats, fetchTopScores, isSharedLeaderboard } from '../lib/scoresApi'

const POLL_MS = 3000 // projektor sa pýta na nové skóre každé 3 sekundy
const PUBLIC_URL = 'sortit-mu.vercel.app'
const MEDALS = ['🥇', '🥈', '🥉']

// Obrazovka na projektor (adresa …/#live): QR kód + živé poradie triedy
export function LiveBoardScreen({ t, lang, onToggleLang }) {
  const [roundStart, setRoundStart] = useState(() => new Date()) // začiatok aktuálneho kola
  const [showAllTime, setShowAllTime] = useState(false)
  const since = showAllTime ? null : roundStart
  const [entries, setEntries] = useState([])
  const [hasError, setHasError] = useState(false)
  const [stats, setStats] = useState(null)
  const [hiddenIds, setHiddenIds] = useState(() => new Set()) // skryté len na tomto projektore
  const [leaderBanner, setLeaderBanner] = useState(null)
  const leaderIdRef = useRef(null)

  const visibleEntries = entries.filter((entry) => !hiddenIds.has(entry.id)).slice(0, 8)
  const leader = visibleEntries[0]

  // „Nový líder!“ – len keď sa prvé miesto zmení počas kola (nie pri prvom načítaní)
  useEffect(() => {
    const previousId = leaderIdRef.current
    leaderIdRef.current = leader?.id ?? null
    if (!leader || previousId === null || previousId === leader.id) return undefined
    setLeaderBanner({ key: leader.id, name: leader.name, score: leader.score })
    return undefined
  }, [leader])

  function hideEntry(id) {
    setHiddenIds((current) => new Set(current).add(id))
  }

  useEffect(() => {
    if (!isSharedLeaderboard) return undefined
    let cancelled = false

    async function load() {
      try {
        const [rows, statRows] = await Promise.all([fetchTopScores({ limit: 30, since }), fetchRoundStats({ since })])
        if (!cancelled) {
          setEntries(rows)
          setStats(computeClassStats(statRows))
          setHasError(false)
        }
      } catch (error) {
        console.error(error)
        if (!cancelled) setHasError(true)
      }
    }

    load()
    const intervalId = setInterval(load, POLL_MS)
    return () => {
      cancelled = true
      clearInterval(intervalId)
    }
  }, [since])

  return (
    <div className="fixed inset-0 overflow-auto bg-linear-to-br from-emerald-950 via-emerald-900 to-teal-900 text-white">
      {leaderBanner && (
        <div key={leaderBanner.key} className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center p-6" role="status">
          <div onAnimationEnd={() => setLeaderBanner(null)} className="animate-leader rounded-[2rem] bg-amber-300 px-10 py-8 text-center text-amber-950 shadow-2xl shadow-black/40">
            <p className="text-2xl font-bold">
              <Emoji>👑</Emoji> {t.liveNewLeader}
            </p>
            <p className="mt-2 text-6xl font-black">{leaderBanner.name}</p>
            <p className="mt-1 text-3xl font-black tabular-nums">{leaderBanner.score}</p>
          </div>
        </div>
      )}
      <div className="mx-auto grid min-h-full max-w-7xl items-center gap-10 p-6 sm:p-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        {/* Ľavá strana: QR kód a výzva */}
        <section className="flex flex-col items-center gap-6 text-center lg:items-start lg:text-left">
          <div className="rounded-3xl bg-white px-5 py-3">
            <Logo size="sm" />
          </div>
          <h1 className="text-5xl font-black tracking-tight text-balance lg:text-6xl">{t.liveTitle}</h1>
          <p className="max-w-md text-xl text-emerald-100">{t.liveSubtitle}</p>
          <img
            src="./qr.png"
            alt={`QR: ${PUBLIC_URL}`}
            className="size-56 rounded-3xl bg-white p-3 shadow-2xl shadow-black/30 lg:size-72"
          />
          <p className="font-mono text-xl font-semibold text-emerald-200">{PUBLIC_URL}</p>
        </section>

        {/* Pravá strana: poradie */}
        <section className="rounded-[2rem] bg-white/10 p-5 ring-1 ring-white/15 backdrop-blur sm:p-8">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex rounded-2xl bg-black/20 p-1" role="group">
              <TabButton active={!showAllTime} onClick={() => setShowAllTime(false)}>
                {t.liveRound}
              </TabButton>
              <TabButton active={showAllTime} onClick={() => setShowAllTime(true)}>
                {t.liveAllTime}
              </TabButton>
            </div>
            <p className="text-sm text-emerald-100 tabular-nums">
              {visibleEntries.length} {t.livePlayers(visibleEntries.length)}
              {hiddenIds.size > 0 && (
                <button type="button" className="ml-3 underline underline-offset-2 hover:text-white" onClick={() => setHiddenIds(new Set())}>
                  {t.liveShowHidden} ({hiddenIds.size})
                </button>
              )}
            </p>
          </div>

          {!isSharedLeaderboard && <p className="py-16 text-center text-xl text-emerald-100">{t.liveNotConfigured}</p>}
          {isSharedLeaderboard && hasError && (
            <p className="mb-3 rounded-xl bg-red-500/20 px-4 py-2 text-sm text-red-100">{t.leaderboardError}</p>
          )}
          {isSharedLeaderboard && visibleEntries.length === 0 && !hasError && (
            <p className="animate-hint py-16 text-center text-2xl text-emerald-100">{t.liveWaiting}</p>
          )}

          <ol className="space-y-2.5" aria-live="polite">
            {visibleEntries.map((entry, index) => (
              <li
                key={entry.id}
                className={`flex animate-fade-in items-center gap-4 rounded-2xl px-5 py-3.5 ${
                  index === 0 ? 'bg-amber-300 text-amber-950 shadow-lg shadow-amber-500/20' : 'bg-white/10'
                }`}
              >
                <span className="w-12 text-center text-3xl font-black tabular-nums">
                  {MEDALS[index] ? <Emoji>{MEDALS[index]}</Emoji> : index + 1}
                </span>
                <span className="flex-1 truncate text-2xl font-bold">{entry.name}</span>
                {entry.accuracy !== null && (
                  <span className="hidden text-base opacity-75 tabular-nums sm:inline">{entry.accuracy}%</span>
                )}
                <span className="text-3xl font-black tabular-nums">{entry.score}</span>
                <button
                  type="button"
                  onClick={() => hideEntry(entry.id)}
                  aria-label={`${t.liveHide}: ${entry.name}`}
                  title={t.liveHide}
                  className="rounded-lg px-2 py-1 text-sm opacity-40 transition hover:bg-black/20 hover:opacity-100 focus-visible:opacity-100"
                >
                  ✕
                </button>
              </li>
            ))}
          </ol>

          {isSharedLeaderboard && (
            <div className="mt-6 border-t border-white/10 pt-5">
              <ClassStats stats={stats} t={t} lang={lang} />
            </div>
          )}

          <div className="mt-6 flex flex-wrap justify-between gap-2">
            <LiveAction
              onClick={() => {
                setRoundStart(new Date())
                setShowAllTime(false)
              }}
            >
              ↻ {t.liveNewRound}
            </LiveAction>
            <div className="flex gap-2">
              <LiveAction onClick={onToggleLang} lang={lang === 'sk' ? 'en' : 'sk'}>
                {t.language}
              </LiveAction>
              <a href="#" className={LIVE_ACTION_CLASSES}>
                {t.liveBack}
              </a>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}

function TabButton({ active, children, ...props }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${
        active ? 'bg-white text-emerald-900 shadow' : 'text-emerald-100 hover:text-white'
      }`}
      {...props}
    >
      {children}
    </button>
  )
}

const LIVE_ACTION_CLASSES =
  'inline-flex min-h-9 items-center gap-1.5 rounded-2xl px-3 text-sm font-semibold text-emerald-100 transition hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-white'

function LiveAction(props) {
  return <button type="button" className={LIVE_ACTION_CLASSES} {...props} />
}
