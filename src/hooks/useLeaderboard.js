import { useCallback, useState } from 'react'

// Lokálny rebríček (len v tomto prehliadači). Pre rebríček celej triedy
// naprieč mobilmi treba neskôr backend, napr. Supabase.
const STORAGE_KEY = 'sortit:leaderboard:v1'
const MAX_ENTRIES = 10
const MAX_NAME_LENGTH = 16

function isValidEntry(entry) {
  return entry && typeof entry.name === 'string' && Number.isFinite(entry.score)
}

function readEntries() {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]')
    return Array.isArray(parsed) ? parsed.filter(isValidEntry) : []
  } catch {
    return [] // localStorage môže byť vypnutý alebo poškodený
  }
}

export function useLeaderboard() {
  const [entries, setEntries] = useState(readEntries)

  const addEntry = useCallback(
    (rawName, score) => {
      const name = rawName.trim().slice(0, MAX_NAME_LENGTH) || 'Anonym'
      const entry = { name, score, date: Date.now() }
      const next = [...entries, entry]
        .sort((a, b) => b.score - a.score)
        .slice(0, MAX_ENTRIES)

      setEntries(next)
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
      } catch {
        // Uloženie zlyhalo – rebríček ostane aspoň do zatvorenia stránky
      }
      return entry.date // podľa dátumu vieme zvýrazniť práve uložený záznam
    },
    [entries],
  )

  return { entries, addEntry, maxNameLength: MAX_NAME_LENGTH }
}
