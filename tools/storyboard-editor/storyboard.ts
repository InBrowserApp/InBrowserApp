export type Panel = {
  id: string
  image: string | null
  notes: string
}

export type Storyboard = {
  kind: "inbrowser-storyboard"
  version: 1
  title: string
  panels: Panel[]
}

export function blankPanel(id: string): Panel {
  return { id, image: null, notes: "" }
}

export const initialBoard: Storyboard = {
  kind: "inbrowser-storyboard",
  version: 1,
  title: "",
  panels: [blankPanel("first-panel")],
}

const imageData = /^data:image\/(?:jpeg|png|webp);base64,[A-Za-z0-9+/]+={0,2}$/

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null
}

export function readStoryboard(value: unknown): Storyboard {
  if (
    !isRecord(value) ||
    value.kind !== initialBoard.kind ||
    value.version !== initialBoard.version ||
    typeof value.title !== "string" ||
    !Array.isArray(value.panels)
  ) {
    throw new Error("Invalid storyboard")
  }

  const ids = new Set<string>()
  const panels = value.panels.map((entry: unknown): Panel => {
    if (
      !isRecord(entry) ||
      typeof entry.id !== "string" ||
      !entry.id ||
      ids.has(entry.id) ||
      typeof entry.notes !== "string" ||
      (entry.image !== null &&
        (typeof entry.image !== "string" || !imageData.test(entry.image)))
    ) {
      throw new Error("Invalid storyboard panel")
    }

    ids.add(entry.id)
    return { id: entry.id, image: entry.image, notes: entry.notes }
  })

  return { ...initialBoard, title: value.title, panels }
}

export function movePanel(
  panels: readonly Panel[],
  id: string,
  direction: -1 | 1
): Panel[] {
  const index = panels.findIndex((panel) => panel.id === id)
  const next = index + direction
  const result = panels.slice()
  if (index >= 0 && next >= 0 && next < panels.length) {
    const item = result.splice(index, 1)[0]!
    result.splice(next, 0, item)
  }
  return result
}

export function hasDraft(board: Storyboard) {
  return Boolean(
    board.title.trim() ||
    board.panels.length !== 1 ||
    board.panels.some(({ image, notes }) => image || notes.trim())
  )
}

export function projectFileName(title: string) {
  // oxlint-disable-next-line no-control-regex
  const stem = title.replace(/[<>:"/\\|?*\u0000-\u001f]/g, "_").trim()
  return `${stem.replace(/^\.+|\.+$/g, "").slice(0, 100) || "storyboard"}.storyboard.json`
}
