import { useCallback, useState } from 'react'

// Jednoduchý áno/nie príznak uložený v prehliadači (napr. „návod už videl“)
export function useStoredFlag(key) {
  const [value, setValue] = useState(() => {
    try {
      return localStorage.getItem(key) === '1'
    } catch {
      return false
    }
  })

  const setTrue = useCallback(() => {
    setValue(true)
    try {
      localStorage.setItem(key, '1')
    } catch {
      // bez localStorage sa návod ukáže znova – nevadí
    }
  }, [key])

  return [value, setTrue]
}
