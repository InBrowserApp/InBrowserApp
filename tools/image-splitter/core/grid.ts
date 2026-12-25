export type Size = { width: number; height: number }

export function tiles({ width, height }: Size, rows: number, columns: number) {
  if (rows > height || columns > width || rows * columns < 2) return []
  // Round shared boundaries, never the individual tile sizes.
  const x = (column: number) => Math.round((column * width) / columns)
  const y = (row: number) => Math.round((row * height) / rows)
  return Array.from({ length: rows * columns }, (_, index) => {
    const row = Math.floor(index / columns),
      column = index % columns
    return {
      x: x(column),
      y: y(row),
      width: x(column + 1) - x(column),
      height: y(row + 1) - y(row),
      name: "tile-" + String(index + 1).padStart(3, "0") + ".png",
    }
  })
}
