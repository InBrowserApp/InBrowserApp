import type { Pattern } from "./pattern"

export type History = { past: Pattern[]; present: Pattern; future: Pattern[] }
export type HistoryAction =
  | { type: "replace" | "update" | "continue"; pattern: Pattern }
  | { type: "undo" | "redo" }

export function makeHistory(present: Pattern): History {
  return { past: [], present, future: [] }
}

export function reduceHistory(state: History, action: HistoryAction): History {
  const { past, present, future } = state
  switch (action.type) {
    case "replace":
      return makeHistory(action.pattern)
    case "update":
      return action.pattern === present
        ? state
        : {
            past: [...past.slice(-49), present],
            present: action.pattern,
            future: [],
          }
    case "continue":
      return { ...state, present: action.pattern }
    case "undo":
      return past.length
        ? {
            past: past.slice(0, -1),
            present: past.at(-1)!,
            future: [present, ...future],
          }
        : state
    case "redo":
      return future.length
        ? {
            past: [...past, present],
            present: future[0]!,
            future: future.slice(1),
          }
        : state
  }
}
