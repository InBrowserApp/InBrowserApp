/// <reference lib="es2023.intl" />
import { parseDecimalText } from "@workspace/localized-number"
import Decimal from "decimal.js"

export type Tier = { id: number; from: string; rate: string }
export const example = {
  sales: "15000",
  base: "2000",
  rate: "5",
  retro: false,
  tiers: [{ id: 1, from: "10000", rate: "8" }] as Tier[],
}
export const blank = { sales: "", base: "", rate: "", retro: false, tiers: [] }
type Issue = "amountError" | "rateError" | "order"
const D = Decimal.clone({ precision: 64 })
export function calculate(input: typeof example, lang: string) {
  const errors: Record<string, Issue> = {}
  const money = new Intl.NumberFormat(lang, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
  const pct = new Intl.NumberFormat(lang, {
    style: "percent",
    maximumFractionDigits: 4,
  })
  const group = money
    .formatToParts(10000)
    .find((part) => part.type === "group")?.value
  function read(key: string, value: string, rate = false) {
    const raw =
      group && !group.trim()
        ? value.trim().replace(/[ \u00a0\u202f]/g, group)
        : value.trim()
    if (!raw) return
    const parsed =
      raw.length <= 24 && !/[eE]/.test(raw)
        ? parseDecimalText(raw, lang, { allowGrouping: !rate })
        : null
    const n = parsed?.kind === "valid" ? new D(parsed.value) : null
    if (n && n.gte(0) && n.dp() <= (rate ? 4 : 2) && (!rate || n.lte(100)))
      return n.abs()
    errors[key] = rate ? "rateError" : "amountError"
    return undefined
  }
  const sales = read("sales", input.sales)
  const base = read("base", input.base.trim() || "0")
  const rate = read("rate", input.rate, true)
  const tiers = [{ from: new D(0), rate }]
  for (const tier of input.tiers) {
    const from = read("from" + tier.id, tier.from)
    const previous = tiers.at(-1)!.from
    if (from && from.lte(previous)) errors["from" + tier.id] = "order"
    tiers.push({
      from: from ?? previous,
      rate: read("rate" + tier.id, tier.rate, true),
    })
  }
  if (
    !sales ||
    !base ||
    Object.keys(errors).length ||
    input.tiers.some((t) => !t.from.trim()) ||
    tiers.some((t) => !t.rate)
  )
    return { errors }
  function amount(value: Decimal) {
    return money.format(value.toFixed(2) as `${number}`)
  }
  function percentage(value: Decimal) {
    return pct.format(value.toFixed() as `${number}`)
  }
  const active = tiers.filter(
    (t, i) => i === 0 || (input.retro ? t.from.lte(sales) : t.from.lt(sales))
  )
  const applied = input.retro ? active.slice(-1) : active
  let total = new D(0)
  const rows = applied.map((tier, i) => {
    const portion = input.retro
      ? sales
      : (applied[i + 1]?.from ?? sales).minus(tier.from)
    const fraction = tier.rate!.div(100)
    const commission = portion.mul(fraction)
    total = total.plus(commission)
    return {
      sales: amount(portion),
      rate: percentage(fraction),
      commission: amount(commission),
    }
  })
  return {
    errors,
    result: {
      sales: amount(sales),
      base: amount(base),
      commission: amount(total),
      gross: amount(total.plus(base)),
      effective: sales.isZero() ? "—" : percentage(total.div(sales)),
      rows,
    },
  }
}
