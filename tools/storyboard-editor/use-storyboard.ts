import { useEffect, useRef, useState } from "react"

import { loadDraft, saveDraft } from "./draft"
import { initialBoard } from "./storyboard"
import type { Storyboard } from "./storyboard"

type SaveState = "idle" | "saving" | "saved" | "saveFailed"

function protectPendingSave(event: BeforeUnloadEvent) {
  event.preventDefault()
  event.returnValue = true
}

export function useStoryboard() {
  const [draft, setDraft] = useState(initialBoard)
  const [ready, setReady] = useState(false)
  const [saveState, setSaveState] = useState<SaveState>("idle")
  const current = useRef(initialBoard)
  const revision = useRef<string | null>(null)
  const pending = useRef<Storyboard | null>(null)
  const saving = useRef(false)

  useEffect(() => {
    let active = true
    void loadDraft()
      .then((stored) => {
        if (active && stored) {
          revision.current = stored.revision
          current.current = stored.board
          setDraft(stored.board)
          setSaveState("saved")
        }
      })
      .catch(() => {
        if (active) setSaveState("saveFailed")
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
      setSaveState("saved")
    } catch {
      pending.current = null
      setSaveState("saveFailed")
    } finally {
      saving.current = false
      window.removeEventListener("beforeunload", protectPendingSave)
    }
  }

  function change(update: (board: Storyboard) => Storyboard) {
    const next = update(current.current)
    current.current = next
    pending.current = next
    setDraft(next)
    setSaveState("saving")
    void savePending()
  }

  return { draft, ready, saveState, change, getDraft: () => current.current }
}
