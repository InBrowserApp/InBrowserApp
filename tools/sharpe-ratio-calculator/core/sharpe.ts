import { Decimal } from "decimal.js"
import { readCell } from "@workspace/localized-number/cells"

const D = Decimal.clone({ precision: 48 })
export const empty = { returns: "", volatility: "", series: "", risk: "" }
export type Inputs = typeof empty
export type Mode = "annual" | "monthly"

function read(raw: string, lang: string) {
  const text = raw
    .trim()
    .replace(/\p{Bidi_Control}/gu, "")
    .replace(/^([+−-]?)[%٪％]|[%٪％]$/u, "$1")
    .trim()
  const value = text.length <= 20 && readCell(text, lang)
  return value ? new D(value) : null
}

export function calculate(values: Inputs, mode: Mode, lang: string) {
  const errors: Partial<
    Record<
      keyof Inputs,
      "invalid" | "positive" | "riskError" | "few" | "line" | "large" | "zero"
    >
  > = {}
  const risk = read(values.risk, lang)
  if (!risk && values.risk.trim()) errors.risk = "invalid"
  if (mode === "annual") {
    const returns = read(values.returns, lang)
    const volatility = read(values.volatility, lang)
    if (!returns && values.returns.trim()) errors.returns = "invalid"
    if (!volatility && values.volatility.trim()) errors.volatility = "invalid"
    if (volatility?.lte(0)) errors.volatility = "positive"
    if (!returns || !risk || !volatility || errors.volatility) return { errors }
    const excess = returns.minus(risk)
    return { errors, result: { ratio: excess.div(volatility), excess } }
  }
  if (risk?.lte(-100)) errors.risk = "riskError"
  const rows = values.series.split(/\r\n?|\n/)
  const sample: Decimal[] = []
  for (const [i, line] of rows.entries()) {
    if (!line.trim()) continue
    if (sample.length === 1200) {
      errors.series = "large"
      return { errors }
    }
    const value = read(line, lang)
    if (!value) {
      errors.series = "line"
      return { errors, line: i + 1 }
    }
    sample.push(value)
  }
  const count = sample.length
  if (count === 1) errors.series = "few"
  if (count < 2) return { errors }
  const mean = D.sum(...sample).div(count)
  const deviation = D.sum(...sample.map((v) => v.minus(mean).pow(2)))
    .div(count - 1)
    .sqrt()
  if (deviation.isZero()) errors.series = "zero"
  if (!risk || errors.risk || errors.series) return { errors }
  const monthlyRate = risk
    .div(100)
    .plus(1)
    .pow(new D(1).div(12))
    .minus(1)
    .times(100)
  const monthlyExcess = mean.minus(monthlyRate)
  return {
    errors,
    result: {
      ratio: monthlyExcess.div(deviation).times(D.sqrt(12)),
      count,
      mean,
      monthlyRate,
      deviation,
      monthlyExcess,
    },
  }
}
