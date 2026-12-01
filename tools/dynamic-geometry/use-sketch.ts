import { useEffect, useState } from "react"
import type { Shape } from "./core/model"
import { readSketch, serializeSketch } from "./document"

const key = "dynamic-geometry:v1"

export function useSketch() {
  const [shapes, setShapes] = useState<Shape[]>([])
  const [past, setPast] = useState<Shape[][]>([])
  const [future, setFuture] = useState<Shape[][]>([])
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    try {
      const saved = localStorage.getItem(key)
      if (saved) setShapes(readSketch(saved))
    } catch {
      // A browser can disable access to local storage.
    }
    setLoaded(true)
  }, [])

  useEffect(() => {
    if (!loaded) return
    try {
      localStorage.setItem(key, serializeSketch(shapes))
    } catch {
      // The editor remains available with manual file saves.
    }
  }, [loaded, shapes])

  function record(before: Shape[]) {
    setPast((stack) => [...stack.slice(-59), before])
    setFuture([])
  }

  return {
    shapes,
    setShapes,
    record,
    canUndo: past.length > 0,
    canRedo: future.length > 0,
    commit(next: Shape[]) {
      record(shapes)
      setShapes(next)
    },
    undo() {
      const previous = past.at(-1)
      if (!previous) return
      setPast(past.slice(0, -1))
      setFuture([...future, shapes])
      setShapes(previous)
    },
    redo() {
      const next = future.at(-1)
      if (!next) return
      setFuture(future.slice(0, -1))
      setPast([...past, shapes])
      setShapes(next)
    },
  }
}
