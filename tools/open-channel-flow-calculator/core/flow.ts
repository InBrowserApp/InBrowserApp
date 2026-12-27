import { parseDecimalText } from "@workspace/localized-number"

export type Target = "flow" | "depth"
export type Unit = "m" | "ft"
export type Field = "width" | "side" | "known" | "grade" | "roughness"
export type Inputs = Record<Field, string>
export function format(value: number, lang: string, digits = 6) {
  return value.toLocaleString(lang, {
    useGrouping: false,
    maximumSignificantDigits: digits,
  })
}
export function example(lang: string): Inputs {
  return {
    width: "2",
    side: "0",
    known: "1",
    grade: format(0.1, lang),
    roughness: format(0.015, lang),
  }
}
function read(text: string, lang: string) {
  const normalized = text
    .replace(/[０-９．，]/g, (c) => c.normalize("NFKC"))
    .replace(/[๐-๙]/g, (d) => String(d.charCodeAt(0) - 0xe50))
  const parsed = parseDecimalText(normalized, lang, { allowGrouping: false })
  return parsed.kind === "valid" ? Number(parsed.value) : NaN
}
const metres = { m: 1, ft: 0.3048 }
export function convert(
  input: Inputs,
  target: Target,
  from: Unit,
  to: Unit,
  lang: string
) {
  const ratio = metres[from] / metres[to]
  function convertField(text: string, factor: number) {
    const value = read(text, lang) * factor
    return Number.isFinite(value) ? format(value, lang, 12) : text
  }
  return {
    ...input,
    width: convertField(input.width, ratio),
    known: convertField(input.known, target === "flow" ? ratio : ratio ** 3),
  }
}
export function calculate(
  input: Inputs,
  target: Target,
  unit: Unit,
  lang: string
) {
  const values = {} as Record<Field, number>
  for (const key of ["width", "side", "known", "grade", "roughness"] as const) {
    const value = read(input[key], lang)
    const zero = key === "width" || key === "side"
    if (!input[key].trim()) return { error: "empty" as const }
    if (!(zero ? value >= 0 : value > 0))
      return {
        invalid: key,
        error: zero ? ("nonnegative" as const) : ("positive" as const),
      }
    if (value > 1e24 || (value > 0 && value < 1e-24))
      return { invalid: key, error: "range" as const }
    values[key] = value
  }
  const { width, side, known, grade, roughness } = values
  if (!width && !side)
    return { invalid: "side" as const, error: "geometry" as const }
  // Work in metres so US results use the exact foot conversion.
  const scale = metres[unit]
  const b = width * scale
  const coefficient = Math.sqrt(grade / 100) / roughness
  function section(y: number) {
    const area = y * (b + side * y)
    const perimeter = b + 2 * y * Math.hypot(1, side)
    const radius = area / perimeter
    const velocity = coefficient * radius ** (2 / 3)
    return { area, perimeter, radius, velocity, flow: area * velocity }
  }
  let y = known * scale
  if (target === "depth") {
    const discharge = known * scale ** 3
    // Discharge increases with depth. Bisect in log space for shallow flows too.
    let low = -24,
      high = 24
    for (let i = 0; i < 60; i++) {
      const mid = (low + high) / 2
      y = 10 ** mid
      if (section(y).flow < discharge) low = mid
      else high = mid
    }
    if (Math.abs(section(y).flow / discharge - 1) > 1e-10)
      return { error: "range" as const }
  }
  const { area, perimeter, radius, velocity, flow } = section(y)
  return {
    result: {
      depth: y / scale,
      flow: flow / scale ** 3,
      area: area / scale ** 2,
      perimeter: perimeter / scale,
      radius: radius / scale,
      velocity: velocity / scale,
      top: (b + 2 * side * y) / scale,
      width,
    },
  }
}
