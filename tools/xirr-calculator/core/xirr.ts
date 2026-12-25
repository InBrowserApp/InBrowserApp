import {
  calendarDayDifference,
  parseISODateInput,
} from "@workspace/calendar-date"
import { fixed, moneyFormatter, rounded } from "@workspace/cash-flows"

type Payment = { date: Date; amount: bigint }

const maxRate = 10000
function solve(flows: Payment[], days: number, net: bigint) {
  // For one 365-day interval the rate is simply net / principal.
  // Round exact cents directly, including half-way cases.
  if (flows.length === 2 && days === 365) {
    const principal = -flows[0]!.amount
    if (net > BigInt(maxRate) * principal) return Infinity
    return Number(rounded(net * 1000000n, principal)) / 1000000
  }
  const terms = flows.map(({ date, amount }) => ({
    amount: Number(amount),
    day: calendarDayDifference(flows[0]!.date, date),
  }))
  // Moving the valuation date multiplies the balance by a positive factor.
  // Use the endpoint that keeps every weight <= 1, even across centuries.
  function balance(rate: number) {
    const anchor = rate < 0 ? days : 0
    let value = 0
    for (const { amount, day } of terms)
      value += amount * (1 + rate) ** ((anchor - day) / 365)
    return value
  }

  // With one sign change the balance is positive below the unique root.
  let low = net < 0n ? -1 : 0
  let high = net < 0n ? 0 : maxRate
  if (net > 0n && balance(high) > 0) return Infinity
  for (let i = 0; i < 64; i++) {
    const mid = (low + high) / 2
    if (balance(mid) > 0) low = mid
    else high = mid
  }
  return (low + high) / 2
}

function annualRate(flows: Payment[], days: number, net: bigint, lang: string) {
  const percent = new Intl.NumberFormat(lang, {
    style: "percent",
    maximumFractionDigits: 4,
  })
  const pct = (rate: number) => percent.format(rate)
  if (!net) return pct(0)
  const rate = solve(flows, days, net)
  if (rate > maxRate) return "XIRR > " + pct(maxRate)
  if (rate <= -0.9999995) return "XIRR < " + pct(-0.999999)
  if (Math.abs(rate) < 0.0000005)
    return net > 0n
      ? pct(0) + " < XIRR < " + pct(0.000001)
      : pct(-0.000001) + " < XIRR < " + pct(0)
  return pct(rate)
}

export function calculate(input: string, lang: string) {
  if (!input.trim()) return { kind: "empty" } as const
  const lines = input.trimEnd().split(/\r\n?|\n/)
  if (input.length > 20000 || lines.length > 500)
    return { kind: "limit" } as const
  const byDay = new Map<number, Payment>()
  let paid = 0n,
    received = 0n
  for (const [i, line] of lines.entries()) {
    const match = /^(\d{4}-\d{2}-\d{2})(?:[,;]|\s+)(.+)$/.exec(line.trim())
    const date = match && parseISODateInput(match[1]!)
    const amount = match && fixed(match[2]!, lang, 2)
    if (!date || amount === null)
      return { kind: "lineError", line: i + 1 } as const
    if (amount < 0n) paid -= amount
    else received += amount
    const time = date.getTime()
    const previous = byDay.get(time)
    if (previous) previous.amount += amount
    else byDay.set(time, { date, amount })
  }
  const flows = [...byDay.values()]
    .filter((f) => f.amount !== 0n)
    .sort((a, b) => a.date.getTime() - b.date.getTime())
  const firstReceipt = flows.findIndex((f) => f.amount > 0n)
  if (firstReceipt < 0 || !flows.some((f) => f.amount < 0n))
    return { kind: "missing" } as const
  if (flows.slice(firstReceipt).some((f) => f.amount < 0n))
    return { kind: "multiple" } as const
  const days = calendarDayDifference(flows[0]!.date, flows.at(-1)!.date)
  const money = moneyFormatter(lang)
  const net = received - paid
  return {
    kind: "valid",
    rate: annualRate(flows, days, net, lang),
    days: days.toLocaleString(lang),
    paid: money(paid),
    received: money(received),
    net: money(net),
  } as const
}
