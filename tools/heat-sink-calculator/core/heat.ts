import { parseDecimalText } from "@workspace/localized-number"
import Decimal from "decimal.js"

const D = Decimal.clone({ precision: 40 })
// Include all possible positive six-significant-digit results, even for tiny budgets.
export const candidateMax = 20000000
export const candidatePlaces = 18
export const fields = ["power", "ambient", "limit", "jc", "cs", "sa"] as const
type Field = (typeof fields)[number]
type Values = Record<Field, string>
export function example(lang: string): Values {
  const format = new Intl.NumberFormat(lang).format
  return {
    power: format(10),
    ambient: format(40),
    limit: format(100),
    jc: format(1.5),
    cs: format(0.5),
    sa: format(3),
  }
}

export function calculate(input: Values, lang: string) {
  const errors: Partial<
    Record<Field, "positive" | "temperature" | "resistance">
  > = {}
  function read(k: Field) {
    const raw = input[k].trim()
    if (!raw) return
    const parsed = parseDecimalText(
      raw
        .replace(/−/g, "-")
        .replace(/[０-９．，＋－]/g, (c) => c.normalize("NFKC")),
      lang,
      { allowGrouping: false }
    )
    const rule =
      k === "ambient" || k === "limit"
        ? "temperature"
        : k === "power" || k === "sa"
          ? "positive"
          : "resistance"
    if (parsed.kind === "valid" && /^[+-]?\d+(?:\.\d*)?$/.test(parsed.value)) {
      const value = new D(parsed.value)
      const places = parsed.value.split(".")[1]?.length ?? 0
      if (places <= (k === "sa" ? candidatePlaces : 4)) {
        if (rule === "temperature" && value.gte(-273.15) && value.lte(1000))
          return value
        if (rule === "resistance" && value.gte(0) && value.lte(10000))
          return value
        if (
          rule === "positive" &&
          value.gt(0) &&
          value.lte(k === "sa" ? candidateMax : 10000)
        )
          return value
      }
    }
    errors[k] = rule
    return undefined
  }
  const power = read("power")
  const ambient = read("ambient")
  const limit = read("limit")
  const jc = read("jc")
  const cs = read("cs")
  const sa = read("sa")
  if (!power || !ambient || !limit || !jc || !cs) return { errors }
  // Subtract fixed temperature rises before dividing to preserve exact boundaries.
  const budget = limit.minus(ambient).minus(power.mul(jc.plus(cs)))
  const maximum = budget.gt(0)
    ? budget.div(power).toSignificantDigits(6, Decimal.ROUND_DOWN).toNumber()
    : null
  if (!sa) return { errors, maximum }
  const rise = power.mul(sa)
  const sink = ambient.plus(rise)
  const caseTemp = sink.plus(power.mul(cs))
  const junction = caseTemp.plus(power.mul(jc))
  const margin = budget.minus(rise)
  const status: "below" | "equal" | "above" = margin.eq(0)
    ? "equal"
    : margin.gt(0)
      ? "below"
      : "above"
  const exact = (n: Decimal) => n.toFixed() as `${number}`
  return {
    errors,
    maximum,
    status,
    temperatures: {
      sink: exact(sink),
      case: exact(caseTemp),
      junction: exact(junction),
      margin: exact(margin),
    },
  }
}
