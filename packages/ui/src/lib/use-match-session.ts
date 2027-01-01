import { useEffect, useState } from "react"
export function useMatchSession<T extends object>(
  storageKey: string,
  initial: T,
  restore: (raw: string | null) => T
) {
  const [state, set] = useState<T | null>(null)
  const [previous, remember] = useState<T | null>(null)
  const [unavailable, setUnavailable] = useState(false)
  useEffect(() => {
    if (unavailable) return
    function load() {
      try {
        set(restore(sessionStorage.getItem(storageKey)))
        remember(null)
      } catch {
        setUnavailable(true)
        set((current) => current ?? initial)
      }
    }
    load()
    function resume(event: PageTransitionEvent) {
      if (event.persisted) load()
    }
    window.addEventListener("pageshow", resume)
    return () => window.removeEventListener("pageshow", resume)
  }, [storageKey, initial, restore, unavailable])
  useEffect(() => {
    if (!state || unavailable) return
    try {
      sessionStorage.setItem(storageKey, JSON.stringify(state))
    } catch {
      setUnavailable(true)
    }
  }, [storageKey, state, unavailable])

  return { state, set, previous, remember, unavailable }
}
