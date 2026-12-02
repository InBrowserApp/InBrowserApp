export type Thread = { hex: string; code?: string }
export type Pattern = {
  version: 1
  width: number
  height: number
  fabric: number
  palette: Thread[]
  cells: number[]
}
export type Point = { x: number; y: number }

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
  let { x, y } = start
  const dx = Math.abs(end.x - x)
  const dy = -Math.abs(end.y - y)
  const stepX = x < end.x ? 1 : -1
  const stepY = y < end.y ? 1 : -1
  let error = dx + dy
  let cells = pattern.cells
  while (true) {
    const index = y * pattern.width + x
    if (cells[index] !== thread) {
      if (cells === pattern.cells) cells = cells.slice()
      cells[index] = thread
    }
    if (x === end.x && y === end.y) break
    const doubled = 2 * error
    if (doubled >= dy) {
      error += dy
      x += stepX
    }
    if (doubled <= dx) {
      error += dx
      y += stepY
    }
  }

  return cells === pattern.cells ? pattern : { ...pattern, cells }
}

export function fillArea(pattern: Pattern, point: Point, thread: number) {
  const { width, height } = pattern
  const first = point.y * width + point.x
  const previous = pattern.cells[first]!
  if (previous === thread) return pattern

  const cells = pattern.cells.slice()
  const stack = [first]
  cells[first] = thread
  function visit(index: number) {
    if (cells[index] === previous) {
      cells[index] = thread
      stack.push(index)
    }
  }

  while (stack.length > 0) {
    const index = stack.pop()!
    const x = index % width
    if (x > 0) visit(index - 1)
    if (x < width - 1) visit(index + 1)
    if (index >= width) visit(index - width)
    if (index < (height - 1) * width) visit(index + width)
  }
  return { ...pattern, cells }
}

export function countThreads(pattern: Pattern) {
  const counts = Array<number>(pattern.palette.length + 1).fill(0)
  for (const thread of pattern.cells) counts[thread]! += 1
  return counts
}

export function gridPath(
  width: number,
  height: number,
  step = 1,
  origin: Point = { x: 0, y: 0 }
) {
  const lines: string[] = []
  for (let x = step - (origin.x % step); x < width; x += step)
    lines.push(`M${x} 0v${height}`)
  for (let y = step - (origin.y % step); y < height; y += step)
    lines.push(`M0 ${y}h${width}`)
  return lines.join("")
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
