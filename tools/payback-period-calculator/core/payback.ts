import {
  parseInvestment,
  discountedFlows,
  moneyFormatter,
  rounded,
  fixed,
  type Inputs,
} from "@workspace/cash-flows"

export type Plan = Inputs & { annual: string; years: string }
export type Mode = "fixed" | "series"

export function calculate(input: Plan, mode: Mode, lang: string) {
  const {
    cost,
    rate,
    flows: schedule,
    errors: issues,
  } = parseInvestment(
    { ...input, flows: mode === "fixed" ? "" : input.flows },
    lang,
    { periods: 100, characters: 4000 }
  )
  const errors: { annual?: true; years?: true } & typeof issues = issues
  let flows = schedule
  if (cost === 0n) errors.cost = true
  if (mode === "fixed") {
    const years = fixed(input.years, lang, 0)
    if (input.years.trim() && (years === null || years < 1n || years > 100n))
      errors.years = true
    const annual = fixed(input.annual, lang, 2)
    if (input.annual.trim() && (annual === null || annual <= 0n))
      errors.annual = true
    if (!annual || !years || errors.years) return { errors, result: null }
    flows = Array<bigint>(Number(years)).fill(annual)
  }
  if (!cost || rate === null || !flows.length || Object.keys(errors).length)
    return { errors, result: null }

  const money = moneyFormatter(lang)
  const format = new Intl.NumberFormat(lang, { maximumFractionDigits: 2 })
  const initial = money(-cost)
  const rows = [{ cash: initial, balance: initial, discountBalance: initial }]
  let simple: string | undefined, discounted: string | undefined
  let balance = -cost
  let reversal = false
  function crossing(end: bigint, flow: bigint) {
    const year = rows.length - 1
    const part = rounded((flow - end) * 100n, flow)
    if (part === 0n)
      return year === 0
        ? "< " + format.format(0.01)
        : "> " + format.format(year)
    if (part === 100n && end > 0n) return "< " + format.format(year + 1)
    return format.format(year + Number(part) / 100)
  }
  for (const {
    flow,
    total,
    discounted: present,
    denominator,
  } of discountedFlows(flows, rate)) {
    balance += flow
    const net = total - cost * denominator
    if (balance >= 0n) simple ??= crossing(balance, flow)
    else if (simple) reversal = true
    if (net >= 0n) discounted ??= crossing(net, present)
    else if (discounted) reversal = true
    const cents = rounded(net, denominator)
    rows.push({
      cash: money(flow),
      balance: money(balance),
      discountBalance:
        cents === 0n && net < 0n ? "< " + money(0n) : money(cents),
    })
  }
  return { errors, result: { simple, discounted, reversal, rows } }
}
