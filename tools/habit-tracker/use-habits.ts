import { useState, useRef, useEffect } from "react"
import { localDay, parseHabits, type Habit } from "./core/history"

const key = "tools:habit-tracker:habits"
const read = () => localStorage.getItem(key) ?? ""

export function useHabits() {
  const [today, setToday] = useState<number>()
  const [habits, setHabits] = useState<Habit[]>([])
  const [undo, setUndo] = useState<Habit[]>()
  const [warning, setWarning] = useState<"conflict" | "storage">()
  const saved = useRef("")
  useEffect(() => {
    let timer: number
    function refresh() {
      const now = new Date()
      setToday(localDay(now))
      window.clearTimeout(timer)
      const midnight = new Date(
        now.getFullYear(),
        now.getMonth(),
        now.getDate() + 1
      )
      timer = window.setTimeout(refresh, midnight.getTime() - now.getTime())
    }
    refresh()
    try {
      const raw = read()
      setHabits(parseHabits(raw))
      saved.current = raw
    } catch {
      setWarning("storage")
    }
    function check(event: StorageEvent) {
      if (event.key !== null && event.key !== key) return
      try {
        if (read() !== saved.current) setWarning("conflict")
      } catch {
        setWarning((current) => current ?? "storage")
      }
    }
    window.addEventListener("storage", check)
    window.addEventListener("focus", refresh)
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener("storage", check)
      window.removeEventListener("focus", refresh)
    }
  }, [])
  function update(next: Habit[], removed = false) {
    setHabits(next)
    setUndo(removed ? habits : undefined)
    if (warning === "conflict") return
    try {
      if (read() !== saved.current) {
        setWarning("conflict")
        return
      }
      const value = next.length ? JSON.stringify(next) : ""
      if (value) localStorage.setItem(key, value)
      else localStorage.removeItem(key)
      saved.current = value
      setWarning(undefined)
    } catch {
      setWarning("storage")
    }
  }
  return { habits, today, warning, undo, update }
}
