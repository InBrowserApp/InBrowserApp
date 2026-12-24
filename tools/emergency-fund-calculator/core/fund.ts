/// <reference lib="es2023.intl" />
import { parseDecimalText } from "@workspace/localized-number"
import Decimal from "decimal.js"

export const example = {
  expenses: "2000",
  months: "6",
  saved: "4500",
  deposit: "400",
}
export const blank = { expenses: "", months: "", saved: "", deposit: "" }
type Field = keyof typeof example
type Errors = Partial<Record<Field, "range" | "invalid" | "positive">>
const D = Decimal.clone({ precision: 64 })
export function calculate(input: typeof example, lang: string) {
  const errors: Errors = {}
  function read(key: Field) {
    const raw = input[key].trim()
    if (!raw) return key === "saved" || key === "deposit" ? new D(0) : undefined
    const parsed =
      raw.length <= 24
        ? parseDecimalText(raw, lang, { allowGrouping: false })
        : null
    // Check the normalized text before Decimal drops trailing zeros such as 2.000.
    if (parsed?.kind !== "valid" || /[eE]|\.\d{3}/.test(parsed.value)) {
      errors[key] = key === "months" ? "range" : "invalid"
      return
    }
    const x = new D(parsed.value)
    if (key === "months") {
      if (!/^\p{Nd}+$/u.test(raw) || x.lt(1) || x.gt(60)) errors[key] = "range"
    } else if (x.lt(0)) errors[key] = "invalid"
    else if (key === "expenses" && x.isZero()) errors[key] = "positive"
    return errors[key] ? undefined : x.abs()
  }
  const expenses = read("expenses"),
    months = read("months"),
    saved = read("saved"),
    deposit = read("deposit")
  if (!expenses || !months || !saved || !deposit) return { errors }
  const money = new Intl.NumberFormat(lang, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
  const number = new Intl.NumberFormat(lang, { maximumFractionDigits: 2 })
  const amount = (x: Decimal) => money.format(x.toFixed(2) as `${number}`)
  const target = expenses.mul(months)
  const gap = target.minus(saved)
  const reached = gap.lte(0)
  const rows = [3, 6, 12].map((n) => {
    const goal = expenses.mul(n)
    return {
      months: number.format(n),
      amount: amount(goal),
      gap: amount(D.max(0, goal.minus(saved))),
    }
  })
  return {
    errors,
    result: {
      months: number.format(months.toNumber()),
      target: amount(target),
      expenses: amount(expenses),
      deposit: amount(deposit),
      saved: amount(saved),
      coverage: number.format(
        saved.div(expenses).toDP(2, D.ROUND_DOWN).toFixed() as `${number}`
      ),
      balance: amount(gap.abs()),
      surplus: gap.lt(0),
      time: reached
        ? "reached"
        : deposit.isZero()
          ? "noDeposit"
          : number.format(gap.div(deposit).ceil().toFixed() as `${number}`),
      progress: reached ? 100 : saved.mul(100).div(target).floor().toNumber(),
      rows,
    },
  }
}
