import { parseDecimalText } from "@workspace/localized-number"

export const units = { m: 1, cm: 0.01, mm: 0.001, ft: 0.3048, in: 0.0254 }
export type Unit = keyof typeof units
export const knowns = ["length", "period", "frequency"] as const
export type Known = (typeof knowns)[number]
export type Inputs = { value: string | number; gravity: string; angle: string }

export function format(n: number, lang: string) {
  const scientific = n > 0 && (n < 1e-5 || n >= 1e9)
  const [mantissa, exponent] = (
    scientific ? n.toExponential(8) : String(n)
  ).split("e")
  return (
    Number(mantissa).toLocaleString(lang, {
      useGrouping: false,
      maximumSignificantDigits: 9,
    }) + (exponent ? "e" + exponent : "")
  )
}

// K(sin²(θ/2)) = π / (2 AGM(1, cos(θ/2))). Use the leading
// series term near zero to avoid losing the change in a subtraction.
function extension(angle: number) {
  const radians = (angle * Math.PI) / 180
  if (radians < 0.0001) return radians ** 2 / 16
  let a = 1,
    b = Math.cos(radians / 2)
  while (a - b > Number.EPSILON) {
    const mean = (a + b) / 2
    b = Math.sqrt(a * b)
    a = mean
  }
  return 1 / a - 1
}

export function calculate(
  known: Known,
  input: Inputs,
  unit: Unit,
  lang: string
) {
  const errors: Partial<Record<keyof Inputs, "positive" | "range">> = {}
  function read(key: keyof Inputs) {
    const raw = input[key]
    if (typeof raw === "number") return raw
    const parsed = parseDecimalText(
      raw.replace(/[０-９．，＋－]/g, (c) => c.normalize("NFKC")),
      lang,
      { allowGrouping: false }
    )
    const angle = key === "angle"
    if (parsed.kind === "empty") return angle ? 0 : undefined
    const n = parsed.kind === "valid" ? Number(parsed.value) : NaN
    if (angle ? n >= 0 && n <= 90 : n > 0) return Math.abs(n)
    errors[key] = angle ? "range" : "positive"
    return
  }
  const value = read("value"),
    gravity = read("gravity"),
    angle = read("angle")
  if (!value || !gravity || angle === undefined) return { errors }
  const delta = extension(angle)
  const scale =
    (2 * Math.PI * (1 + delta) * Math.sqrt(units[unit])) / Math.sqrt(gravity)
  const period =
    known === "length"
      ? scale * Math.sqrt(value)
      : known === "period"
        ? value
        : 1 / value
  const length = known === "length" ? value : (period / scale) ** 2
  const frequency = known === "frequency" ? value : 1 / period
  const half = period / 2
  if (
    (angle > 0 && delta === 0) ||
    ![length, period, frequency, half].every(
      (n) => n >= 2 ** -1022 && Number.isFinite(n)
    )
  )
    return { errors, limit: true }
  return {
    errors,
    result: {
      length,
      period,
      frequency,
      half,
      increase: delta * 100,
      gravity,
      angle,
    },
  }
}
