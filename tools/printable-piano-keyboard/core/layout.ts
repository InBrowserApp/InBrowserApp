const paper = { a4: [210, 297], letter: [215.9, 279.4] } as const
export type Settings = {
  paper: keyof typeof paper
  octaves: 1 | 2 | 3
  labels: "blank" | "white" | "sharps" | "flats"
  first: boolean
  outline: boolean
}
export const initial: Settings = {
  paper: "a4",
  octaves: 2,
  labels: "white",
  first: true,
  outline: false,
}
const names = "CDEFGAB"
export const stroke = 0.3
type Key = {
  x: number
  y: number
  width: number
  height: number
  dark: boolean
  label: string
  font: number
}

// All dimensions use millimeters from the top-left of the sheet.
export function layout({
  paper: format,
  octaves,
  labels,
  first,
  outline,
}: Settings) {
  const [width, height] = paper[format]
  const columns = octaves === 1 ? 2 : 1
  const rows = octaves === 3 ? 5 : 4
  const span = (width - 26 - (columns - 1) * 12) / columns
  const step = (height - 24) / rows
  const count = columns * rows
  const whites = octaves * 7 + 1
  const w = span / whites
  const h = step - 18
  const lines = []
  const keys: Key[] = []
  for (let i = 0; i < count; i++) {
    const x = 13 + (i % columns) * (span + 12)
    const y = 12 + Math.floor(i / columns) * step + 15
    lines.push({ x1: x, x2: x + span, y: y - 5 })
    const show = labels !== "blank" && (!first || i === 0)
    for (let n = 0; n < whites; n++) {
      keys.push({
        x: x + n * w,
        y,
        width: w,
        height: h,
        dark: false,
        label: show ? names[n % 7]! : "",
        font: 4,
      })
    }
    for (let n = 0; n < whites - 1; n++) {
      const left = names[n % 7]!
      if (left === "E" || left === "B") continue
      const label =
        labels === "sharps"
          ? left + "#"
          : labels === "flats"
            ? names[(n % 7) + 1] + "b"
            : ""
      keys.push({
        x: x + (n + 1 - 0.32) * w,
        y,
        width: 0.64 * w,
        height: h * 0.6,
        dark: !outline,
        label: show ? label : "",
        font: octaves === 3 ? 2.9 : 3.6,
      })
    }
  }
  return { width, height, lines, keys, count }
}
export type Sheet = ReturnType<typeof layout>
