import { parseDecimalText } from "@workspace/localized-number"
export type Unit = "mm" | "in"
export const example = { stay: "420", front: "50", rear: "34", stock: "116" }
export type Field = keyof typeof example
export const pitch = 12.7
export const maximum = { mm: 2540, in: 100 }

// Work in half-inch pitches. A tooth occupies one pitch along each model circle.
export function pathLength(distance: number, front: number, rear: number) {
  const r = front / (2 * Math.PI),
    s = rear / (2 * Math.PI)
  if (distance <= r + s) return null
  const k = (r - s) / distance
  const cos = Math.sqrt(1 - k * k)
  const loop =
    2 * distance * cos + (front + rear) / 2 + 2 * (r - s) * Math.asin(k)
  // Avoid adding a whole pair when an exact multiple lands a few ulps above it.
  const paired = 2 * Math.ceil(loop / 2 - 1e-12)
  return { r, s, distance, k, cos, loop, paired, front, rear }
}
export function calculate(
  input: typeof example,
  source: Unit,
  unit: Unit,
  lang: string
) {
  const errors: Partial<
    Record<Field, "stayError" | "teethError" | "stockError" | "overlap">
  > = {}
  function read(key: Field) {
    const parsed = parseDecimalText(
      input[key].replace(/[０-９．，]/g, (c) => c.normalize("NFKC")),
      lang,
      { allowGrouping: key === "stock" }
    )
    if (parsed.kind === "empty") return NaN
    const n = parsed.kind === "valid" ? Number(parsed.value) : NaN
    if (key === "stay") {
      if (n > 0 && n <= maximum[source]) return n
      errors[key] = "stayError"
    } else if (key === "stock") {
      if (Number.isInteger(n) && n > 0 && n <= 1000) return n
      errors[key] = "stockError"
    } else {
      if (Number.isInteger(n) && n >= 6 && n <= 120) return n
      errors[key] = "teethError"
    }
    return NaN
  }
  const stay = read("stay"),
    front = read("front"),
    rear = read("rear"),
    stock = read("stock")
  const distance = source === "mm" ? stay / pitch : stay * 2
  const converted = unit === "mm" ? distance * pitch : distance / 2
  const display =
    source === unit || !stay
      ? input.stay
      : converted.toLocaleString(lang, {
          useGrouping: false,
          maximumSignificantDigits: 12,
        })
  let path
  if (stay && front && rear) {
    path = pathLength(distance, front, rear)
    if (!path) errors.stay = "overlap"
  }
  return { path, display, errors, stock }
}
