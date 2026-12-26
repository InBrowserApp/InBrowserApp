import Decimal from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"

export const liters = { "m³": 1000, L: 1, us: 3.785411784, imperial: 4.54609 }
export type Unit = keyof typeof liters
export type Scale = "ppm" | "g/L"
export const blank = { volume: "", current: "", target: "" }
export type Field = keyof typeof blank

const D = Decimal.clone({ precision: 60 })

export function read(raw: string, lang: string) {
  const text = raw.trim().replace(/[０-９．，]/g, (c) => c.normalize("NFKC"))
  if (!text || text.length > 32 || /e/i.test(text)) return
  const parsed = parseDecimalText(
    lang === "ar" ? text.replace(".", "٫") : text,
    lang,
    { allowGrouping: false }
  )
  return parsed.kind === "valid" ? new D(parsed.value) : undefined
}

export function calculate(
  values: typeof blank,
  unit: Unit,
  scale: Scale,
  lang: string,
  sources = { current: scale, target: scale }
) {
  const volume = read(values.volume, lang)
  function reading(key: "current" | "target") {
    const value = read(values[key], lang)
    return sources[key] === scale
      ? value
      : value?.mul(scale === "ppm" ? 1000 : 0.001)
  }
  const current = reading("current")
  const target = reading("target")
  const errors: Partial<Record<Field, "invalid" | "positive" | "range">> = {}
  const limit = scale === "ppm" ? 350000 : 350
  for (const [key, value] of [
    ["current", current],
    ["target", target],
  ] as const) {
    if (!values[key].trim()) continue
    if (!value || value.lt(0)) errors[key] = "invalid"
    else if (value.gt(limit)) errors[key] = "range"
  }
  if (values.volume.trim() && !volume?.gt(0)) errors.volume = "positive"
  if (!volume || !current || !target || Object.keys(errors).length)
    return { errors, limit, current, target }
  const gap = target.minus(current)
  const kg = D.max(0, gap)
    .mul(volume)
    .mul(liters[unit])
    .div(scale === "ppm" ? 1000000 : 1000)
  return {
    errors,
    limit,
    current,
    target,
    result: { gap, kg, lb: kg.div("0.45359237") },
  }
}
