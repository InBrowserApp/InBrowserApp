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

function courseQuality(span: number, courses: Strip[][]) {
  let gap = 0
  let edge = span
  for (const course of courses) {
    const first = course[0]
    const last = course.at(-1)
    if (!first || !last) return { gap: span, edge: 0 }
    gap = Math.max(gap, first.start + span - (last.start + last.size))
    edge = Math.min(edge, first.size, last.size)
  }
  return { gap, edge }
}

function getCourses(
  span: number,
  tile: number,
  grout: number,
  cycle: number,
  rowCount: number,
  centered: boolean
) {
  const offset = (tile + grout) / cycle
  const courses = (origin: number) =>
    Array.from({ length: Math.min(cycle, rowCount) }, (_, index) =>
      clipStrips(span, tile, grout, origin - index * offset)
    )
  if (!centered) return courses(0)
  const tileCenter = (span - tile) / 2
  let best = courses(tileCenter)
  let quality = courseQuality(span, best)

  function compare(origin: number) {
    const candidate = courses(origin)
    const next = courseQuality(span, candidate)
    if (
      next.gap < quality.gap - EPSILON ||
      (Math.abs(next.gap - quality.gap) <= EPSILON &&
        next.edge > quality.edge + EPSILON)
    ) {
      best = candidate
      quality = next
    }
  }

  compare((span + grout) / 2)
  // A narrow strip can fall wholly in a joint on a staggered row.
  if (quality.gap >= span - EPSILON) compare(tileCenter + offset / 2)
  return best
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
    const { x, y, height, cut } = piece
    const width = roundMillimeters(piece.width)
    paths[cut ? "cut" : "full"] +=
      `M${roundMillimeters(x)} ${roundMillimeters(y)}h${width}v${roundMillimeters(height)}h${-width}z`
  }
  return paths
}
