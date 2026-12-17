import { useEffect, useRef, useState } from "react"
import { parseTasks, checklist, type Task } from "./core/tasks"

const key = "tools:online-to-do-list:tasks"
function read() {
  return localStorage.getItem(key) ?? ""
}

export function useList() {
  const saved = useRef("")
  const [list, setList] = useState<Task[] | null>(null)
  const [undo, setUndo] = useState<Task[]>()
  const [warning, setWarning] = useState<"conflict" | "storage" | null>(null)
  useEffect(() => {
    try {
      saved.current = read()
    } catch {
      setWarning("storage")
    }
    setList(parseTasks(saved.current))
    function check(event: StorageEvent) {
      if (event.key !== null && event.key !== key) return
      try {
        if (read() !== saved.current) setWarning("conflict")
      } catch {
        setWarning((current) => current ?? "storage")
      }
    }
    window.addEventListener("storage", check)
    return () => window.removeEventListener("storage", check)
  }, [])

  function update(next: Task[], removed = false) {
    setUndo(removed ? list! : undefined)
    setList(next)
    if (warning === "conflict") return
    try {
      // The other tab's storage event may still be queued.
      if (read() !== saved.current) {
        setWarning("conflict")
        return
      }
      const text = checklist(next)
      if (text) localStorage.setItem(key, text)
      else localStorage.removeItem(key)
      saved.current = text
      setWarning(null)
    } catch {
      setWarning("storage")
    }
  }
  return { tasks: list ?? [], ready: list !== null, warning, undo, update }
}
