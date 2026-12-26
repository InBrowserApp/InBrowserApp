const paper = { a4: [210, 297], letter: [215.9, 279.4] } as const
export const spans = { chords: [4, 5, 6], neck: [5, 7, 12, 15, 20, 22, 24] }
export type Settings = {
  paper: keyof typeof paper
  style: keyof typeof spans
  strings: number
  frets: number
  start: number
  size: "large" | "compact"
  numbers: boolean
  left: boolean
}
export const initial: Settings = {
  paper: "a4",
  style: "chords",
  strings: 6,
  frets: 5,
  start: 1,
  size: "large",
  numbers: true,
  left: false,
}

type Line = { x1: number; y1: number; x2: number; y2: number; weight: number }
type Point = { x: number; y: number }
type Label = Point & { text: string }
export const labelSize = 3

// Positions in millimeters from the top-left corner of a portrait page.
export function layout({
  paper: format,
  style,
  strings,
  frets,
  start,
  size,
  numbers,
  left,
}: Settings) {
  const [width, height] = paper[format]
  const chord = style === "chords"
  const compact = size === "compact"
  const margin = 12
  const available = width - 2 * margin
  const stringGap = compact ? 5 : 7.5
  const across = (strings - 1) * stringGap
  const along = chord ? (stringGap + 0.5) * frets : available - 16
  const columns = chord ? Math.floor(available / (across + 14)) : 1
  const rows = Math.floor(
    (height - 2 * margin) / ((chord ? along : across) + 23)
  )
  const lines: Line[] = []
  const labels: Label[] = []
  const dots: Point[] = []
  function line(x1: number, y1: number, x2: number, y2: number, weight = 0.22) {
    lines.push({ x1, y1, x2, y2, weight })
  }

  for (let i = 0; i < columns * rows; i++) {
    const cx = margin + (((i % columns) + 0.5) * available) / columns
    const cy =
      margin + ((Math.floor(i / columns) + 0.5) * (height - 2 * margin)) / rows
    const w = chord ? across : along
    const h = chord ? along : across
    const x = cx - w / 2
    const y = cy - h / 2 + 3
    line(x, y - 12, x + w, y - 12, 0.16)
    for (let s = 0; s < strings; s++) {
      const text = String(s + 1)
      if (chord) {
        const sx = x + (left ? s : strings - 1 - s) * stringGap
        line(sx, y, sx, y + h)
        if (numbers) labels.push({ x: sx, y: y + h + 5, text })
      } else {
        const sy = y + s * stringGap
        line(x, sy, x + w, sy)
        if (numbers)
          labels.push({ x: left ? x + w + 4 : x - 4, y: sy + 1, text })
      }
    }

    const step = along / frets
    for (let f = 0; f <= frets; f++) {
      const weight = f === 0 && start === 1 ? 1 : 0.22
      if (chord) line(x, y + f * step, x + w, y + f * step, weight)
      else {
        const fx = x + (left ? frets - f : f) * step
        line(fx, y, fx, y + h, weight)
      }
      if (!start || f === frets) continue
      const fret = start + f
      const text = String(fret)
      if (chord) {
        labels.push({
          x: left ? x + w + 4 : x - 4,
          y: y + (f + 0.5) * step + 1,
          text,
        })
      } else {
        const mid = x + (left ? frets - f - 0.5 : f + 0.5) * step
        labels.push({ x: mid, y: y - 3, text })
        if (fret % 12 === 0) {
          dots.push(
            { x: mid - 1.25, y: y + h + 4 },
            { x: mid + 1.25, y: y + h + 4 }
          )
        } else if ([3, 5, 7, 9].includes(fret % 12)) {
          dots.push({ x: mid, y: y + h + 4 })
        }
      }
    }
  }
  return { width, height, count: columns * rows, lines, dots, labels }
}
export type Sheet = ReturnType<typeof layout>
