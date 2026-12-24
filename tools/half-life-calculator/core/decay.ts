/// <reference lib="es2023.intl" />
import { Decimal } from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"

const D = Decimal.clone({ precision: 56 })
const ln2 = new D(2).ln()
export const fields = ["remaining", "initial", "elapsed", "half"] as const
export type Field = (typeof fields)[number]
export type Values = Record<Field, string>
export type InputValues = Record<
  Field,
  string | { text: string; exact: Decimal }
>
export function textOf(entry: InputValues[Field]) {
  return typeof entry === "string" ? entry : entry.text
}
export const seconds: Record<string, number> = {
  s: 1,
  min: 60,
  h: 3600,
  d: 86400,
  yr: 31557600,
}
export const formula = {
  remaining: "N(t) = N₀ × 2^(−t/H)",
  initial: "N₀ = N(t) × 2^(t/H)",
  elapsed: "t = H × ln(N₀ / N(t)) / ln(2)",
  half: "H = t × ln(2) / ln(N₀ / N(t))",
}
function read(raw: string, lang: string) {
  const text = raw.trim().replaceAll("−", "-")
  if (text.length > 24) return
  const parsed = parseDecimalText(text, lang, {
    allowGrouping: false,
    allowOutOfRange: true,
  })
  if (parsed.kind !== "valid" || /[eE][+-]?\d{6}/u.test(parsed.value)) return
  return new D(parsed.value)
}

export function calculate(
  target: Field,
  input: InputValues,
  units: Values,
  lang: string
) {
  const invalid: Field[] = []
  const values: Partial<Record<Field, Decimal>> = {}
  for (const k of fields) {
    const entry = input[k]
    if (k === target || !textOf(entry).trim()) continue
    const n = typeof entry === "string" ? read(entry, lang) : entry.exact
    if (!n || n.lt(0) || (n.isZero() && k !== "elapsed")) invalid.push(k)
    else values[k] = n
  }
  if (invalid.length) return { invalid, error: "invalid" } as const
  if (Object.keys(values).length !== 3) return { invalid }
  const toHalfUnit = new D(seconds[units.elapsed]!).div(seconds[units.half]!)
  let count: Decimal, initial: Decimal, half: Decimal, value: Decimal
  if (target === "half" || target === "elapsed") {
    initial = values.initial!
    const remaining = values.remaining!
    if (remaining.gt(initial))
      return {
        invalid: ["remaining", "initial"] as Field[],
        error: "growth",
      } as const
    if (
      target === "half" &&
      (values.elapsed!.isZero() || initial.eq(remaining))
    )
      return {
        invalid: ["remaining", "initial", "elapsed"] as Field[],
        error: "noHalf",
      } as const
    count = initial.div(remaining).ln().div(ln2)
    half =
      target === "half"
        ? values.elapsed!.times(toHalfUnit).div(count)
        : values.half!
    value = target === "half" ? half : count.times(half).div(toHalfUnit)
  } else {
    half = values.half!
    count = values.elapsed!.times(toHalfUnit).div(half)
    if (count.gt(10000)) return { invalid, error: "range" } as const
    const factor = new D(2).pow(count)
    initial =
      target === "initial" ? values.remaining!.times(factor) : values.initial!
    value = target === "initial" ? initial : initial.div(factor)
  }
  const number = new Intl.NumberFormat(lang, {
    maximumSignificantDigits: 20,
    useGrouping: false,
  })
  function format(n: Decimal, digits = 10) {
    const rounded = n.toSignificantDigits(digits)
    if (rounded.e < -5 || rounded.e >= 10) return rounded.toExponential()
    return number.format(rounded.toFixed() as `${number}`)
  }
  // Keep the solution for inverse calculations. Show extra digits if
  // rounding would make two distinct amounts look identical.
  const other =
    target === "initial"
      ? values.remaining
      : target === "remaining"
        ? initial
        : undefined
  const close =
    other &&
    !value.eq(other) &&
    value.toSignificantDigits(10).eq(other.toSignificantDigits(10))
  const result = {
    exact: value,
    value: format(value, close ? 20 : 10),
    percent:
      format(
        (target === "remaining" ? value : values.remaining!)
          .div(initial)
          .times(100)
      ) + "%",
    count: format(count),
    constant: format(ln2.div(half)) + " " + units.half + "⁻¹",
    mean: format(half.div(ln2)) + " " + units.half,
    steps: Array.from({ length: 5 }, (_, i) => ({
      time: format(half.times(i + 1)) + " " + units.half,
      amount: format(initial.div(2 ** (i + 1))),
    })),
  }
  return { invalid, result }
}
