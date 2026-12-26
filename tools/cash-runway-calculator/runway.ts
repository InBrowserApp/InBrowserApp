import { parseDecimalText } from "@workspace/localized-number"

export type Inputs = Record<"cash" | "inflow" | "spend" | "target", string>

export function calculate(inputs: Inputs, lang: string) {
  const errors: Partial<Record<keyof Inputs, boolean>> = {}
  const locale = lang === "th" ? "th-u-nu-thai" : lang
  function read(key: keyof Inputs) {
    const parsed = parseDecimalText(inputs[key], locale, {
      allowGrouping: false,
    })
    if (parsed.kind === "empty") return
    if (parsed.kind === "valid") {
      const text = parsed.value
      const value = Number(text)
      if (key === "target") {
        if (/^\d+$/.test(text) && value >= 1 && value <= 1200) return value
      } else if (/^\d{1,12}(?:\.\d{0,2})?$/.test(text)) {
        // Keep cash arithmetic in whole cents, within the safe integer range.
        return Math.round(value * 100)
      }
    }
    errors[key] = true
    return undefined
  }

  const cash = read("cash")
  const inflow = read("inflow")
  const spend = read("spend")
  const target = read("target")
  if (cash === undefined || inflow === undefined || spend === undefined)
    return { errors }

  const burn = spend - inflow
  const format = new Intl.NumberFormat(lang, { maximumFractionDigits: 2 })
    .format
  const plan = (months: number) => {
    const limit = inflow + Math.floor(cash / months)
    return { target: months, limit, difference: limit - spend }
  }
  const runway = () => {
    if (burn <= 0) return
    // Do not round a shortfall up to a full month.
    const hundredths = Number((BigInt(cash) * 100n) / BigInt(burn))
    if (cash && !hundredths) return "< " + format(0.01)
    return format(hundredths / 100)
  }
  return {
    errors,
    result: {
      runway: runway(),
      burn,
      plan: target ? plan(target) : undefined,
    },
  }
}
