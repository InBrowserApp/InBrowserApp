import {
  fillArea as fillGridArea,
  paintLine as paintGridLine,
  type Point,
} from "@workspace/grid-drawing"
export { gridPath } from "@workspace/grid-drawing"
export type { Point } from "@workspace/grid-drawing"

export type Thread = { hex: string; code?: string }
export type Pattern = {
  version: 1
  width: number
  height: number
  fabric: number
  palette: Thread[]
  cells: number[]
}

export const MIN_SIZE = 4
export const MAX_SIZE = 96
export const SYMBOLS = "ABCDEFGHJKLMNPQRSTUVWXYZ123456789"
export const MAX_FABRIC = 60

// DMC floss codes with approximate sRGB swatches.
const STARTER: Thread[] = [
  { code: "B5200", hex: "#ffffff" },
  { code: "310", hex: "#000000" },
  { code: "321", hex: "#c72b3b" },
  { code: "761", hex: "#ffc9c9" },
  { code: "741", hex: "#ffa32b" },
  { code: "444", hex: "#ffd600" },
  { code: "3347", hex: "#71935c" },
  { code: "500", hex: "#044d33" },
  { code: "3846", hex: "#06e3e6" },
  { code: "797", hex: "#13477d" },
  { code: "553", hex: "#a3638b" },
  { code: "801", hex: "#653919" },
  { code: "738", hex: "#eccc9e" },
  { code: "414", hex: "#8c8c8c" },
]

export function blankPattern(width = 20, height = 18, fabric = 14): Pattern {
  return {
    version: 1,
    width,
    height,
    fabric,
    palette: STARTER,
    cells: Array<number>(width * height).fill(0),
  }
}

const TULIP = [
  "....................",
  ".......r....r.......",
  "......rrr..rrr......",
  "......rprrrprr......",
  "......rppppppr......",
  "......rrpppprr......",
  ".......rrrrrr.......",
  "........rrrr........",
  ".........dg.........",
  "....gg...dg...gg....",
  "....dgg..dg..ggd....",
  ".....dgg.dg.ggd.....",
  "......dggdgggd......",
  ".......dddddd.......",
  ".........dg.........",
  ".........dg.........",
  "........dddd........",
  "....................",
]
const TULIP_COLORS = { ".": 0, r: 3, p: 4, d: 8, g: 7 }

export function examplePattern(): Pattern {
  return {
    ...blankPattern(),
    cells: TULIP.join("")
      .split("")
      .map((mark) => TULIP_COLORS[mark as keyof typeof TULIP_COLORS]),
  }
}

export function resizePattern(pattern: Pattern, width: number, height: number) {
  const cells = Array.from({ length: width * height }, (_, index) => {
    const x = index % width
    const y = Math.floor(index / width)
    return x < pattern.width && y < pattern.height
      ? pattern.cells[y * pattern.width + x]!
      : 0
  })
  return { ...pattern, width, height, cells }
}

export function paintLine(
  pattern: Pattern,
  start: Point,
  end: Point,
  thread: number
) {
  const cells = paintGridLine(pattern.cells, pattern.width, start, end, thread)
  return cells === pattern.cells ? pattern : { ...pattern, cells }
}

export function fillArea(pattern: Pattern, point: Point, thread: number) {
  const cells = fillGridArea(
    pattern.cells,
    pattern.width,
    pattern.height,
    point,
    thread
  )
  return cells === pattern.cells ? pattern : { ...pattern, cells }
}

export function countThreads(pattern: Pattern) {
  const counts = Array<number>(pattern.palette.length + 1).fill(0)
  for (const thread of pattern.cells) counts[thread]! += 1
  return counts
}

function inRange(value: unknown, min: number, max: number): value is number {
  return (
    typeof value === "number" &&
    Number.isInteger(value) &&
    value >= min &&
    value <= max
  )
}

function isThread(value: unknown): value is Thread {
  return (
    typeof value === "object" &&
    value !== null &&
    "hex" in value &&
    typeof value.hex === "string" &&
    /^#[a-f\d]{6}$/i.test(value.hex) &&
    (!("code" in value) ||
      (typeof value.code === "string" && /^[A-Z]?\d{1,4}$/.test(value.code)))
  )
}

export function parsePattern(text: string): Pattern {
  const pattern: Partial<Pattern> | null = JSON.parse(text)
  if (
    pattern?.version !== 1 ||
    !inRange(pattern.width, MIN_SIZE, MAX_SIZE) ||
    !inRange(pattern.height, MIN_SIZE, MAX_SIZE) ||
    !inRange(pattern.fabric, 1, MAX_FABRIC) ||
    !Array.isArray(pattern.palette) ||
    !inRange(pattern.palette.length, 1, SYMBOLS.length) ||
    !pattern.palette.every(isThread) ||
    !Array.isArray(pattern.cells) ||
    pattern.cells.length !== pattern.width * pattern.height ||
    !pattern.cells.every((cell) => inRange(cell, 0, pattern.palette!.length))
  ) {
    throw new Error("Invalid cross stitch project")
  }
  return pattern as Pattern
}
