import { fillArea, paintLine, type Point } from "@workspace/grid-drawing"

export const MAX_SIZE = 64
export const MAX_FRAMES = 32
export const MAX_COLORS = 24
export const MAX_FPS = 24
export const STORAGE_KEY = "inbrowser:pixel-art"

type Frame = { id: number; cells: number[] }
export type Project = {
  format: "inbrowser-pixel-art"
  version: 1
  width: number
  height: number
  fps: number
  palette: string[]
  frames: Frame[]
}

const PALETTE = [
  "#251c2c",
  "#754737",
  "#d6514b",
  "#f58f3f",
  "#ffd26a",
  "#fff0ba",
  "#dc658f",
  "#9c75cb",
  "#5397ce",
  "#66bfb1",
  "#6fae68",
  "#f0eee5",
]

export function blankProject({
  width,
  height,
  fps,
  palette,
}: Pick<Project, "width" | "height" | "fps" | "palette">) {
  return {
    format: "inbrowser-pixel-art" as const,
    version: 1 as const,
    width,
    height,
    fps,
    palette,
    frames: [{ id: 1, cells: Array<number>(width * height).fill(0) }],
  }
}

export function exampleProject(): Project {
  const project = blankProject({
    width: 16,
    height: 16,
    fps: 8,
    palette: PALETTE,
  })
  const fire = [
    "................",
    "................",
    ".......4........",
    ".......3..4.....",
    "......343.......",
    ".....3443.......",
    ".....35433......",
    "....3454433.....",
    "....45644343....",
    "...345654443....",
    "...345665443....",
    "....4555543.....",
    "...122222221....",
    "..1211121211....",
    "...11111111.....",
    "................",
  ]
  const base = fire
    .join("")
    .split("")
    .map((cell) => Number(cell) || 0)
  const motions = [[], [41, 54, 83], [39, 55, 69, 107], [42, 72, 86]]
  return {
    ...project,
    frames: motions.map((motion, index) => {
      const cells = base.slice()
      for (const pixel of motion) cells[pixel] = cells[pixel] ? 0 : 4
      return { id: index + 1, cells }
    }),
  }
}

function integer(value: number, min: number, max: number) {
  return Number.isInteger(value) && value >= min && value <= max
}

export function parseProject(text: string): Project {
  const project = JSON.parse(text) as Project | null
  if (
    !project ||
    project.format !== "inbrowser-pixel-art" ||
    project.version !== 1 ||
    !integer(project.width, 1, MAX_SIZE) ||
    !integer(project.height, 1, MAX_SIZE) ||
    !integer(project.fps, 1, MAX_FPS) ||
    !Array.isArray(project.palette) ||
    !integer(project.palette.length, 1, MAX_COLORS) ||
    !project.palette.every(
      (hex) => typeof hex === "string" && /^#[0-9a-f]{6}$/i.test(hex)
    ) ||
    !Array.isArray(project.frames) ||
    !integer(project.frames.length, 1, MAX_FRAMES) ||
    !project.frames.every(
      (frame) =>
        frame &&
        integer(frame.id, 1, MAX_FRAMES) &&
        Array.isArray(frame.cells) &&
        frame.cells.length === project.width * project.height &&
        frame.cells.every((cell) => integer(cell, 0, project.palette.length))
    ) ||
    new Set(project.frames.map(({ id }) => id)).size !== project.frames.length
  )
    throw new Error("Invalid pixel art project")
  return project
}

export function resizeProject(
  project: Project,
  width: number,
  height: number
): Project {
  if (width === project.width && height === project.height) return project
  const overlapWidth = Math.min(width, project.width)
  const overlapHeight = Math.min(height, project.height)
  return {
    ...project,
    width,
    height,
    frames: project.frames.map(({ id, cells }) => {
      const resized = Array<number>(width * height).fill(0)
      for (let y = 0; y < overlapHeight; y++) {
        for (let x = 0; x < overlapWidth; x++)
          resized[y * width + x] = cells[y * project.width + x]!
      }
      return { id, cells: resized }
    }),
  }
}

export type FrameAction =
  | "addFrame"
  | "duplicate"
  | "earlier"
  | "later"
  | "deleteFrame"

export function availableFrameActions(
  count: number,
  index: number
): Record<FrameAction, boolean> {
  const canInsert = count < MAX_FRAMES
  return {
    addFrame: canInsert,
    duplicate: canInsert,
    earlier: index > 0,
    later: index < count - 1,
    deleteFrame: count > 1,
  }
}

export function changeFrames(
  project: Project,
  index: number,
  action: FrameAction
) {
  const active = project.frames[index]!
  if (!availableFrameActions(project.frames.length, index)[action])
    return { project, selected: active.id }
  const frames = [...project.frames]
  let selected = active.id
  if (action === "addFrame" || action === "duplicate") {
    const used = new Set(frames.map(({ id }) => id))
    selected = 1
    while (used.has(selected)) selected++
    frames.splice(index + 1, 0, {
      id: selected,
      cells:
        action === "duplicate"
          ? active.cells
          : Array<number>(project.width * project.height).fill(0),
    })
  } else if (action === "deleteFrame") {
    frames.splice(index, 1)
    selected = frames[Math.min(index, frames.length - 1)]!.id
  } else {
    const target = index + (action === "earlier" ? -1 : 1)
    frames[index] = frames[target]!
    frames[target] = active
  }
  return { project: { ...project, frames }, selected }
}

export function paintFrame(
  project: Project,
  index: number,
  from: Point,
  to: Point,
  color: number,
  fill: boolean
) {
  const frame = project.frames[index]!
  const cells = fill
    ? fillArea(frame.cells, project.width, project.height, from, color)
    : paintLine(frame.cells, project.width, from, to, color)
  if (cells === frame.cells) return project
  const frames = [...project.frames]
  frames[index] = { id: frame.id, cells }
  return { ...project, frames }
}
