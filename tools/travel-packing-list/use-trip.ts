import { useState, useRef, useEffect } from "react"
import { restore, initial, type Trip } from "./core/list"

export function useTrip(lang: string) {
  const key = "tools:travel-packing-list:" + lang
  const [trip, setTrip] = useState(initial)
  const [undo, setUndo] = useState<Trip>()
  const [ready, setReady] = useState(false)
  const [warning, setWarning] = useState(false)
  const saved = useRef<string | null>(null)
  useEffect(() => {
    function sync(event?: StorageEvent) {
      if (event?.key && event.key !== key) return
      try {
        const raw = localStorage.getItem(key)
        if (event && saved.current === raw) return
        saved.current = raw
        setTrip(restore(raw))
        setUndo(undefined)
        setWarning(false)
      } catch {
        setWarning(true)
      }
    }
    sync()
    setReady(true)
    window.addEventListener("storage", sync)
    return () => window.removeEventListener("storage", sync)
  }, [key])
  function update(next: Trip, remember = false) {
    try {
      // A storage event from another tab may still be queued.
      const current = localStorage.getItem(key)
      if (current !== saved.current) {
        saved.current = current
        setTrip(restore(current))
        setUndo(undefined)
        return false
      }
      const raw = next === initial ? null : JSON.stringify(next)
      if (raw === null) localStorage.removeItem(key)
      else localStorage.setItem(key, raw)
      saved.current = raw
      setWarning(false)
    } catch {
      setWarning(true)
    }
    setUndo(remember ? trip : undefined)
    setTrip(next)
    return true
  }
  return { trip, ready, warning, update, undo }
}
