import { fillArea, paintLine, type Point } from "@workspace/grid-drawing"

export const PEGS = 29
export const MAX_BOARDS = 3
export const MAX_COLORS = 64

type Color = { hex: string; code?: string }
export type Pattern = {
  format: "inbrowser-fuse-beads"
  version: 1
  columns: number
  rows: number
  palette: Color[]
  cells: number[]
}

// Color numbers from the Hama Midi color chart. Digital swatches are approximate.
const STARTER: Color[] = [
  { code: "01", hex: "#ffffff" },
  { code: "18", hex: "#202023" },
  { code: "05", hex: "#d72f39" },
  { code: "06", hex: "#ff79a3" },
  { code: "04", hex: "#f9822b" },
  { code: "03", hex: "#ffd83a" },
  { code: "11", hex: "#8aca60" },
  { code: "10", hex: "#428655" },
  { code: "31", hex: "#3abbb7" },
  { code: "09", hex: "#78bce9" },
  { code: "08", hex: "#335db2" },
  { code: "07", hex: "#864ca1" },
  { code: "12", hex: "#784937" },
  { code: "27", hex: "#d5ac83" },
  { code: "17", hex: "#a9a7ac" },
]

export function colorName(color: Color) {
  return color.code ? `Hama ${color.code}` : color.hex
}

export function blankPattern(
  columns = 1,
  rows = 1,
  palette = STARTER
): Pattern {
  return {
    format: "inbrowser-fuse-beads",
    version: 1,
    columns,
    rows,
    palette,
    cells: Array<number>(columns * rows * PEGS * PEGS).fill(0),
  }
}

const FISH = [
  ".......kkkk........",
  ".....kkooookk......",
  "....koooooooook...k",
  "...koooooooooook.kk",
  "..koyyooooooooookok",
  ".kooyyyowkkooooookk",
  "kooooooowkkoooookok",
  "koooooooooooooook.k",
  ".kooooooooooooook.k",
  "..kooooooooooook...",
  "...kkkoooooookk....",
  "......kkkkkkk......",
  "...................",
  "...b...............",
  ".....b.............",
  "....b..............",
]
const MARKS = { ".": 0, k: 2, o: 5, y: 6, w: 1, b: 9 }

export function examplePattern() {
  const pattern = blankPattern()
  FISH.forEach((line, y) => {
    for (const [x, mark] of Array.from(line).entries()) {
      pattern.cells[(y + 7) * PEGS + x + 5] = MARKS[mark as keyof typeof MARKS]
    }
  })
  return pattern
}

export function resizePattern(pattern: Pattern, columns: number, rows: number) {
  if (pattern.columns === columns && pattern.rows === rows) return pattern
  const next = blankPattern(columns, rows, pattern.palette)
  const oldWidth = pattern.columns * PEGS
  const newWidth = columns * PEGS
  const copied = Math.min(oldWidth, newWidth)
  for (let y = 0; y < Math.min(pattern.rows, rows) * PEGS; y++) {
    for (let x = 0; x < copied; x++) {
      next.cells[y * newWidth + x] = pattern.cells[y * oldWidth + x]!
    }
  }
  return next
}

export function editCells(
  pattern: Pattern,
  from: Point,
  to: Point,
  color: number,
  fill: boolean
) {
  const width = pattern.columns * PEGS
  const { cells } = pattern
  const updated = fill
    ? fillArea(cells, width, pattern.rows * PEGS, to, color)
    : paintLine(cells, width, from, to, color)
  return updated === cells ? pattern : { ...pattern, cells: updated }
}

export function usedColors(pattern: Pattern) {
  const counts = Array<number>(pattern.palette.length + 1).fill(0)
  for (const bead of pattern.cells) counts[bead]! += 1
  return pattern.palette.flatMap((color, index) =>
    counts[index + 1] ? [{ color, count: counts[index + 1]! }] : []
  )
}

function inRange(value: unknown, min: number, max: number): value is number {
  return (
    typeof value === "number" &&
    Number.isInteger(value) &&
    value >= min &&
    value <= max
  )
}

function isColor(value: unknown): value is Color {
  return (
    typeof value === "object" &&
    value !== null &&
    "hex" in value &&
    typeof value.hex === "string" &&
    /^#[a-f\d]{6}$/i.test(value.hex) &&
    (!("code" in value) ||
      (typeof value.code === "string" && /^\d{2,3}$/.test(value.code)))
  )
}

export function parsePattern(text: string): Pattern {
  const p: Partial<Pattern> | null = JSON.parse(text)
  if (
    p?.format !== "inbrowser-fuse-beads" ||
    p.version !== 1 ||
    !inRange(p.columns, 1, MAX_BOARDS) ||
    !inRange(p.rows, 1, MAX_BOARDS) ||
    !Array.isArray(p.palette) ||
    !inRange(p.palette.length, 1, MAX_COLORS) ||
    !p.palette.every(isColor) ||
    !Array.isArray(p.cells) ||
    p.cells.length !== p.columns * p.rows * PEGS * PEGS ||
    !p.cells.every((bead) => inRange(bead, 0, p.palette!.length))
  ) {
    throw new Error("Invalid fuse bead project")
  }
  return p as Pattern
}
