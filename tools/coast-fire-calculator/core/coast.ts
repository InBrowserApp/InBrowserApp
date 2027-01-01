/// <reference lib="es2023.intl" />
import { parseDecimalText } from "@workspace/localized-number"
import Decimal from "decimal.js"

const D = Decimal.clone({ precision: 64 })
export const fields = [
  "spending",
  "years",
  "saved",
  "deposit",
  "rate",
  "withdrawal",
] as const
export type Inputs = Record<(typeof fields)[number], string>
type Field = keyof Inputs
type ErrorKey =
  | "yearsError"
  | "amountError"
  | "spendingError"
  | "rateError"
  | "withdrawalError"

function issue(key: Field, n: Decimal | null): ErrorKey | undefined {
  if (key === "years")
    return n && n.isInteger() && n.gte(1) && n.lte(80)
      ? undefined
      : "yearsError"
  if (key === "rate")
    return n && n.gte(-10) && n.lte(20) ? undefined : "rateError"
  if (key === "withdrawal")
    return n && n.gt(0) && n.lte(100) ? undefined : "withdrawalError"
  if (!n || n.lt(0) || n.gte(1e12) || (key === "spending" && n.isZero()))
    return key === "spending" ? "spendingError" : "amountError"
  return undefined
}

export function calculate(input: Inputs, lang: string) {
  const amount = new Intl.NumberFormat(lang, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
    trailingZeroDisplay: "stripIfInteger",
  })
  const group = amount
    .formatToParts(100000)
    .find((part) => part.type === "group")!.value
  const errors: Partial<Record<Field, ErrorKey>> = {}
  const values: Partial<Record<Field, Decimal>> = {}
  for (const key of fields) {
    const text = input[key].replace(/\p{Bidi_Control}/gu, "").trim()
    if (!text) continue
    const raw = text
      .replace(/[０-９．，％＋－]/g, (c) => c.normalize("NFKC"))
      .replace("−", "-")
    const isRate = key === "rate" || key === "withdrawal"
    const parsed =
      raw.length > 32
        ? null
        : parseDecimalText(
            isRate
              ? raw.replace(/^([+-]?)[%٪]\s*|[%٪]$/, "$1")
              : raw.replace(/[ \u00a0\u202f]/g, group),
            lang,
            { allowGrouping: !isRate && key !== "years" }
          )
    const n =
      parsed?.kind === "valid" && /^[+-]?\d+(?:\.\d{0,2})?$/.test(parsed.value)
        ? new D(parsed.value)
        : null
    const error = issue(key, n)
    if (error) errors[key] = error
    else values[key] = n!
  }
  const { years, spending, saved, deposit, rate, withdrawal } = values
  if (!years || !spending || !saved || !deposit || !rate || !withdrawal)
    return { errors }
  const target = spending.times(1200).div(withdrawal)
  const months = years.toNumber() * 12
  const annual = rate.div(100).plus(1)
  const growth = annual.pow(years)
  const coast = target.div(growth)
  const projected = saved.mul(growth)
  const monthly = annual.pow(new D(1).div(12))

  // Each month-end deposit grows for one month less than its predecessor.
  let full = projected
  let stop = projected.gte(target) ? 0 : null
  let contribution = deposit.mul(growth)
  for (let i = 1; i <= months; i++) {
    contribution = contribution.div(monthly)
    full = full.plus(contribution)
    // Ignore the residual from taking the twelfth root on exact boundaries.
    if (stop === null && full.minus(target).toDecimalPlaces(24).gte(0)) stop = i
  }
  function show(n: Decimal, rounding: Decimal.Rounding = D.ROUND_HALF_UP) {
    return amount.format(
      n.toDecimalPlaces(24).toFixed(2, rounding) as `${number}`
    )
  }
  // When rounding would reverse the funding decision, round away from the boundary.
  function balance(value: Decimal, funded: boolean) {
    const rounded = value.toDecimalPlaces(24).toDecimalPlaces(2)
    if (rounded.gte(target) === funded) return show(rounded)
    return show(value, funded ? D.ROUND_CEIL : D.ROUND_FLOOR)
  }
  return {
    errors,
    result: {
      months:
        stop === null
          ? "short"
          : stop === 0
            ? "now"
            : stop === months
              ? "last"
              : stop,
      target: show(target, D.ROUND_CEIL),
      coast: show(coast, D.ROUND_CEIL),
      gap: show(D.max(0, coast.minus(saved)), D.ROUND_CEIL),
      projected: balance(projected, stop === 0),
      full: balance(full, stop !== null),
    } as const,
  }
}
