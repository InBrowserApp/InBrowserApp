import type { Decimal } from "decimal.js"
import {
  measure,
  readMeasurement,
  type Measurements,
} from "@workspace/body-measurements"

export function calculate(input: Measurements, percent: string, lang: string) {
  const measurements = measure(input, lang, {
    height: [50, 300],
    weight: [10, 700],
  })
  const { metric } = measurements
  const raw = percent.replace(/\p{Bidi_Control}/gu, "").trim()
  const rate = readMeasurement(raw.replace(/^[%٪％]|[%٪％]$/, ""), lang)
  const percentError = !!raw && !(rate?.gt(0) && rate.lt(100) && rate.dp() <= 2)
  if (!metric || !rate || percentError)
    return { ...measurements, percentError, result: undefined }

  function format(n: Decimal) {
    return n.abs().lt("0.01")
      ? n.toNumber().toLocaleString(lang, { maximumSignificantDigits: 3 })
      : n.toDecimalPlaces(2).toNumber().toLocaleString(lang, {
          maximumFractionDigits: 2,
          useGrouping: false,
        })
  }
  const mass = (kg: Decimal) =>
    format(kg) + " kg / " + format(kg.div("0.45359237")) + " lb"
  const height = metric.cm.div(100)
  const square = height.times(height)
  const fat = metric.kg.times(rate).div(100)
  const lean = metric.kg.minus(fat)
  const ffmi = lean.div(square)
  // Kouri et al. (PMID 7496846) normalize to 1.80 m.
  const normalized = ffmi.plus(height.neg().plus("1.8").times("6.3"))
  return {
    ...measurements,
    percentError,
    result: {
      value: format(ffmi),
      normalized: normalized.gt(0) ? format(normalized) + " kg/m²" : null,
      ffm: mass(lean),
      fm: mass(fat),
      fmi: format(fat.div(square)) + " kg/m²",
    },
  }
}
