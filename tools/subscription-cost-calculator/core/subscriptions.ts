/// <reference lib="es2023.intl" />
import { parseDecimalText } from "@workspace/localized-number"
import Decimal from "decimal.js"

const charges = {
  weekly: 52,
  biweekly: 26,
  fourWeeks: 13,
  monthly: 12,
  quarterly: 4,
  halfYear: 2,
  yearly: 1,
}
export type Cycle = keyof typeof charges
export const cycles = Object.keys(charges) as Cycle[]
export type Plan = { name: string; amount: string; cycle: Cycle; drop: boolean }
export const blank: Plan = {
  name: "",
  amount: "",
  cycle: "monthly",
  drop: false,
}

export function compare(plans: Plan[], lang: string) {
  const errors = new Set<number>()
  let current = new Decimal(0)
  let savings = new Decimal(0)
  let count = 0
  plans.forEach(({ name, amount, cycle, drop }, i) => {
    const raw = amount.trim()
    if (!raw && !name.trim() && !drop) return
    const parsed = parseDecimalText(
      raw.replace(/[０-９．，]/g, (c) => c.normalize("NFKC")),
      lang,
      { allowGrouping: false }
    )
    if (
      parsed.kind !== "valid" ||
      !/^\d+(?:\.\d{0,2})?$/.test(parsed.value) ||
      Number(parsed.value) > 1e9
    ) {
      errors.add(i)
      return
    }
    const year = new Decimal(parsed.value).times(charges[cycle])
    current = current.plus(year)
    if (drop) savings = savings.plus(year)
    count++
  })
  if (errors.size || !count) return { errors }
  const formatter = new Intl.NumberFormat(lang, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
  const format = (n: Decimal) => formatter.format(n.toFixed(2) as `${number}`)
  // Average after summing to avoid accumulating per-plan rounding errors.
  const cost = (year: Decimal) => ({
    year: format(year),
    month: format(year.div(12)),
  })
  return {
    errors,
    result: {
      current: cost(current),
      savings: cost(savings),
      remaining: cost(current.minus(savings)),
    },
  }
}
