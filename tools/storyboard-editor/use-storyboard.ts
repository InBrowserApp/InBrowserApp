import { useEffect, useState } from "react"

import { loadDraft, saveDraft } from "./draft"
import { initialBoard } from "./storyboard"
import type { Storyboard } from "./storyboard"

type SaveState = "idle" | "saving" | "saved" | "saveFailed"

export function useStoryboard() {
  const [draft, setDraft] = useState(initialBoard)
  const [ready, setReady] = useState(false)
  const [edited, setEdited] = useState(false)
  const [saveState, setSaveState] = useState<SaveState>("idle")

  useEffect(() => {
    let active = true
    void loadDraft()
      .then((stored) => {
        if (active && stored) {
          setDraft(stored)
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

  useEffect(() => {
    if (!edited) return

    let active = true
    function persist() {
      void saveDraft(draft).then(
        () => {
          if (active) setSaveState("saved")
        },
        () => {
          if (active) setSaveState("saveFailed")
        }
      )
    }

    const timer = window.setTimeout(persist, 250)
    function flush() {
      window.clearTimeout(timer)
      persist()
    }

    window.addEventListener("pagehide", flush)
    return () => {
      active = false
      window.clearTimeout(timer)
      window.removeEventListener("pagehide", flush)
    }
  }, [draft, edited])

  function change(update: (board: Storyboard) => Storyboard) {
    setSaveState("saving")
    setEdited(true)
    setDraft(update)
  }

  return { draft, ready, saveState, change }
}
