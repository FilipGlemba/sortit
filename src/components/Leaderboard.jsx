import { Card, Emoji } from './ui'

const MEDALS = ['🥇', '🥈', '🥉']

export function Leaderboard({ leaderboard, t, highlightId, limit = 10 }) {
  const { entries, status } = leaderboard
  const note = { local: t.leaderboardLocal, error: t.leaderboardError }[status]

  return (
    <Card>
      <div className="mb-3 flex items-baseline justify-between gap-2">
        <h2 className="text-lg font-bold">{t.leaderboard}</h2>
        {note && <p className="text-xs text-slate-500">{note}</p>}
      </div>
      {entries.length === 0 ? (
        <p className="text-sm text-slate-500">{status === 'loading' ? '…' : t.noScores}</p>
      ) : (
        <ol className="space-y-1.5">
          {entries.slice(0, limit).map((entry, index) => (
            <li
              key={entry.id}
              className={`flex items-center gap-3 rounded-xl px-3 py-2 text-sm transition ${
                entry.id === highlightId ? 'bg-emerald-50 ring-1 ring-emerald-200' : 'odd:bg-slate-50'
              }`}
            >
              <span className="w-7 text-center font-bold text-slate-500 tabular-nums">
                {MEDALS[index] ? <Emoji>{MEDALS[index]}</Emoji> : `${index + 1}.`}
              </span>
              <span className="flex-1 truncate font-medium">{entry.name}</span>
              <span className="font-black tabular-nums">{entry.score}</span>
            </li>
          ))}
        </ol>
      )}
    </Card>
  )
}
