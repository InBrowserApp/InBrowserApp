import type { Diagram } from "./diagram"

type History = { previous: Diagram[]; present: Diagram; next: Diagram[] }
type Action = { type: "undo" | "redo" } | { type: "edit"; diagram: Diagram }

export function initHistory(present: Diagram): History {
  return { previous: [], present, next: [] }
}

export function updateHistory(history: History, action: Action): History {
  const { previous, present, next } = history
  if (action.type === "edit") {
    if (action.diagram === present) return history
    return {
      previous: [...previous, present],
      present: action.diagram,
      next: [],
    }
  }
  if (action.type === "undo") {
    const diagram = previous.at(-1)
    if (!diagram) return history
    return {
      previous: previous.slice(0, -1),
      present: diagram,
      next: [present, ...next],
    }
  }
  const [diagram, ...later] = next
  if (!diagram) return history
  return { previous: [...previous, present], present: diagram, next: later }
}
