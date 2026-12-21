// Spoločný rebríček cez Supabase REST API (PostgREST) – čistý fetch, žiadna knižnica.
// Kľúče sú v .env.local (lokálne) a vo Vercel → Settings → Environment Variables.

import { SUPABASE_PUBLISHABLE_KEY, SUPABASE_URL } from './supabaseConfig'

const BASE_URL = (import.meta.env.VITE_SUPABASE_URL || SUPABASE_URL)?.replace(/\/$/, '')
const API_KEY = import.meta.env.VITE_SUPABASE_KEY || SUPABASE_PUBLISHABLE_KEY

export const isSharedLeaderboard = Boolean(BASE_URL && API_KEY)

function headers(extra = {}) {
  const result = { apikey: API_KEY, 'Content-Type': 'application/json', ...extra }
  // Starý „anon“ kľúč je JWT a posiela sa aj ako Bearer; nový „publishable“ kľúč stačí v apikey
  if (API_KEY?.startsWith('eyJ')) result.Authorization = `Bearer ${API_KEY}`
  return result
}

async function request(path, options = {}) {
  const response = await fetch(`${BASE_URL}/rest/v1/${path}`, options)
  if (!response.ok) throw new Error(`Supabase ${response.status}: ${await response.text()}`)
  return response.json()
}

// Číta sa pohľad `leaderboard`: meno vráti len 3 hodiny po hre, potom „Hráč <id>“.
// Najlepšie skóre; `since` = len výsledky od daného času (napr. od začiatku hodiny)
export function fetchTopScores({ limit = 10, since } = {}) {
  const params = new URLSearchParams({
    select: 'id,name,score,accuracy,created_at',
    order: 'score.desc,created_at.asc',
    limit: String(limit),
  })
  if (since) params.append('created_at', `gte.${since.toISOString()}`)
  return request(`leaderboard?${params}`, { headers: headers() })
}

// Vráti len id – stĺpec name verejný kľúč čítať nesmie
export async function submitScore({ name, score, accuracy, correct, total, mistakes, attempt }) {
  const [row] = await request('scores?select=id', {
    method: 'POST',
    headers: headers({ Prefer: 'return=representation' }),
    body: JSON.stringify({ name, score, accuracy, correct, total, mistakes, attempt }),
  })
  return row
}

// Podklady pre štatistiky triedy (všetky hry od začiatku kola)
export function fetchRoundStats({ since, limit = 500 } = {}) {
  const params = new URLSearchParams({ select: 'correct,total,mistakes,attempt,accuracy', limit: String(limit) })
  if (since) params.append('created_at', `gte.${since.toISOString()}`)
  return request(`scores?${params}`, { headers: headers() })
}
