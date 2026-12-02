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

function edge(value: number, size: number, round: (x: number) => number) {
  const nearest = Math.round(value)
  const pixel = Math.abs(value - nearest) < 1e-8 ? nearest : round(value)
  return Math.max(0, Math.min(size, pixel))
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
  const x = (value: number) => (value - grid.west) / grid.pixelWidth
  const y = (value: number) => (grid.north - value) / grid.pixelHeight
  const left = edge(x(west), grid.width, Math.floor)
  const right = edge(x(east), grid.width, Math.ceil)
  const top = edge(y(north), grid.height, Math.floor)
  const bottom = edge(y(south), grid.height, Math.ceil)
  return right > left && bottom > top
    ? [left, top, right - left, bottom - top]
    : null
}
