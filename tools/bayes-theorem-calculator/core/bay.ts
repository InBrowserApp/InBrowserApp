import { parseDecimalText } from "@workspace/localized-number"
import { Decimal } from "decimal.js"

// Keep the division precise until rounding for display.
const D = Decimal.clone({ precision: 40 })
export const fields = ["prior", "hit", "falseAlarm"] as const
type Field = (typeof fields)[number]
export type Values = Record<Field, string>
export function calculate(input: Values, lang: string) {
  const errors: Field[] = []
  function read(key: Field) {
    const raw = input[key].trim()
    if (!raw) return null
    const parsed =
      raw.length <= 32 && !/e/i.test(raw)
        ? parseDecimalText(
            raw
              .replace(/^[%％٪]|[%％٪]$/, "")
              .replace(/[０-９．，＋－]/g, (c) => c.normalize("NFKC")),
            lang,
            { allowGrouping: false }
          )
        : null
    if (parsed?.kind === "valid" && !/\.\d{7}/.test(parsed.value)) {
      const n = new D(parsed.value)
      if (n.gte(0) && n.lte(100)) return n.abs()
    }
    errors.push(key)
    return null
  }
  const prior = read("prior"),
    hit = read("hit"),
    falseAlarm = read("falseAlarm")
  if (!prior || !hit || !falseAlarm) return { errors, result: null }
  // Multiplying two percentages gives expected counts per 10,000.
  const yes = prior.times(hit)
  const no = new D(100).minus(prior).times(falseAlarm)
  const total = yes.plus(no)
  if (total.isZero()) return { errors, result: "impossible" as const }
  const share = yes.div(total)
  const percent = new Intl.NumberFormat(lang, {
    style: "percent",
    maximumFractionDigits: 4,
  })
  const number = new Intl.NumberFormat(lang, { maximumFractionDigits: 4 })
  function format(n: Decimal, probability = false) {
    const places = probability ? 6 : 4
    const max = probability ? 1 : 10000
    const formatter = probability ? percent : number
    const step = new D(10).pow(-places)
    const upper = new D(max).minus(step)
    if (n.gt(0) && n.lt(step)) return "<" + formatter.format(step.toNumber())
    if (n.lt(max) && n.gt(upper))
      return ">" + formatter.format(upper.toNumber())
    return formatter.format(n.toDecimalPlaces(places).toNumber())
  }
  return {
    errors,
    result: {
      posterior: format(share, true),
      positive: format(total.div(10000), true),
      trueCount: format(yes),
      falseCount: format(no),
      share: share.toNumber(),
    },
  }
}
