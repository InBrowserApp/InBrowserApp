import { useState, useEffect } from "react"
import { restore, initial, type Trip } from "./core/list"
export function useTrip(lang: string) {
  const key = "tools:travel-packing-list:" + lang
  const [trip, setTrip] = useState(initial)
  const [undo, setUndo] = useState<Trip>()
  const [ready, setReady] = useState(false)
  const [warning, setWarning] = useState(false)
  useEffect(() => {
    try {
      setTrip(restore(localStorage.getItem(key)))
    } catch {
      setWarning(true)
    }
    setReady(true)
  }, [key])
  function update(next: Trip, remember = false) {
    setUndo(remember ? trip : undefined)
    setTrip(next)
    try {
      if (next === initial) localStorage.removeItem(key)
      else localStorage.setItem(key, JSON.stringify(next))
      setWarning(false)
    } catch {
      setWarning(true)
    }
  }
  return { trip, ready, warning, update, undo }
}
