import { useEffect, useRef, useState } from "react"

import { initialShots, readDraft } from "./shot-list"
import type { Shot } from "./shot-list"

const storageKey = "inbrowser:shot-list-editor:draft"

export function useShots() {
  const [shots, setShots] = useState(initialShots)
  const [ready, setReady] = useState(false)
  const [storageError, setStorageError] = useState(false)
  const current = useRef(initialShots)
  const lastSaved = useRef<string | null>(null)

  useEffect(() => {
    try {
      const saved = localStorage.getItem(storageKey)
      lastSaved.current = saved
      if (saved !== null) {
        const restored = readDraft(saved)
        current.current = restored
        setShots(restored)
      }
    } catch {
      setStorageError(true)
    }
    setReady(true)
  }, [])

  function change(update: (previous: readonly Shot[]) => Shot[]) {
    const next = update(current.current)
    current.current = next
    setShots(next)

    try {
      if (lastSaved.current !== localStorage.getItem(storageKey))
        throw new Error("A newer shot list exists")
      const serialized = JSON.stringify(next)
      localStorage.setItem(storageKey, serialized)
      lastSaved.current = serialized
      setStorageError(false)
    } catch {
      setStorageError(true)
    }
  }

  return { shots, ready, storageError, change, getShots: () => current.current }
}
