import { useCallback, useEffect, useReducer, useRef, useState } from 'react'
import { ITEMS } from '../data/items'
import { MODES, SCORING } from '../data/modes'

function shuffle(list) {
  const copy = [...list]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

export function getMultiplier(streak) {
  return Math.min(1 + Math.floor(streak / SCORING.comboStep), SCORING.maxMultiplier)
}

const initialState = {
  status: 'idle', // 'idle' | 'playing' | 'paused' | 'ended'
  mode: MODES.challenge,
  score: 0,
  streak: 0,
  bestStreak: 0,
  correctCount: 0,
  results: [],
  current: null, // { uid, item } – predmet, ktorý práve padá
  queued: null, // ďalší predmet, kým hráč číta vysvetlenie (tréning)
  awaiting: null, // { item, chosen } – tréning čaká na „Pokračovať“
  feedback: null,
  endsAt: null,
  remainingMs: null, // zostávajúci čas počas pauzy
}

// Čistý reducer: celá herná logika na jednom mieste, ľahko sa testuje
function reducer(state, action) {
  switch (action.type) {
    case 'start':
      return {
        ...initialState,
        status: 'playing',
        mode: action.mode,
        current: action.next,
        endsAt: action.mode.durationMs ? action.now + action.mode.durationMs : null,
      }

    case 'answer': {
      if (state.status !== 'playing' || !state.current) return state
      // Zmeškaný predmet sa počíta, len ak ide o ten, ktorý práve padá
      if (action.uid !== undefined && action.uid !== state.current.uid) return state

      const { mode } = state
      const { item } = state.current
      const isCorrect = action.binId === item.bin
      const points = isCorrect ? SCORING.correct * getMultiplier(state.streak) : -SCORING.wrongPenalty
      const streak = isCorrect ? state.streak + 1 : 0
      const results = [...state.results, { item, chosen: action.binId, isCorrect }]
      const reachedLimit = mode.itemLimit !== null && results.length >= mode.itemLimit

      const next = {
        ...state,
        score: Math.max(0, state.score + points),
        streak,
        bestStreak: Math.max(state.bestStreak, streak),
        correctCount: state.correctCount + (isCorrect ? 1 : 0),
        results,
        feedback: { id: state.current.uid, item, chosen: action.binId, isCorrect, points },
      }

      // Tréning: pri chybe zastav a vysvetli
      if (!isCorrect && mode.pauseOnMistake) {
        return { ...next, current: null, queued: action.next, awaiting: { item, chosen: action.binId } }
      }
      if (reachedLimit) return { ...next, status: 'ended', current: null }
      return { ...next, current: action.next }
    }

    case 'continue': {
      if (!state.awaiting) return state
      const reachedLimit = state.mode.itemLimit !== null && state.results.length >= state.mode.itemLimit
      if (reachedLimit) return { ...state, awaiting: null, status: 'ended' }
      return { ...state, awaiting: null, current: state.queued, queued: null, feedback: null }
    }

    case 'pause':
      if (state.status !== 'playing') return state
      return {
        ...state,
        status: 'paused',
        remainingMs: state.endsAt ? Math.max(0, state.endsAt - action.now) : null,
      }

    case 'resume':
      if (state.status !== 'paused') return state
      return {
        ...state,
        status: 'playing',
        endsAt: state.remainingMs !== null ? action.now + state.remainingMs : null,
        remainingMs: null,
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
  const [timeLeft, setTimeLeft] = useState(null)
  const bagRef = useRef([])
  const uidRef = useRef(0)

  // „Vrecko“: všetky predmety sa vystriedajú, kým sa začnú opakovať
  const nextItem = useCallback(() => {
    if (bagRef.current.length === 0) bagRef.current = shuffle(ITEMS)
    uidRef.current += 1
    return { uid: uidRef.current, item: bagRef.current.pop() }
  }, [])

  const start = useCallback(
    (modeId) => {
      const mode = MODES[modeId] ?? MODES.challenge
      bagRef.current = shuffle(ITEMS)
      setTimeLeft(mode.durationMs)
      dispatch({ type: 'start', mode, next: nextItem(), now: Date.now() })
    },
    [nextItem],
  )

  const answer = useCallback((binId) => dispatch({ type: 'answer', binId, next: nextItem() }), [nextItem])
  const miss = useCallback((uid) => dispatch({ type: 'answer', binId: null, uid, next: nextItem() }), [nextItem])
  const proceed = useCallback(() => dispatch({ type: 'continue' }), [])
  const pause = useCallback(() => dispatch({ type: 'pause', now: Date.now() }), [])
  const resume = useCallback(() => dispatch({ type: 'resume', now: Date.now() }), [])
  const reset = useCallback(() => dispatch({ type: 'reset' }), [])

  // Časomiera počíta z reálneho času, takže sa nerozbehne ani pri zaseknutí prehliadača
  useEffect(() => {
    if (state.status !== 'playing' || !state.endsAt) return undefined
    const intervalId = setInterval(() => {
      const remaining = Math.max(0, state.endsAt - Date.now())
      setTimeLeft(remaining)
      if (remaining === 0) dispatch({ type: 'end' })
    }, 100)
    return () => clearInterval(intervalId)
  }, [state.status, state.endsAt])

  const { mode } = state
  const fallDuration = Math.max(mode.minFallS, mode.startFallS - state.correctCount * mode.speedupS)

  return {
    ...state,
    timeLeft,
    fallDuration,
    multiplier: getMultiplier(state.streak),
    start,
    answer,
    miss,
    proceed,
    pause,
    resume,
    reset,
  }
}
