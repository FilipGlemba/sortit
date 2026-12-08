import { useCallback, useEffect, useReducer, useRef, useState } from 'react'
import { ITEMS } from '../data/items'

// Herné konštanty – tu sa ladí obtiažnosť
export const GAME_DURATION_MS = 60_000
const POINTS_CORRECT = 10
const PENALTY_WRONG = 5
const COMBO_STEP = 5 // každých 5 správnych v rade = násobič o 1 vyšší
const MAX_MULTIPLIER = 3
const START_FALL_S = 4.5 // ako dlho padá prvý predmet
const MIN_FALL_S = 1.8 // najrýchlejšie padanie
const FALL_SPEEDUP_S = 0.12 // o koľko sa zrýchli po každej správnej odpovedi

function shuffle(list) {
  const copy = [...list]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

export function getMultiplier(streak) {
  return Math.min(1 + Math.floor(streak / COMBO_STEP), MAX_MULTIPLIER)
}

const initialState = {
  status: 'idle', // 'idle' | 'playing' | 'ended'
  score: 0,
  streak: 0,
  bestStreak: 0,
  correctCount: 0,
  results: [],
  current: null, // { uid, item }
  feedback: null,
  endsAt: 0,
}

// Čistý reducer: všetka herná logika na jednom mieste, ľahko sa testuje
function reducer(state, action) {
  switch (action.type) {
    case 'start':
      return { ...initialState, status: 'playing', current: action.next, endsAt: action.endsAt }

    case 'answer': {
      if (state.status !== 'playing' || !state.current) return state
      // Zmeškaný predmet sa počíta, len ak ide o ten, ktorý práve padá
      if (action.uid !== undefined && action.uid !== state.current.uid) return state

      const { item } = state.current
      const isCorrect = action.binId === item.bin
      const points = isCorrect ? POINTS_CORRECT * getMultiplier(state.streak) : -PENALTY_WRONG
      const streak = isCorrect ? state.streak + 1 : 0

      return {
        ...state,
        score: Math.max(0, state.score + points),
        streak,
        bestStreak: Math.max(state.bestStreak, streak),
        correctCount: state.correctCount + (isCorrect ? 1 : 0),
        results: [...state.results, { item, chosen: action.binId, isCorrect }],
        feedback: { id: state.current.uid, item, chosen: action.binId, isCorrect, points },
        current: action.next,
      }
    }

    case 'end':
      return state.status === 'playing' ? { ...state, status: 'ended', current: null } : state

    case 'reset':
      return initialState

    default:
      return state
  }
}

export function useGame() {
  const [state, dispatch] = useReducer(reducer, initialState)
  const [timeLeft, setTimeLeft] = useState(GAME_DURATION_MS)
  const bagRef = useRef([])
  const uidRef = useRef(0)

  // „Vrecko“: všetky predmety sa vystriedajú, kým sa začnú opakovať
  const nextItem = useCallback(() => {
    if (bagRef.current.length === 0) bagRef.current = shuffle(ITEMS)
    uidRef.current += 1
    return { uid: uidRef.current, item: bagRef.current.pop() }
  }, [])

  const start = useCallback(() => {
    bagRef.current = shuffle(ITEMS)
    setTimeLeft(GAME_DURATION_MS)
    dispatch({ type: 'start', next: nextItem(), endsAt: Date.now() + GAME_DURATION_MS })
  }, [nextItem])

  const answer = useCallback((binId) => dispatch({ type: 'answer', binId, next: nextItem() }), [nextItem])

  // Predmet dopadol bez odpovede
  const miss = useCallback((uid) => dispatch({ type: 'answer', binId: null, uid, next: nextItem() }), [nextItem])

  const reset = useCallback(() => dispatch({ type: 'reset' }), [])

  // Časomiera počíta z reálneho času, takže sa nerozbehne ani pri zaseknutí prehliadača
  useEffect(() => {
    if (state.status !== 'playing') return undefined
    const intervalId = setInterval(() => {
      const remaining = Math.max(0, state.endsAt - Date.now())
      setTimeLeft(remaining)
      if (remaining === 0) dispatch({ type: 'end' })
    }, 100)
    return () => clearInterval(intervalId)
  }, [state.status, state.endsAt])

  const fallDuration = Math.max(MIN_FALL_S, START_FALL_S - state.correctCount * FALL_SPEEDUP_S)

  return { ...state, timeLeft, fallDuration, multiplier: getMultiplier(state.streak), start, answer, miss, reset }
}
