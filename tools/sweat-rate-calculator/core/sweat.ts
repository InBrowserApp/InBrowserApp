import { parseDecimalText } from "@workspace/localized-number"
import Decimal from "decimal.js"

export type Field = "before" | "after" | "minutes" | "drink" | "urine"
export type Weight = "kg" | "lb"
export type Fluid = "mL" | "US fl oz"
export const limits = { kg: 300, lb: 700, mL: 20000, "US fl oz": 700 }
const mlPerOunce = "29.5735295625"

export function calculate(
  input: Record<Field, string>,
  weight: Weight,
  fluid: Fluid,
  lang: string
) {
  const errors: Partial<
    Record<Field, "weightError" | "timeError" | "fluidError">
  > = {}
  function read(k: Field) {
    const raw = input[k].trim()
    if (!raw) return k === "urine" ? new Decimal(0) : undefined
    const parsed =
      raw.length > 32
        ? null
        : parseDecimalText(
            raw.replace(/[０-９．，＋－]/g, (c) => c.normalize("NFKC")),
            lang,
            { allowGrouping: false }
          )
    const mass = k === "before" || k === "after"
    if (
      parsed?.kind === "valid" &&
      /^\+?\d+(?:\.\d{0,2})?$/.test(parsed.value)
    ) {
      const value = new Decimal(parsed.value)
      if (
        k === "minutes"
          ? value.isInteger() && value.gt(0) && value.lte(1440)
          : mass
            ? value.gt(0) && value.lte(limits[weight])
            : value.lte(limits[fluid])
      )
        return value
    }
    errors[k] =
      k === "minutes" ? "timeError" : mass ? "weightError" : "fluidError"
    return undefined
  }
  const before = read("before"),
    after = read("after"),
    minutes = read("minutes"),
    drink = read("drink"),
    urine = read("urine")
  if (!before || !after || !minutes || !drink || !urine) return { errors }
  const change = after.minus(before)
  const total = drink
    .minus(urine)
    .times(fluid === "mL" ? 1 : mlPerOunce)
    .minus(change.times(weight === "kg" ? 1000 : "453.59237"))
  if (total.lt(0)) return { errors, negative: true }
  return {
    errors,
    result: { change, total, rate: total.times(60).div(minutes) },
  }
}

export function formatVolume(ml: Decimal, lang: string, hourly: boolean) {
  function format(n: Decimal) {
    const tiny = n.gt(0) && n.lt(0.005)
    return (
      (tiny ? "< " : "") +
      (tiny ? 0.01 : n.toNumber()).toLocaleString(lang, {
        maximumFractionDigits: 2,
      })
    )
  }
  const suffix = hourly ? "/h" : ""
  return [
    format(ml.div(1000)) + " L" + suffix,
    format(ml.div(mlPerOunce)) + " US fl oz" + suffix,
  ]
}
