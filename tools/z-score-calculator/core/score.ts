import { parseDecimalText } from "@workspace/localized-number"
import { Decimal } from "decimal.js"
import { pnorm, qnorm } from "lib-r-math.js"

export const modes = ["raw", "z", "percentile"] as const
export type Mode = (typeof modes)[number]
export type Field = Mode | "mean" | "sd"
export type Inputs = Record<Field, string>
type ErrorKey = "invalid" | "positive" | "percentError" | "range"

export const inputLimit = 80

// Adding a mean near 1e100 to a product of two 80-digit inputs
// near 1e-100 can span up to 459 decimal places.
const Precise = Decimal.clone({ precision: 480 })

function inRange(value: Decimal) {
  return value.isZero() || (value.e >= -100 && value.abs().lte("1e100"))
}

function inverse(percent: Decimal) {
  // Subtract before converting to double. Near the median the inverse
  // normal CDF is linear to within 1.1e-14 relative error at this cutoff.
  const offset = percent.minus(50).div(100)
  if (offset.abs().lte("1e-7")) return offset.times(Math.sqrt(2 * Math.PI))
  const upper = percent.gt(50)
  const tail = upper ? new Precise(100).minus(percent) : percent
  return new Precise(qnorm(tail.div(100).toNumber(), 0, 1, !upper, false))
}

export function calculate(mode: Mode, input: Inputs, lang: string) {
  const errors: Partial<Record<Field, ErrorKey>> = {}
  function read(key: Field) {
    const parsed = parseDecimalText(input[key].replace(/−/g, "-"), lang, {
      allowGrouping: false,
    })
    if (parsed.kind === "empty") return
    if (parsed.kind === "invalid") {
      errors[key] = "invalid"
      return
    }
    const value = new Precise(parsed.value)
    if (!inRange(value)) errors[key] = "range"
    else if (key === "sd" && value.lte(0)) errors[key] = "positive"
    else if (key === "percentile" && (value.lte(0) || value.gte(100)))
      errors[key] = "percentError"
    else return value
    return undefined
  }
  const known = read(mode),
    mean = read("mean"),
    sd = read("sd")
  if (!known || !mean || !sd) return { errors, result: null }
  const z =
    mode === "raw"
      ? known.minus(mean).div(sd)
      : mode === "z"
        ? known
        : inverse(known)
  const raw = mode === "raw" ? known : mean.plus(z.times(sd))
  // Work in the smaller tail in both directions to preserve near-100 percentiles.
  const tail = new Precise(pnorm(-Math.abs(z.toNumber()))).times(100)
  const percentile =
    mode === "percentile"
      ? known
      : z.gt(0)
        ? new Precise(100).minus(tail)
        : tail
  return { errors, result: { raw, z, percentile } }
}

// Input fields must round-trip in the current locale, even when converting a very small tail.
export function editable(
  result: Record<Mode, Decimal>,
  mode: Mode,
  lang: string
) {
  const value = result[mode]
  if (
    !inRange(value) ||
    (mode === "percentile" && (value.isZero() || value.eq(100)))
  )
    return ""
  // A rounded percentile near 50 can erase a small but meaningful z-score.
  if (
    mode === "percentile" &&
    inverse(value).minus(result.z).abs().gt(result.z.abs().times("1e-9"))
  )
    return ""
  const text = exact(mode === "z" ? value.toSignificantDigits(15) : value, lang)
  return text.length <= inputLimit ? text : ""
}

export function exact(value: Decimal, lang: string) {
  const text = value.toString()
  if (text.includes("e")) return text
  return text.replace(".", (1.1).toLocaleString(lang)[1]!)
}

export function display(value: Decimal, lang: string) {
  if (value.isZero()) return "0"
  const scientific = value.e < -6 || value.e >= 12
  return new Intl.NumberFormat(lang, {
    useGrouping: false,
    maximumSignificantDigits: 10,
    notation: scientific ? "scientific" : "standard",
  }).format(value.toNumber())
}

export function rank(value: Decimal, lang: string) {
  if (value.lt("0.000001"))
    return "< " + display(new Decimal("0.000001"), lang) + "%"
  if (value.gt("99.999999"))
    return "> " + display(new Decimal("99.999999"), lang) + "%"
  return display(value, lang) + "%"
}
