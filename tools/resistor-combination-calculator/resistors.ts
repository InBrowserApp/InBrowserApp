import { parseDecimalText } from "@workspace/localized-number"

export const families = [6, 12, 24, 96] as const
export const units = { Ω: 1, kΩ: 1000, MΩ: 1000000 }
export type Unit = keyof typeof units
export type Family = (typeof families)[number]
const modes = ["single", "series", "parallel"] as const

// IEC 60063. E6 and E12 are subsets of E24, whose values differ from
// simply rounding a geometric progression. Work in hundredths of an ohm.
const e24 = [
  10, 11, 12, 13, 15, 16, 18, 20, 22, 24, 27, 30, 33, 36, 39, 43, 47, 51, 56,
  62, 68, 75, 82, 91,
]
export function parts(family: Family) {
  const decade = Array.from({ length: family }, (_, i) =>
    family === 96
      ? Math.round(100 * 10 ** (i / 96))
      : 10 * e24[(24 / family) * i]!
  )
  return Array.from({ length: 7 }, (_, i) =>
    decade.map((n) => BigInt(n * 10 ** i))
  )
    .flat()
    .concat(1000000000n)
}

function closest(
  values: bigint[],
  mode: (typeof modes)[number],
  target: bigint,
  scale: bigint
) {
  let lo = 0,
    hi = values.length - 1
  let best:
    | {
        a: bigint
        b: bigint
        numerator: bigint
        denominator: bigint
        difference: bigint
        error: bigint
      }
    | undefined
  // Both formulas increase with either part. Below target we can discard
  // the smaller part, and above target we can discard the larger one.
  while (lo <= hi) {
    const a = values[lo]!
    const b = mode === "single" ? 0n : values[hi]!
    const numerator = mode === "parallel" ? a * b : a + b
    const denominator = mode === "parallel" ? a + b : 1n
    const difference = numerator * scale - target * denominator
    const error = difference < 0n ? -difference : difference
    const order = best
      ? error * best.denominator - best.error * denominator
      : -1n
    if (!best || order < 0n || (order === 0n && b - a < best.b - best.a)) {
      best = { a, b, numerator, denominator, difference, error }
    }
    if (mode === "single" || difference <= 0n) lo++
    else hi--
  }
  const { a, b, numerator, denominator, difference } = best!
  return {
    mode,
    a: Number(a) / 100,
    b: Number(b) / 100,
    resistance: Number(numerator) / Number(denominator) / 100,
    error: Number(difference) / Number(target * denominator),
  }
}

export function calculate(
  raw: string,
  unit: Unit,
  family: Family,
  lang: string
) {
  const text = raw.trim()
  if (!text) return null
  if (text.length > 24 || /e/i.test(text)) return "invalid"
  const parsed = parseDecimalText(
    text.replace(/[０-９，．]/g, (c) => c.normalize("NFKC")),
    lang,
    { allowGrouping: false }
  )
  if (parsed.kind !== "valid") return "invalid"
  const fraction = parsed.value.split(".")[1] ?? ""
  const scale = 10n ** BigInt(fraction.length)
  const target =
    BigInt(parsed.value.replace(".", "")) * BigInt(units[unit] * 100)
  if (target < 100n * scale || target > 1000000000n * scale) return "invalid"
  const values = parts(family)
  return modes.map((mode) => closest(values, mode, target, scale))
}

export function ohms(n: number, lang: string) {
  const unit = n >= 1e6 ? "MΩ" : n >= 1e3 ? "kΩ" : "Ω"
  return (
    (n / units[unit]).toLocaleString(lang, { maximumSignificantDigits: 9 }) +
    " " +
    unit
  )
}
