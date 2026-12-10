import { ITEMS } from '../data/items'

const ITEM_BY_ID = Object.fromEntries(ITEMS.map((item) => [item.id, item]))

function accuracyOf(rows) {
  const total = rows.reduce((sum, row) => sum + (row.total ?? 0), 0)
  if (total === 0) return null
  const correct = rows.reduce((sum, row) => sum + (row.correct ?? 0), 0)
  return Math.round((correct / total) * 100)
}

// Zo zoznamu uložených hier spočíta štatistiky triedy (čistá funkcia – ľahko sa testuje)
export function computeClassStats(rows, topMistakes = 3) {
  const withDetails = rows.filter((row) => Number.isFinite(row.total) && row.total > 0)

  const mistakeCounts = new Map()
  withDetails.forEach((row) =>
    (row.mistakes ?? []).forEach((id) => mistakeCounts.set(id, (mistakeCounts.get(id) ?? 0) + 1)),
  )
  const mistakes = [...mistakeCounts.entries()]
    .filter(([id]) => ITEM_BY_ID[id])
    .sort((a, b) => b[1] - a[1])
    .slice(0, topMistakes)
    .map(([id, count]) => ({ item: ITEM_BY_ID[id], count }))

  const firstTries = withDetails.filter((row) => row.attempt === 1)
  const laterTries = withDetails.filter((row) => row.attempt > 1)

  return {
    games: withDetails.length,
    sorted: withDetails.reduce((sum, row) => sum + (row.correct ?? 0), 0),
    accuracy: accuracyOf(withDetails),
    mistakes,
    // Zlepšenie ukážeme, len keď máme oba typy pokusov
    improvement:
      firstTries.length > 0 && laterTries.length > 0
        ? { first: accuracyOf(firstTries), later: accuracyOf(laterTries) }
        : null,
  }
}
