import { parseDecimalText } from "@workspace/localized-number"
import Decimal from "decimal.js"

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
    if (
      parsed.kind === "valid" &&
      /^[+-]?(?:\d+(?:\.\d{0,4})?|\.\d{1,4})$/.test(parsed.value)
    ) {
      const value = new Decimal(parsed.value)
      if (
        rule === "temperature"
          ? value.gte(-273.15) && value.lte(1000)
          : value.lte(10000) && value.gte(rule === "positive" ? 0.0001 : 0)
      )
        return value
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
  const sink = ambient.plus(power.mul(sa))
  const caseTemp = sink.plus(power.mul(cs))
  const junction = caseTemp.plus(power.mul(jc))
  const margin = limit.minus(junction)
  const status: "below" | "equal" | "above" = margin.eq(0)
    ? "equal"
    : margin.gt(0)
      ? "below"
      : "above"
  return {
    errors,
    maximum,
    status,
    temperatures: {
      sink: sink.toNumber(),
      case: caseTemp.toNumber(),
      junction: junction.toNumber(),
      margin: margin.toNumber(),
    },
  }
}
