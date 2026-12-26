import { parseDecimalText } from "@workspace/localized-number"
import { Decimal } from "decimal.js"
import { pnorm, qnorm } from "lib-r-math.js"

export const modes = ["raw", "z", "percentile"] as const
export type Mode = (typeof modes)[number]
export type Field = Mode | "mean" | "sd"
export type Inputs = Record<Field, string>
type ErrorKey = "invalid" | "positive" | "percentError" | "range"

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
    const value = new Decimal(parsed.value)
    if (
      value.abs().gt("1e100") ||
      (!value.isZero() && value.abs().lt("1e-100"))
    )
      errors[key] = "range"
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
  // Invert the smaller tail to retain precision close to the 100th percentile.
  const upper = known.gt(50)
  const z =
    mode === "raw"
      ? known.minus(mean).div(sd)
      : mode === "z"
        ? known
        : new Decimal(
            qnorm(
              (upper ? new Decimal(100).minus(known) : known)
                .div(100)
                .toNumber(),
              0,
              1,
              !upper,
              false
            )
          )
  const raw = mode === "raw" ? known : mean.plus(z.times(sd))
  const percentile =
    mode === "percentile" ? known : new Decimal(pnorm(z.toNumber())).times(100)
  return { errors, result: { raw, z, percentile } }
}

export function display(value: Decimal, lang: string) {
  if (value.isZero()) return "0"
  const scientific = value.e < -6 || value.e >= 12
  return value.toNumber().toLocaleString(lang, {
    useGrouping: false,
    maximumSignificantDigits: 10,
    notation: scientific ? "scientific" : "standard",
  })
}

export function rank(value: Decimal, lang: string) {
  if (value.lt("0.000001"))
    return "< " + display(new Decimal("0.000001"), lang) + "%"
  if (value.gt("99.999999"))
    return "> " + display(new Decimal("99.999999"), lang) + "%"
  return display(value, lang) + "%"
}
