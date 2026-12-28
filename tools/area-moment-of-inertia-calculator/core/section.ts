import { parseDecimalText } from "@workspace/localized-number"

export const fields = {
  rectangle: ["width", "height"],
  box: ["width", "height", "wall"],
  circle: ["diameter"],
  pipe: ["diameter", "wall"],
  beam: ["width", "height", "web", "flange"],
} as const
export type Shape = keyof typeof fields
export type Field = (typeof fields)[Shape][number]
export type Dimensions = Record<Field, number>

// Split hollow sections into strips to avoid cancellation in thin walls.
export function properties(shape: Shape, d: Dimensions) {
  const round = shape === "circle" || shape === "pipe"
  const b = round ? d.diameter : d.width
  const h = round ? b : d.height
  const t = d.wall
  if ((shape === "box" || shape === "pipe") && 2 * t >= Math.min(b, h))
    return { field: "wall", error: "thin" } as const
  if (shape === "beam") {
    if (d.web >= b) return { field: "web", error: "webError" } as const
    if (2 * d.flange >= h)
      return { field: "flange", error: "flangeError" } as const
  }
  let area, ix, iy
  if (round) {
    const inner = shape === "pipe" ? b - 2 * t : 0
    area = shape === "pipe" ? Math.PI * t * (b - t) : (Math.PI * b ** 2) / 4
    ix = iy = (area * (b ** 2 + inner ** 2)) / 16
  } else if (shape === "rectangle") {
    area = b * h
    ix = (area * h ** 2) / 12
    iy = (area * b ** 2) / 12
  } else {
    const f = shape === "beam" ? d.flange : t
    const w = shape === "beam" ? d.web : 2 * t
    const gap = h - 2 * f
    const sides = gap * w
    const caps = 2 * b * f
    area = caps + sides
    ix = caps * (f ** 2 / 12 + ((h - f) / 2) ** 2) + (sides * gap ** 2) / 12
    const sideMoment =
      shape === "beam" ? w ** 2 / 12 : t ** 2 / 12 + ((b - t) / 2) ** 2
    iy = (caps * b ** 2) / 12 + sides * sideMoment
  }
  const sx = (2 * ix) / h
  const sy = (2 * iy) / b
  if (
    ![area, ix, iy, sx, sy].every(
      (value) => Number.isFinite(value) && value > 0
    )
  )
    return { error: "range" } as const
  return { area, ix, iy, sx, sy, b, h }
}

export function format(value: number, lang: string, digits = 8) {
  return value.toLocaleString(lang, {
    useGrouping: false,
    maximumSignificantDigits: digits,
  })
}
function read(text: string, lang: string) {
  const normalized = text.replace(/[０-９．，]/g, (c) => c.normalize("NFKC"))

  const parsed = parseDecimalText(normalized, lang, { allowGrouping: false })
  return parsed.kind === "valid" ? Number(parsed.value) : NaN
}

export const millimeters = { mm: 1, cm: 10, in: 25.4 }
export type Unit = keyof typeof millimeters
export type Inputs = Record<Field, string>
const sample = {
  width: "50",
  height: "100",
  wall: "3",
  web: "5",
  flange: "8",
  diameter: "60",
}
export function convert(input: Inputs, from: Unit, to: Unit, lang: string) {
  const next = { ...input }
  for (const key of Object.keys(input) as Field[]) {
    const value = (read(input[key], lang) * millimeters[from]) / millimeters[to]
    // Keep full precision so a wall exactly half the width stays invalid.
    if (Number.isFinite(value)) next[key] = format(value, lang, 17)
  }
  return next
}
export function example(unit: Unit, lang: string) {
  return convert(sample, "mm", unit, lang)
}
export function calculate(shape: Shape, input: Inputs, lang: string) {
  const d = { width: 0, height: 0, diameter: 0, wall: 0, web: 0, flange: 0 }
  for (const field of fields[shape]) {
    const text = input[field].trim()
    if (!text) return { error: "empty" } as const
    d[field] = read(text, lang)
    if (!Number.isFinite(d[field]) || d[field] <= 0)
      return { error: "positive", field } as const
  }
  const result = properties(shape, d)
  return result.error ? result : { ...result, d }
}
