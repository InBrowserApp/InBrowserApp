import { parseDecimalText } from "@workspace/localized-number"
import Decimal from "decimal.js"
export type Known = "apparent" | "factor"
export type Readings = Record<Known | "active" | "target", string>
const D = Decimal.clone({ precision: 80 })

export function calculate(values: Readings, known: Known, lang: string) {
  const errors: Partial<
    Record<keyof Readings, "powerError" | "factorError" | "order">
  > = {}
  function read(key: keyof Readings) {
    const text = values[key]
      .trim()
      .replace(/[０-９．，]/g, (c) => c.normalize("NFKC"))
    if (!text) return
    const raw = lang === "ar" ? text.replace(".", "٫") : text
    const option = { allowGrouping: false }
    let parsed =
      raw.length <= 24 && !/e/i.test(raw)
        ? parseDecimalText(raw, lang === "th" ? "th-u-nu-thai" : lang, option)
        : null
    // A decimal point on a numeric keyboard is unambiguous for a fraction below one.
    if (parsed?.kind === "invalid" && /^0?\.\d+$/.test(raw))
      parsed = parseDecimalText(raw, "en", option)
    const fraction = key === "target" || key === "factor"
    if (parsed?.kind === "valid") {
      const n = new D(parsed.value)
      if (n.gt(0) && (!fraction || n.lte(1))) return n
    }
    errors[key] = fraction ? "factorError" : "powerError"
    return undefined
  }
  const active = read("active"),
    input = read(known),
    target = read("target")
  if (!active || !input) return { errors }
  if (known === "apparent" && input.lt(active)) {
    errors.apparent = "order"
    return { errors }
  }
  const apparent = known === "apparent" ? input : active.div(input)
  const factor = known === "factor" ? input : active.div(input)
  const reactiveAt = (s: Decimal) => s.pow(2).minus(active.pow(2)).sqrt()
  const reactive = reactiveAt(apparent)
  const current = { active, apparent, factor, reactive }
  if (!target) return { errors, current }
  const met = factor.gte(target)
  const after = met ? apparent : active.div(target)
  const correction = met ? new D(0) : reactive.minus(reactiveAt(after))
  return { errors, current, plan: { target, after, correction, met } }
}
