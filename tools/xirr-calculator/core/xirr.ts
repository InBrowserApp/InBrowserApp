import {
  calendarDayDifference,
  parseISODateInput,
} from "@workspace/calendar-date"
import { fixed, moneyFormatter } from "@workspace/cash-flows"

type Payment = { date: Date; amount: bigint }

const maxRate = 10000
function solve(flows: Payment[], days: number, net: bigint) {
  // Moving the valuation date multiplies the balance by a positive factor.
  // Choose the endpoint that keeps all weights <= 1 throughout the search.
  const anchor = net < 0n ? days : 0
  const terms = flows.map(({ date, amount }) => ({
    amount: Number(amount),
    exponent: (anchor - calendarDayDifference(flows[0]!.date, date)) / 365,
  }))
  function balance(rate: number) {
    let value = 0
    for (const { amount, exponent } of terms)
      value += amount * (1 + rate) ** exponent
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
  const rate = (low + high) / 2
  if (!terms.every((t) => Number.isInteger(t.exponent))) return rate

  // For whole 365-day intervals the rounding midpoint has an exact
  // rational balance. Carry it forward in cents to resolve ties.
  const floor = Math.floor(rate * 1000000)
  const base = 2000000n
  const factor = base + BigInt(2 * floor + 1)
  let value = 0n,
    denominator = 1n
  let previous = flows[0]!.date
  for (const { date, amount } of flows) {
    const years = BigInt(calendarDayDifference(previous, date) / 365)
    denominator *= base ** years
    value = value * factor ** years + amount * denominator
    previous = date
  }
  const up = value > 0n || (value === 0n && net > 0n)
  return (up ? floor + 1 : floor) / 1000000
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
  if (input.length > 20000) return { kind: "limit" } as const
  if (!input.trim()) return { kind: "empty" } as const
  const lines = input.trimEnd().split(/\r\n?|\n/)
  if (lines.length > 500) return { kind: "limit" } as const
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
  if (flows.some((f, i) => i > firstReceipt && f.amount < 0n))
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
