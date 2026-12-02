import { fillArea, paintLine, type Point } from "@workspace/grid-drawing"

export const MODES = ["knitting", "filet"] as const
export type Mode = (typeof MODES)[number]
export const MIN_SIZE = 4
export const MAX_SIZE = 80

export type Pattern = {
  format: "inbrowser-needle-chart"
  version: 1
  mode: Mode
  width: number
  height: number
  inRound: boolean
  cells: number[]
}

export const KNIT_STITCHES = [
  { right: "knit", wrong: "purl", glyph: "" },
  {
    right: "purl",
    wrong: "knit",
    glyph: "M.5 .43a.07 .07 0 1 1 0 .14a.07 .07 0 1 1 0 -.14",
  },
  {
    right: "yarnOver",
    wrong: "yarnOver",
    glyph: "M.5 .24a.26 .26 0 1 1 0 .52a.26 .26 0 1 1 0 -.52",
  },
  { right: "k2tog", wrong: "p2tog", glyph: "M.25 .75l.5 -.5" },
  { right: "ssk", wrong: "ssp", glyph: "M.25 .25l.5 .5" },
  { right: "noStitch", wrong: "noStitch", glyph: "M.13 .13h.74v.74h-.74z" },
] as const
export const FILET_MESHES = [
  { right: "openMesh", wrong: "openMesh", glyph: "" },
  { right: "filledMesh", wrong: "filledMesh", glyph: "M.14 .14h.72v.72h-.72z" },
] as const

export function symbols(mode: Mode) {
  return mode === "knitting" ? KNIT_STITCHES : FILET_MESHES
}

export function blankPattern(
  mode: Mode,
  width = 16,
  height = 16,
  inRound = false
): Pattern {
  return {
    format: "inbrowser-needle-chart",
    version: 1,
    mode,
    width,
    height,
    inRound,
    cells: Array<number>(width * height).fill(0),
  }
}

function exampleKnitting() {
  const p = blankPattern("knitting")
  // Balanced yarn overs and decreases form five small lace diamonds.
  for (const [startX, startY] of [
    [2, 2],
    [9, 2],
    [5, 7],
    [2, 12],
    [9, 12],
  ] as const) {
    for (const [offset, left, right] of [
      [0, 3, 4],
      [1, 2, 5],
      [2, 1, 6],
    ] as const) {
      const row = (startY + offset) * p.width
      p.cells[row + startX + left - 1] = 3
      p.cells[row + startX + left] = 2
      p.cells[row + startX + right - 2] = 2
      p.cells[row + startX + right - 1] = 4
    }
  }
  return p
}

const HEART = [
  "..##..##..",
  ".####.###.",
  ".########.",
  ".########.",
  "..######..",
  "...####...",
  "....##....",
  ".....#....",
]

export function examplePattern(mode: Mode) {
  if (mode === "knitting") return exampleKnitting()
  const p = blankPattern("filet")
  HEART.forEach((row, y) => {
    Array.from(row, (mark, x) => {
      p.cells[(y + 4) * p.width + x + 3] = mark === "#" ? 1 : 0
    })
  })
  return p
}

export function resizePattern(pattern: Pattern, width: number, height: number) {
  if (pattern.width === width && pattern.height === height) return pattern
  const next = blankPattern(pattern.mode, width, height, pattern.inRound)
  const overlapWidth = Math.min(pattern.width, width)
  const overlapHeight = Math.min(pattern.height, height)
  for (let y = 1; y <= overlapHeight; y++) {
    for (let x = 1; x <= overlapWidth; x++) {
      next.cells[(height - y) * width + width - x] =
        pattern.cells[(pattern.height - y) * pattern.width + pattern.width - x]!
    }
  }
  return next
}

export function editCells(
  pattern: Pattern,
  from: Point,
  to: Point,
  stitch: number,
  fill: boolean
) {
  const { width, height, cells } = pattern
  const next = fill
    ? fillArea(cells, width, height, to, stitch)
    : paintLine(cells, width, from, to, stitch)
  return next === cells ? pattern : { ...pattern, cells: next }
}

function integerBetween(
  value: unknown,
  min: number,
  max: number
): value is number {
  return (
    typeof value === "number" &&
    Number.isInteger(value) &&
    value >= min &&
    value <= max
  )
}

export function parsePattern(text: string): Pattern {
  const pattern: Partial<Pattern> | null = JSON.parse(text)
  if (
    pattern?.format !== "inbrowser-needle-chart" ||
    pattern.version !== 1 ||
    (pattern.mode !== "knitting" && pattern.mode !== "filet") ||
    !integerBetween(pattern.width, MIN_SIZE, MAX_SIZE) ||
    !integerBetween(pattern.height, MIN_SIZE, MAX_SIZE) ||
    typeof pattern.inRound !== "boolean" ||
    (pattern.mode === "filet" && pattern.inRound) ||
    !Array.isArray(pattern.cells) ||
    pattern.cells.length !== pattern.width * pattern.height ||
    !pattern.cells.every((cell) =>
      integerBetween(cell, 0, symbols(pattern.mode!).length - 1)
    )
  ) {
    throw new Error("Invalid needle chart")
  }
  return pattern as Pattern
}

export function readsFromRight(row: number, inRound: boolean) {
  return inRound || row % 2 === 1
}
