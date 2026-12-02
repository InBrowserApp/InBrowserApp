import type { northUpGrid } from "@workspace/geospatial/geotiff"

export type Grid = NonNullable<ReturnType<typeof northUpGrid>>
export type Bounds = [west: number, south: number, east: number, north: number]
export type PixelWindow = [
  left: number,
  top: number,
  width: number,
  height: number,
]

export function worldBounds(grid: Grid, window: PixelWindow): Bounds {
  const [left, top, width, height] = window
  const x = (pixel: number) => grid.west + grid.pixelWidth * pixel
  const y = (pixel: number) => grid.north - grid.pixelHeight * pixel
  return [x(left), y(top + height), x(left + width), y(top)]
}

function sameCoordinate(value: number, gridline: number, step: number) {
  // Compare in source units, where subtracting a large origin can lose precision.
  const roundoff =
    2 * Number.EPSILON * Math.max(Math.abs(value), Math.abs(gridline))
  return Math.abs(value - gridline) <= Math.min(roundoff, Math.abs(step) / 64)
}

export function formatBounds(grid: Grid, bounds: Bounds) {
  return bounds.map((value, index) => {
    const step = index % 2 ? grid.pixelHeight : grid.pixelWidth
    const compact = Number(value.toPrecision(15))
    return String(sameCoordinate(value, compact, step) ? compact : value)
  })
}

function edge(
  value: number,
  origin: number,
  step: number,
  size: number,
  round: (x: number) => number
) {
  const offset = (value - origin) / step
  if (offset <= 0) return 0
  if (offset >= size) return size
  const nearest = Math.round(offset)
  return sameCoordinate(value, origin + nearest * step, step)
    ? nearest
    : round(offset)
}

export function cropWindow(
  grid: Grid,
  [west, south, east, north]: Bounds
): PixelWindow | null {
  if (
    !(west < east && south < north) ||
    ![west, south, east, north].every(Number.isFinite)
  )
    return null
  const left = edge(west, grid.west, grid.pixelWidth, grid.width, Math.floor)
  const right = edge(east, grid.west, grid.pixelWidth, grid.width, Math.ceil)
  const top = edge(
    north,
    grid.north,
    -grid.pixelHeight,
    grid.height,
    Math.floor
  )
  const bottom = edge(
    south,
    grid.north,
    -grid.pixelHeight,
    grid.height,
    Math.ceil
  )
  return right > left && bottom > top
    ? [left, top, right - left, bottom - top]
    : null
}
