import { useCallback, useEffect, useState } from 'react'
import { sanitizePlayerName } from '../lib/nameFilter'
import { fetchTopScores, isSharedLeaderboard, submitScore } from '../lib/scoresApi'

// Rebríček: spoločný (Supabase), ak sú nastavené kľúče; inak lokálny v prehliadači.
const STORAGE_KEY = 'sortit:leaderboard:v1'
const MAX_ENTRIES = 10
const MAX_NAME_LENGTH = 16

function readLocal() {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]')
    return Array.isArray(parsed)
      ? parsed
          .filter((entry) => entry && typeof entry.name === 'string' && Number.isFinite(entry.score))
          .map((entry) => ({ ...entry, id: entry.id ?? `local-${entry.date}` }))
      : []
  } catch {
    return []
  }
}

function writeLocal(entries) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries))
  } catch {
    // bez localStorage ostane rebríček len do zatvorenia stránky
  }
}

function addLocal(entries, entry) {
  return [...entries, entry].sort((a, b) => b.score - a.score).slice(0, MAX_ENTRIES)
}

export function useLeaderboard() {
  const [entries, setEntries] = useState(() => (isSharedLeaderboard ? [] : readLocal()))
  // 'local' | 'loading' | 'online' | 'error'
  const [status, setStatus] = useState(isSharedLeaderboard ? 'loading' : 'local')

  const refresh = useCallback(async () => {
    if (!isSharedLeaderboard) return
    try {
      setEntries(await fetchTopScores({ limit: MAX_ENTRIES }))
      setStatus('online')
    } catch (error) {
      console.error(error)
      setStatus('error')
    }
  }, [])

  // Prvé načítanie zo servera (cancelled = ak sa komponent medzitým zruší, výsledok zahodíme)
  useEffect(() => {
    if (!isSharedLeaderboard) return undefined
    let cancelled = false
    fetchTopScores({ limit: MAX_ENTRIES })
      .then((rows) => {
        if (cancelled) return
        setEntries(rows)
        setStatus('online')
      })
      .catch((error) => {
        console.error(error)
        if (!cancelled) setStatus('error')
      })
    return () => {
      cancelled = true
    }
  }, [])

  // Vráti id uloženého záznamu (na zvýraznenie v rebríčku)
  const addEntry = useCallback(
    async (rawName, score, accuracy, details = {}) => {
      // Filter nevhodných mien – na projektore uvidí meno celá trieda aj učiteľka
      const name = sanitizePlayerName(rawName.trim().slice(0, MAX_NAME_LENGTH) || 'Anonym')

      if (isSharedLeaderboard) {
        try {
          const row = await submitScore({ name, score, accuracy, ...details })
          await refresh()
          return row.id
        } catch (error) {
          console.error(error)
          setStatus('error')
          // Záloha: keď nejde internet, uložíme aspoň lokálne
        }
      }

      const entry = { id: `local-${Date.now()}`, name, score, accuracy, date: Date.now() }
      const next = addLocal(readLocal(), entry)
      writeLocal(next)
      if (!isSharedLeaderboard) setEntries(next)
      return entry.id
    },
    [refresh],
  )

  return { entries, addEntry, status, refresh, maxNameLength: MAX_NAME_LENGTH }
}
