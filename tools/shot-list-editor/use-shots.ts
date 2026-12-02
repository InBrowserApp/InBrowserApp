import { useEffect, useRef, useState } from "react"

import { loadDraft, saveDraft } from "./draft"
import { initialShots } from "./shot-list"
import type { Shot } from "./shot-list"

function protectPendingSave(event: BeforeUnloadEvent) {
  event.preventDefault()
  event.returnValue = true
}

export function useShots() {
  const [shots, setShots] = useState(initialShots)
  const [ready, setReady] = useState(false)
  const [storageError, setStorageError] = useState(false)
  const current = useRef(initialShots)
  const revision = useRef<string | null>(null)
  const pending = useRef<Shot[] | null>(null)
  const saving = useRef(false)

  useEffect(() => {
    let active = true
    void loadDraft()
      .then((stored) => {
        if (active && stored) {
          revision.current = stored.revision
          current.current = stored.shots
          setShots(stored.shots)
        }
      })
      .catch(() => {
        if (active) setStorageError(true)
      })
      .finally(() => {
        if (active) setReady(true)
      })
    return () => {
      active = false
    }
  }, [])

  async function savePending() {
    if (saving.current) return
    saving.current = true
    window.addEventListener("beforeunload", protectPendingSave)
    try {
      while (pending.current) {
        const next = pending.current
        pending.current = null
        revision.current = await saveDraft(next, revision.current)
      }
      setStorageError(false)
    } catch {
      pending.current = null
      setStorageError(true)
    } finally {
      saving.current = false
      window.removeEventListener("beforeunload", protectPendingSave)
    }
  }

  function change(update: (previous: readonly Shot[]) => Shot[]) {
    const next = update(current.current)
    current.current = next
    pending.current = next
    setShots(next)
    void savePending()
  }

  return { shots, ready, storageError, change, getShots: () => current.current }
}
