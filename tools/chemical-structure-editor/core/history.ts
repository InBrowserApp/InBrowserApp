import type { Graph } from "./graph"

type History = { past: Graph[]; current: Graph; future: Graph[] }
export type HistoryAction =
  | { type: "undo" | "redo" }
  | { type: "save"; graph: Graph }

export function initHistory(graph: Graph): History {
  return { past: [], current: graph, future: [] }
}

export function updateHistory(
  history: History,
  action: HistoryAction
): History {
  const { past, current, future } = history
  if (action.type === "save") {
    if (action.graph === current) return history
    return { past: [...past, current], current: action.graph, future: [] }
  }
  if (action.type === "undo") {
    const previous = past.at(-1)
    if (!previous) return history
    return {
      past: past.slice(0, -1),
      current: previous,
      future: [current, ...future],
    }
  }
  const [next, ...rest] = future
  if (!next) return history
  return { past: [...past, current], current: next, future: rest }
}
