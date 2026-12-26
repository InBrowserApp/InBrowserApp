import { Decimal } from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"

export const densities = { PLA: 1.24, PETG: 1.27, ABS: 1.04 }
export type Inputs = Record<"gross" | "tare" | "density" | "job", string>
export type Unit = "g" | "m"

const D = Decimal.clone({ precision: 48 })
const pi = D.acos(-1)

export function calculate(
  input: Inputs,
  diameter: number,
  unit: Unit,
  lang: string
) {
  const errors: Partial<
    Record<keyof Inputs, "invalid" | "positive" | "lighter">
  > = {}
  function read(field: keyof Inputs) {
    const text = input[field].trim()
    if (!text) return
    const parsed =
      text.length <= 20 &&
      !/[eE]/.test(text) &&
      parseDecimalText(text, lang === "th" ? "th-u-nu-thai" : lang, {
        allowGrouping: field !== "density",
      })
    const value = parsed && parsed.kind === "valid" ? new D(parsed.value) : null
    const positive = field === "density" || field === "job"
    if (!value || value.lt(0) || (positive && value.isZero())) {
      errors[field] = positive ? "positive" : "invalid"
      return
    }
    return value
  }
  const gross = read("gross")
  const tare = read("tare")
  const density = read("density")
  const job = read("job")
  if (!gross || !tare) return { errors }
  if (tare.gt(gross)) {
    errors.tare = "lighter"
    return { errors }
  }
  const grams = gross.minus(tare)
  // A 1 m cylinder with area in mm² has the same numerical volume in cm³.
  const meters =
    density && grams.div(pi.times(new D(diameter).div(2).pow(2)).times(density))
  const available = unit === "g" ? grams : meters
  return { errors, grams, meters, balance: job && available?.minus(job) }
}
