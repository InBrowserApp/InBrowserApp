import { Decimal } from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"

export type Inputs = Record<"width" | "height" | "speed" | "limit", string>
export type Shape = "rectangle" | "rounded"
const D = Decimal.clone({ precision: 40 })
const quarterPi = D.acos(-1).div(4)
export const max = 10000

export function calculate(input: Inputs, shape: Shape, lang: string) {
  const errors: Partial<Record<keyof Inputs, "invalid" | "narrow">> = {}
  function read(key: keyof Inputs) {
    const text = input[key].trim()
    if (!text) return
    const parsed =
      text.length <= 24 &&
      parseDecimalText(text, lang === "th" ? "th-u-nu-thai" : lang, {
        allowGrouping: false,
      })
    if (
      parsed &&
      parsed.kind === "valid" &&
      /^\+?\d+(?:\.\d{0,6})?$/.test(parsed.value)
    ) {
      const value = new D(parsed.value)
      if (value.gt(0) && value.lte(max)) return value
    }
    errors[key] = "invalid"
    return undefined
  }
  const width = read("width")
  const height = read("height")
  const speed = read("speed")
  const limit = read("limit")
  if (!width || !height) return { errors }
  if (shape === "rounded" && width.lt(height)) {
    errors.width = "narrow"
    return { errors }
  }
  const area =
    shape === "rounded"
      ? width.minus(height).plus(height.times(quarterPi)).times(height)
      : width.times(height)
  const flow = speed?.times(area)
  const maximum = limit?.div(area)
  const comparison: "over" | "equal" | "under" | undefined =
    flow &&
    limit &&
    (flow.gt(limit) ? "over" : flow.eq(limit) ? "equal" : "under")
  return { errors, area, flow, maximum, comparison }
}
