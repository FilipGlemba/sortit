import { Card, Emoji } from './ui'

const MEDALS = ['🥇', '🥈', '🥉']

export function Leaderboard({ entries, t, highlightDate, limit = 10 }) {
  return (
    <Card>
      <h2 className="mb-3 text-lg font-bold">{t.leaderboard}</h2>
      {entries.length === 0 ? (
        <p className="text-sm text-slate-500">{t.noScores}</p>
      ) : (
        <ol className="space-y-1.5">
          {entries.slice(0, limit).map((entry, index) => (
            <li
              key={`${entry.date}-${entry.name}`}
              className={`flex items-center gap-3 rounded-xl px-3 py-2 text-sm transition ${
                entry.date === highlightDate ? 'bg-emerald-50 ring-1 ring-emerald-200' : 'odd:bg-slate-50'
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
