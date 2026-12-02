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

const KNIT_STITCHES = [
  { right: "knit", wrong: "purl", glyph: "", paint: "outline" },
  {
    right: "purl",
    wrong: "knit",
    glyph: "M.5 .43a.07 .07 0 1 1 0 .14a.07 .07 0 1 1 0 -.14",
    paint: "solid",
  },
  {
    right: "yarnOver",
    wrong: "yarnOver",
    glyph: "M.5 .24a.26 .26 0 1 1 0 .52a.26 .26 0 1 1 0 -.52",
    paint: "outline",
  },
  {
    right: "k2tog",
    wrong: "p2tog",
    glyph: "M.25 .75l.5 -.5",
    paint: "outline",
  },
  { right: "ssk", wrong: "ssp", glyph: "M.25 .25l.5 .5", paint: "outline" },
  {
    right: "noStitch",
    wrong: "noStitch",
    glyph: "M.13 .13h.74v.74h-.74z",
    paint: "shade",
  },
] as const
const FILET_MESHES = [
  { right: "openMesh", wrong: "openMesh", glyph: "", paint: "solid" },
  {
    right: "filledMesh",
    wrong: "filledMesh",
    glyph: "M.14 .14h.72v.72h-.72z",
    paint: "solid",
  },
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

// Each motif row pairs its yarn overs with the same number of decreases.
const LACE_DIAMOND = [
  [0, 0, 2, 4, 0, 0],
  [0, 3, 2, 2, 4, 0],
  [3, 2, 0, 0, 2, 4],
]

function exampleKnitting() {
  const pattern = blankPattern("knitting")
  for (const [startX, startY] of [
    [2, 2],
    [9, 2],
    [5, 7],
    [2, 12],
    [9, 12],
  ] as const) {
    for (const [offset, row] of LACE_DIAMOND.entries()) {
      const start = (startY + offset) * pattern.width + startX
      pattern.cells.splice(start, row.length, ...row)
    }
  }
  return pattern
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
  const pattern = blankPattern("filet")
  for (const [y, row] of HEART.entries()) {
    const cells = Array.from(row, (mark) => (mark === "#" ? 1 : 0))
    pattern.cells.splice((y + 4) * pattern.width + 3, cells.length, ...cells)
  }
  return pattern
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
