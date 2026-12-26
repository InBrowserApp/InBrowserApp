import { parseDecimalText } from "@workspace/localized-number"

export type Unit = "mm" | "in"
export type Measure = "pcd" | "spacing"
export const initial = {
  count: "6",
  size: "100",
  start: "0",
  centerX: "0",
  centerY: "0",
  hole: "",
}
export type Inputs = typeof initial
export type Field = keyof Inputs
export type Layout = NonNullable<ReturnType<typeof calculate>["layout"]>

function read(text: string, lang: string) {
  const raw = text.trim().replace(/[０-９．，－]/g, (c) => c.normalize("NFKC"))
  const parsed = parseDecimalText(raw, lang, { allowGrouping: false })
  return parsed.kind === "valid" && !/e/i.test(parsed.value)
    ? Number(parsed.value)
    : NaN
}

export function editNumber(value: number, lang: string) {
  return new Intl.NumberFormat(lang, {
    useGrouping: false,
    maximumSignificantDigits: 14,
  })
    .format(value)
    .replace(/[\u061c\u200e\u200f]/g, "")
}

export function convert(input: Inputs, unit: Unit, lang: string) {
  const next = { ...input }
  for (const key of ["size", "centerX", "centerY", "hole"] as const) {
    const value = read(input[key], lang)
    if (Number.isFinite(value))
      next[key] = editNumber(unit === "mm" ? value * 25.4 : value / 25.4, lang)
  }
  return next
}

export function calculate(
  input: Inputs,
  unit: Unit,
  measure: Measure,
  clockwise: boolean,
  lang: string
) {
  const errors: Partial<
    Record<Field, "countError" | "lengthError" | "centerError" | "angleError">
  > = {}
  const factor = unit === "mm" ? 1 : 25.4
  // Allow roundoff at the endpoints after switching units.
  const inRange = (value: number, center = false) =>
    Math.abs(value * factor) <= 1e6 + 1e-7 &&
    (center || value * factor >= 0.001 - 1e-16)
  function length(key: "size" | "hole" | "centerX" | "centerY") {
    if (key !== "size" && !input[key].trim()) return 0
    const value = read(input[key], lang)
    const center = key === "centerX" || key === "centerY"
    if (!inRange(value, center))
      errors[key] = center ? "centerError" : "lengthError"
    return value
  }
  const size = length("size"),
    hole = length("hole"),
    cx = length("centerX"),
    cy = length("centerY")
  const count = read(input.count, lang)
  const start = read(input.start, lang)
  if (!Number.isInteger(count) || count < 2 || count > 360)
    errors.count = "countError"
  if (!Number.isFinite(start) || Math.abs(start) > 360)
    errors.start = "angleError"
  if (errors.size || errors.count) return { errors }

  const step = 360 / count
  const sine = Math.sin(Math.PI / count)
  const pcd = measure === "pcd" ? size : size / sine
  const spacing = measure === "spacing" ? size : size * sine
  // Keep the two dimensions in sync even while another field is being edited.
  const other = measure === "pcd" ? spacing : pcd
  const alternate = inRange(other) ? other : undefined
  if (Object.keys(errors).length) return { errors, alternate }
  const radius = pcd / 2
  const positions = Array.from({ length: count }, (_, i) => {
    const degrees = start + (clockwise ? -i : i) * step
    const angle = (degrees + 720) % 360
    const rad = (angle * Math.PI) / 180
    const dx = Math.cos(rad),
      dy = Math.sin(rad)
    return { n: i + 1, angle, dx, dy, x: cx + radius * dx, y: cy + radius * dy }
  })
  return {
    errors,
    alternate,
    layout: {
      positions,
      pcd,
      spacing,
      step,
      hole,
      overlap: hole > spacing * (1 + 1e-13),
    },
  }
}

// The same precision is used in the table, clipboard and downloaded coordinates.
export function fixed(value: number) {
  return String(Number(value.toFixed(8)))
}
