import type { Grid } from "./table"

type Rule = { at: number; start: number; end: number }

function rules(pixels: ImageData, vertical: boolean) {
  const { data, width, height } = pixels
  const extent = vertical ? width : height
  const length = vertical ? height : width
  const step = Math.max(1, Math.floor(length / 300))
  const candidates: Rule[] = []
  let band: { first: number; start: number; end: number } | undefined
  for (let axis = 0; axis <= extent; axis++) {
    let longest = { start: 0, end: 0 }
    let start = 0
    let last = -2 * step
    if (axis < extent) {
      for (let point = 0; point < length; point += step) {
        const offset =
          (vertical ? point * width + axis : axis * width + point) * 4
        if (data[offset]! + data[offset + 1]! + data[offset + 2]! >= 705)
          continue
        if (point - last > 2 * step) start = point
        last = point
        if (point - start > longest.end - longest.start)
          longest = { start, end: point }
      }
    }
    if (longest.end - longest.start >= length * 0.42) {
      band ??= { first: axis, ...longest }
    } else if (band) {
      // Treat thick solid stripes as fills rather than table borders.
      if (axis - band.first <= Math.max(3, extent * 0.012)) {
        candidates.push({
          at: (band.first + axis - 1) / 2,
          start: band.start - step,
          end: band.end + step,
        })
      }
      band = undefined
    }
  }
  return candidates
}

export function readGrid(pixels: ImageData): Grid {
  const columns = rules(pixels, true)
  const rows = rules(pixels, false)
  const intersects = (column: Rule, row: Rule) =>
    column.at >= row.start &&
    column.at <= row.end &&
    row.at >= column.start &&
    row.at <= column.end

  return {
    columns: columns
      .filter(
        (column) => rows.filter((row) => intersects(column, row)).length >= 2
      )
      .map(({ at }) => at),
    rows: rows
      .filter(
        (row) => columns.filter((column) => intersects(column, row)).length >= 2
      )
      .map(({ at }) => at),
  }
}
