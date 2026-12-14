import { Emoji } from './ui'

// Panel „Naša trieda“ pre živý rebríček na projektore
export function ClassStats({ stats, t, lang }) {
  if (!stats || stats.games === 0) {
    return <p className="text-center text-sm text-emerald-100/80">{t.statsNoData}</p>
  }

  return (
    <section aria-labelledby="class-stats-title">
      <h2 id="class-stats-title" className="mb-3 text-sm font-semibold text-emerald-100">
        {t.statsTitle}
      </h2>
      <div className="grid gap-2.5 sm:grid-cols-3">
        <StatTile value={stats.sorted} label={t.statsSorted} />
        <StatTile value={stats.accuracy !== null ? `${stats.accuracy} %` : '–'} label={t.statsAccuracy} />
        {stats.improvement ? (
          <StatTile
            value={`${stats.improvement.first} → ${stats.improvement.later} %`}
            label={t.statsImprovement}
            highlight={stats.improvement.later > stats.improvement.first}
          />
        ) : (
          <StatTile value={stats.games} label={t.livePlayers(stats.games)} />
        )}
      </div>

      {stats.mistakes.length > 0 && (
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className="text-sm text-emerald-100">{t.statsMistakes}:</span>
          {stats.mistakes.map(({ item, count }) => (
            <span key={item.id} className="inline-flex items-center gap-1.5 rounded-full bg-black/20 px-3 py-1 text-sm">
              <Emoji>{item.emoji}</Emoji>
              {item.name[lang]}
              <span className="font-bold tabular-nums text-amber-300">×{count}</span>
            </span>
          ))}
        </div>
      )}
    </section>
  )
}

function StatTile({ value, label, highlight = false }) {
  return (
    <div className={`rounded-2xl px-4 py-3 ${highlight ? 'bg-amber-300 text-amber-950' : 'bg-white/10'}`}>
      <p className="text-3xl font-black tabular-nums">{value}</p>
      <p className={`text-xs ${highlight ? 'text-amber-900' : 'text-emerald-100'}`}>{label}</p>
    </div>
  )
}
