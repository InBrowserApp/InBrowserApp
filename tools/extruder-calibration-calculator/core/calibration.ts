import { normalizePair } from "@workspace/ui/lib/coordinate-pair"
import { Decimal } from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"

export type Firmware = "marlin" | "klipper"
export type Method = "marks" | "direct"
export type Inputs = Record<
  Firmware | "requested" | "before" | "after" | "actual",
  string
>
const D = Decimal.clone({ precision: 32 })

export function calculate(
  values: Inputs,
  firmware: Firmware,
  method: Method,
  lang: string
) {
  const errors: Partial<
    Record<keyof Inputs, "invalid" | "invalidAfter" | "order">
  > = {}
  function read(key: keyof Inputs) {
    const raw = normalizePair(values[key]).trim()
    if (!raw) return
    // Accept dot-decimal firmware values even in comma-decimal locales.
    const parsed =
      raw.length <= 24 && !/e/i.test(raw)
        ? parseDecimalText(raw, raw.includes(".") ? "en" : lang, {
            allowGrouping: false,
          })
        : null
    if (parsed?.kind === "valid") {
      const n = new D(parsed.value)
      if (
        n.lt(1e6) &&
        n.dp() <= 6 &&
        (n.gt(0) || (key === "after" && n.isZero()))
      )
        return n
    }
    errors[key] = key === "after" ? "invalidAfter" : "invalid"
    return undefined
  }
  const current = read(firmware)
  const requested = read("requested")
  let actual
  if (method === "direct") actual = read("actual")
  else {
    const before = read("before")
    const after = read("after")
    if (before && after) {
      if (after.gte(before)) errors.after = "order"
      else actual = before.minus(after)
    }
  }
  if (!current || !requested || !actual) return { errors }
  const difference = actual.minus(requested)
  const corrected =
    firmware === "marlin"
      ? current.mul(requested).div(actual)
      : current.mul(actual).div(requested)
  const setting = difference.isZero() ? current : corrected.toDecimalPlaces(3)
  if (setting.isZero()) return { errors, small: true }
  return {
    errors,
    result: {
      setting: setting.toFixed(),
      actual,
      difference,
      relativeError: difference.div(requested),
    },
  }
}
