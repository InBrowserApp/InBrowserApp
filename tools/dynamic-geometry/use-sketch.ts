import { useEffect, useState } from "react"
import type { Shape } from "./core/model"
import {
  newSketch,
  readSketch,
  serializeSketch,
  type Page,
  type Sketch,
} from "./document"

const key = "dynamic-geometry:v1"

type History = { project: Sketch; past: Sketch[]; future: Sketch[] }

function replacePage(project: Sketch, update: (page: Page) => Page): Sketch {
  return {
    ...project,
    pages: project.pages.map((item, index) =>
      index === project.active ? update(item) : item
    ),
  }
}

function push(past: Sketch[], before: Sketch) {
  return [...past.slice(-59), before]
}

function patchShape(project: Sketch, id: number, fields: Partial<Shape>) {
  return replacePage(project, (page) => ({
    ...page,
    shapes: page.shapes.map((shape) =>
      shape.id === id ? { ...shape, ...fields } : shape
    ),
  }))
}

export function useSketch() {
  const [history, setHistory] = useState<History>(() => ({
    project: newSketch(),
    past: [],
    future: [],
  }))
  const [loaded, setLoaded] = useState(false)
  const { project, past, future } = history
  const page = project.pages[project.active]!

  useEffect(() => {
    try {
      const saved = localStorage.getItem(key)
      if (saved)
        setHistory({ project: readSketch(saved), past: [], future: [] })
    } catch {
      // A browser can disable access to local storage.
    }
    setLoaded(true)
  }, [])

  useEffect(() => {
    if (!loaded) return
    try {
      localStorage.setItem(key, serializeSketch(project))
    } catch {
      // The editor remains available with manual file saves.
    }
  }, [loaded, project])

  function commit(update: (project: Sketch) => Sketch) {
    setHistory((previous) => ({
      project: update(previous.project),
      past: push(previous.past, previous.project),
      future: [],
    }))
  }

  return {
    project,
    shapes: page.shapes,
    recordPosition(id: number, before: Pick<Shape, "position" | "parameter">) {
      setHistory((previous) => ({
        ...previous,
        past: push(previous.past, patchShape(previous.project, id, before)),
        future: [],
      }))
    },
    moveShape(id: number, fields: Pick<Shape, "position" | "parameter">) {
      setHistory((previous) => ({
        ...previous,
        project: patchShape(previous.project, id, fields),
      }))
    },
    commit(shapes: Shape[]) {
      commit((previous) =>
        replacePage(previous, (page) => ({ ...page, shapes }))
      )
    },
    commitProject(next: Sketch) {
      commit(() => next)
    },
    updateShape(id: number, fields: Partial<Shape>) {
      commit((previous) => patchShape(previous, id, fields))
    },
    addPage(duplicate: boolean) {
      commit((previous) => ({
        ...previous,
        active: previous.pages.length,
        pages: [
          ...previous.pages,
          {
            name: "",
            shapes: duplicate ? previous.pages[previous.active]!.shapes : [],
          },
        ],
      }))
    },
    deletePage() {
      commit((previous) => ({
        ...previous,
        pages: previous.pages.filter((_, index) => index !== previous.active),
        active: Math.min(previous.active, previous.pages.length - 2),
      }))
    },
    rename(name: string) {
      if (name !== page.name)
        commit((previous) =>
          replacePage(previous, (page) => ({ ...page, name }))
        )
    },
    goToPage(active: number) {
      setHistory((previous) => ({
        ...previous,
        project: { ...previous.project, active },
      }))
    },
    canUndo: past.length > 0,
    canRedo: future.length > 0,
    undo() {
      setHistory((previous) => {
        const project = previous.past.at(-1)
        if (!project) return previous
        return {
          project,
          past: previous.past.slice(0, -1),
          future: [...previous.future, previous.project],
        }
      })
    },
    redo() {
      setHistory((previous) => {
        const project = previous.future.at(-1)
        if (!project) return previous
        return {
          project,
          past: push(previous.past, previous.project),
          future: previous.future.slice(0, -1),
        }
      })
    },
  }
}
