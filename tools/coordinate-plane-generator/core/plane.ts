export const initial = { quadrants: "four", range: 10, numbers: "auto" }
export function bounds(quadrants: string, range: number) {
  return quadrants === "four" ? -range : 0
}
export const strokes = [
  { key: "grid", width: 1.3, color: [119, 136, 153] },
  { key: "axes", width: 2.8, color: [20, 31, 46] },
] as const

type Line = [number, number, number, number]

export function plane({ quadrants, range, numbers }: typeof initial) {
  const min = bounds(quadrants, range)
  const cell = 640 / (range - min)
  const ox = 40 - min * cell
  const oy = 680 + min * cell
  const step =
    numbers === "none" ? 0 : numbers === "fives" ? 5 : cell < 32 ? 2 : 1
  const grid: Line[] = []
  const axes: Line[] = [
    [min ? 20 : ox, oy, 700, oy],
    [700, oy, 690, oy - 5],
    [700, oy, 690, oy + 5],
    [ox, min ? 700 : oy, ox, 20],
    [ox, 20, ox - 5, 30],
    [ox, 20, ox + 5, 30],
  ]
  if (min)
    axes.push(
      [20, oy, 30, oy - 5],
      [20, oy, 30, oy + 5],
      [ox, 700, ox - 5, 690],
      [ox, 700, ox + 5, 690]
    )
  const labels = [
    { x: 702, y: oy - 10, text: "x", end: false },
    { x: ox + 15, y: 22, text: "y", end: false },
  ]
  if (step) labels.push({ x: ox + 16, y: oy + 18, text: "0", end: true })
  for (let i = min; i <= range; i++) {
    if (i === 0) continue
    const x = ox + i * cell
    const y = oy - i * cell
    grid.push([x, 40, x, 680], [40, y, 680, y])
    axes.push([x, oy - 4, x, oy + 4], [ox - 4, y, ox + 4, y])
    if (step && i % step === 0) {
      const text = String(i).replace("-", "−")
      labels.push(
        { x, y: oy + 18, text, end: false },
        { x: ox - 7, y: y + 7, text, end: true }
      )
    }
  }
  return { grid, axes, labels, step }
}
export type Plane = ReturnType<typeof plane>
