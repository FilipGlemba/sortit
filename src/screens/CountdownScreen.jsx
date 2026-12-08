import { useEffect, useState } from 'react'

const STEP_MS = 750

// 3 – 2 – 1 – Štart! pred každým kolom
export function CountdownScreen({ t, onDone }) {
  const steps = ['3', '2', '1', t.go]
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (index >= steps.length) {
      onDone()
      return undefined
    }
    const timeoutId = setTimeout(() => setIndex((current) => current + 1), STEP_MS)
    return () => clearTimeout(timeoutId)
  }, [index, steps.length, onDone])

  const label = steps[Math.min(index, steps.length - 1)]

  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-6 text-center">
      <p className="text-lg font-semibold text-slate-500">{t.getReady}</p>
      <p
        key={label}
        className="animate-count text-8xl font-black text-emerald-600 tabular-nums sm:text-9xl"
        aria-live="assertive"
      >
        {label}
      </p>
    </div>
  )
}
