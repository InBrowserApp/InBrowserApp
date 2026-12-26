/// <reference lib="es2023.intl" />
import Decimal from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"

// One millimetre over one square metre is one litre.
export const units = {
  area: { "m²": 1, "ft²": 0.09290304 },
  rain: { mm: 1, cm: 10, in: 25.4 },
  space: { L: 1, "m³": 1000, "US gal": 3.785411784, "Imp gal": 4.54609 },
}
export type Units = { [K in keyof typeof units]: keyof (typeof units)[K] }
export const metric: Units = { area: "m²", rain: "mm", space: "L" }
export const example = {
  area: "100",
  rain: "20",
  efficiency: "80",
  space: "1000",
}
export type Field = keyof typeof example
const D = Decimal.clone({ precision: 64 })

export function calculate(input: typeof example, u: Units, lang: string) {
  const errors: Partial<
    Record<Field, "positive" | "nonnegative" | "percent" | "number">
  > = {}
  function read(key: Field) {
    const parsed = parseDecimalText(
      input[key].replace(/[０-９．，]/g, (c) => c.normalize("NFKC")),
      lang === "th" ? "th-u-nu-thai" : lang,
      { allowGrouping: false }
    )
    if (parsed.kind === "empty") return undefined
    if (parsed.kind !== "valid" || /e/i.test(parsed.value)) {
      errors[key] = "number"
      return undefined
    }
    const n = new D(parsed.value)
    if (key === "efficiency") {
      if (n.gt(0) && n.lte(100)) return n
      errors[key] = "percent"
    } else if (key === "area") {
      if (n.gt(0)) return n
      errors[key] = "positive"
    } else {
      if (n.gte(0)) return n.abs()
      errors[key] = "nonnegative"
    }
    return undefined
  }
  const area = read("area"),
    rain = read("rain"),
    efficiency = read("efficiency"),
    space = read("space")
  if (!area || !rain || !efficiency) return { errors }

  const litres = units.space[u.space]
  const perDepth = area.times(units.area[u.area]).times(units.rain[u.rain])
  const yieldPerDepth = perDepth.times(efficiency).div(100)
  const gross = perDepth.times(rain)
  const incoming = yieldPerDepth.times(rain)
  const free = space?.times(litres)
  const stored = free ? D.min(incoming, free) : incoming
  const loss = gross.minus(incoming)
  const overflow = incoming.minus(stored)
  function format(value: Decimal, unit: string) {
    if (value.e > 15 || value.e < -6) return value.toExponential(4) + " " + unit
    return (
      new Intl.NumberFormat(lang, {
        maximumFractionDigits: Math.max(2, 2 - value.e),
      }).format(value.toString() as `${number}`) +
      " " +
      unit
    )
  }
  const volume = (value: Decimal) => format(value.div(litres), u.space)
  const share = (value: Decimal) =>
    gross.isZero() ? 0 : value.div(gross).times(100).toNumber()
  return {
    errors,
    result: {
      incoming: volume(incoming),
      gross: volume(gross),
      loss: volume(loss),
      tank: free
        ? {
            stored: volume(stored),
            overflow: volume(overflow),
            fill: format(free.div(yieldPerDepth), u.rain),
          }
        : undefined,
      shares: {
        stored: share(stored),
        overflow: share(overflow),
        loss: share(loss),
      },
    },
  }
}
