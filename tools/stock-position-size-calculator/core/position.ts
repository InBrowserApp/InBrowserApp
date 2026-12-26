/// <reference lib="es2023.intl" />
import Decimal from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"

export const fields = ["capital", "risk", "entry", "stop"] as const
type Field = (typeof fields)[number]
export type Inputs = Record<Field, string>
// Up to 20 digits per input, including 4 fractional digits.
const Amount = Decimal.clone({ precision: 40 })

export function calculate(inputs: Inputs, lang: string) {
  const errors = new Map<Field, "invalid" | "range" | "lower">()
  function read(key: Field) {
    const raw = inputs[key]
      .trim()
      .replace(/[０-９．，]/g, (c) => c.normalize("NFKC"))
    if (!raw) return
    const parsed = parseDecimalText(
      raw,
      lang === "th" ? "th-u-nu-thai" : lang,
      { allowGrouping: false }
    )
    if (
      parsed.kind !== "valid" ||
      !/^\+?\d{1,16}(?:\.\d{0,4})?$/.test(parsed.value)
    ) {
      errors.set(key, "invalid")
      return
    }
    const value = new Amount(parsed.value)
    if (key === "risk" && (value.isZero() || value.gt(100)))
      errors.set(key, "range")
    else if (value.isZero()) errors.set(key, "invalid")
    else return value
    return undefined
  }
  const capital = read("capital"),
    risk = read("risk"),
    entry = read("entry"),
    stop = read("stop")
  if (entry && stop && stop.gte(entry)) errors.set("stop", "lower")
  if (!capital || !risk || !entry || !stop || errors.size) return { errors }
  const budget = capital.times(risk).div(100)
  const perShare = entry.minus(stop)
  const byRisk = budget.divToInt(perShare)
  const byCash = capital.divToInt(entry)
  const shares = Amount.min(byRisk, byCash)
  const currency = new Intl.NumberFormat(lang, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 10,
  })
  const show = (n: Decimal) => currency.format(n.toFixed() as `${number}`)
  const note: "none" | "limited" | undefined = shares.isZero()
    ? "none"
    : byCash.lt(byRisk)
      ? "limited"
      : undefined
  return {
    errors,
    note,
    result: {
      shares: new Intl.NumberFormat(lang).format(
        shares.toFixed() as `${number}`
      ),
      value: show(shares.times(entry)),
      loss: show(shares.times(perShare)),
      budget: show(budget),
      perShare: show(perShare),
    },
  }
}
