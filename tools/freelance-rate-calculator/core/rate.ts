/// <reference lib="es2023.intl" />
import Decimal from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"

export const example = {
  target: "54000",
  cost: "750",
  tax: "25",
  fee: "10",
  hours: "25",
  weeks: "45",
  project: "12",
}
export type Field = keyof typeof example
type ErrorKey =
  | "format"
  | "positive"
  | "nonnegative"
  | "percent"
  | "hoursError"
  | "weeksError"

const Money = Decimal.clone({ precision: 50 })
export function calculate(input: typeof example, lang: string) {
  const errors = new Map<Field, ErrorKey>()
  function read(key: Field) {
    const raw = input[key]
      .trim()
      .replace(/\p{Bidi_Control}/gu, "")
      .replace(/[０-９．，％]/g, (c) => c.normalize("NFKC"))
    const percent = key === "fee" || key === "tax"
    if (!raw) return percent || key === "cost" ? new Money(0) : undefined
    const parsed = parseDecimalText(
      percent ? raw.replace(/^[%٪]\s*|[%٪]$/, "") : raw,
      lang === "th" ? "th-u-nu-thai" : lang,
      { allowGrouping: false }
    )
    if (
      parsed.kind !== "valid" ||
      !/^[-+]?\d{1,12}(?:\.\d{0,2})?$/.test(parsed.value)
    ) {
      errors.set(key, "format")
      return
    }
    const n = new Money(parsed.value)
    if (percent) {
      if (n.lt(0) || n.gte(100)) errors.set(key, "percent")
    } else if (key === "cost") {
      if (n.lt(0)) errors.set(key, "nonnegative")
    } else if (key === "hours" && (n.lte(0) || n.gt(168)))
      errors.set(key, "hoursError")
    else if (key === "weeks" && (n.lte(0) || n.gt(52)))
      errors.set(key, "weeksError")
    else if (n.lte(0)) errors.set(key, "positive")
    return errors.has(key) ? undefined : n
  }
  const target = read("target"),
    cost = read("cost"),
    tax = read("tax"),
    fee = read("fee"),
    hours = read("hours"),
    weeks = read("weeks"),
    project = read("project")
  if (!target || !hours || !weeks || !tax || !fee || !cost) return { errors }

  const capacity = hours.times(weeks)
  const expenses = cost.times(12)
  // Keep both deductions in one fraction until division so an exact cent stays exact.
  const taxRate = tax.div(100)
  const feeRate = fee.div(100)
  const retained = new Money(1).minus(taxRate)
  const numerator = target.plus(expenses.times(retained))
  const denominator = retained.times(new Money(1).minus(feeRate))
  const rate = numerator
    .div(denominator.times(capacity))
    .toDP(2, Money.ROUND_CEIL)
  const currency = new Intl.NumberFormat(lang, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
  const amount = (n: Decimal) => currency.format(n.toFixed(2) as `${number}`)
  const result = {
    rate: amount(rate),
    quote: project
      ? amount(rate.times(project).toDP(2, Money.ROUND_CEIL))
      : undefined,
    capacity: new Intl.NumberFormat(lang, { maximumFractionDigits: 4 }).format(
      capacity.toFixed() as `${number}`
    ),
    annual: amount(numerator.div(denominator)),
    fees: amount(numerator.times(feeRate).div(denominator)),
    expenses: amount(expenses),
    reserve: amount(target.times(taxRate).div(retained)),
  }
  return { errors, result }
}
