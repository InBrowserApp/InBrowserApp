import {
  millimeters,
  PATTERN_ROWS,
  roundMillimeters,
  type Draft,
} from "./measurements"

// Compare before rounding so sub-micrometer floating point residue never creates a tile.
const EPSILON = 1e-7
const MAX_PIECES = 6_000
const MAX_LENGTH_MM = 1e8

type Strip = { start: number; size: number }
type Piece = {
  x: number
  y: number
  width: number
  height: number
  cut: boolean
}
type Cut = { width: number; height: number; quantity: number }
export type Layout = {
  width: number
  height: number
  tileWidth: number
  tileHeight: number
  grout: number
  pieces: Piece[]
  full: number
  cut: number
  cuts: Cut[]
}

function clipStrips(
  span: number,
  tile: number,
  grout: number,
  origin: number
): Strip[] {
  const step = tile + grout
  const first = Math.floor((-origin - tile) / step) + 1
  const strips: Strip[] = []
  for (let index = first; ; index++) {
    const position = origin + index * step
    if (position >= span - EPSILON) break
    const start = Math.max(0, position)
    const size = Math.min(span, position + tile) - start
    if (size > EPSILON) strips.push({ start, size })
  }
  return strips
}

function getCourses(
  span: number,
  tile: number,
  grout: number,
  cycle: number,
  rowCount: number,
  centered: boolean
) {
  const courses = (origin: number) =>
    Array.from({ length: Math.min(cycle, rowCount) }, (_, index) =>
      clipStrips(span, tile, grout, origin - (index * (tile + grout)) / cycle)
    )
  if (!centered) return courses(0)
  const tileCenter = courses((span - tile) / 2)
  const jointCenter = courses((span + grout) / 2)
  function smallest(rows: Strip[][]) {
    return Math.min(
      ...rows.map((row) =>
        row.length === 0 ? 0 : Math.min(row[0]!.size, row[row.length - 1]!.size)
      )
    )
  }
  return smallest(jointCenter) > smallest(tileCenter) + EPSILON
    ? jointCenter
    : tileCenter
}

export function planLayout(draft: Draft): Layout | "invalid" | "tooMany" {
  const { unit, pattern, alignment } = draft
  const width = millimeters(draft.width, unit)
  const height = millimeters(draft.height, unit)
  const tileWidth = millimeters(draft.tileWidth, unit)
  const tileHeight = millimeters(draft.tileHeight, unit)
  const grout = millimeters(draft.grout, unit)
  if (
    [width, height, tileWidth, tileHeight].some(
      (length) => !(length > 0 && length <= MAX_LENGTH_MM)
    ) ||
    !(grout >= 0 && grout < Math.min(tileWidth, tileHeight))
  )
    return "invalid"

  if (
    width / (tileWidth + grout) >= MAX_PIECES + 1 ||
    height / (tileHeight + grout) >= MAX_PIECES + 1
  )
    return "tooMany"

  const centered = alignment === "center"
  const vertical = getCourses(height, tileHeight, grout, 1, 1, centered)[0]!
  const rows = getCourses(
    width,
    tileWidth,
    grout,
    PATTERN_ROWS[pattern],
    vertical.length,
    centered
  )
  const count = vertical.reduce(
    (sum, _, index) => sum + rows[index % rows.length]!.length,
    0
  )
  if (count > MAX_PIECES) return "tooMany"

  const pieces: Piece[] = []
  const cuts = new Map<string, Cut>()
  let full = 0
  for (const [index, row] of vertical.entries()) {
    for (const column of rows[index % rows.length]!) {
      const cut =
        column.size < tileWidth - EPSILON || row.size < tileHeight - EPSILON
      pieces.push({
        x: column.start,
        y: row.start,
        width: column.size,
        height: row.size,
        cut,
      })
      if (!cut) {
        full++
        continue
      }
      const width = roundMillimeters(column.size)
      const height = roundMillimeters(row.size)
      const key = `${width}x${height}`
      const existing = cuts.get(key)
      if (existing) existing.quantity++
      else cuts.set(key, { width, height, quantity: 1 })
    }
  }
  return {
    width,
    height,
    tileWidth,
    tileHeight,
    grout,
    pieces,
    full,
    cut: pieces.length - full,
    cuts: [...cuts.values()].sort(
      (a, b) => b.width - a.width || b.height - a.height
    ),
  }
}

export function tilePaths({ pieces }: Layout) {
  const paths = { full: "", cut: "" }
  for (const piece of pieces) {
    const { x, y, width, height, cut } = piece
    paths[cut ? "cut" : "full"] +=
      `M${roundMillimeters(x)} ${roundMillimeters(y)}h${roundMillimeters(width)}v${roundMillimeters(height)}h${-roundMillimeters(width)}z`
  }
  return paths
}
