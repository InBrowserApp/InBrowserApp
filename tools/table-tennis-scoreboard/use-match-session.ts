import { useEffect, useState } from "react"
import { initial, restore, type Match } from "./core/match"

const storageKey = "tools:table-tennis-scoreboard"
export function useMatchSession() {
  const [state, set] = useState<Match | null>(null)
  const [previous, remember] = useState<Match | null>(null)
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
  }, [unavailable])
  useEffect(() => {
    if (!state || unavailable) return
    try {
      sessionStorage.setItem(storageKey, JSON.stringify(state))
    } catch {
      setUnavailable(true)
    }
  }, [state, unavailable])

  return { state, set, previous, remember, unavailable }
}
