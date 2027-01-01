import {
  parseISODateInput,
  calendarDayDifference,
} from "@workspace/calendar-date"
import { parseDecimalText } from "@workspace/localized-number"

export type Entry = {
  kind: "payment" | "purchase"
  date: string
  amount: string
}
export type Cycle = {
  start: string
  end: string
  opening: string
  apr: string
  basis: 365 | 360
  entries: Entry[]
}

function scaled(raw: string, lang: string, precision: number) {
  const parsed = parseDecimalText(
    raw.replace(/[０-９．，]/g, (c) => c.normalize("NFKC")),
    lang,
    { allowGrouping: precision === 2 }
  )
  if (parsed.kind !== "valid") return null
  const [whole, fraction = ""] = parsed.value.split(".")
  if (
    !/^\d{0,12}$/.test(whole!) ||
    !/^\d*$/.test(fraction) ||
    fraction.length > precision
  )
    return null
  return BigInt(whole + fraction.padEnd(precision, "0"))
}

function round(value: bigint, divisor: bigint) {
  return (value + divisor / 2n) / divisor
}

export function calculate(c: Cycle, lang: string) {
  const start = parseISODateInput(c.start)
  const end = parseISODateInput(c.end)
  const days =
    start && end && start <= end ? calendarDayDifference(start, end) + 1 : 0
  const opening = scaled(c.opening, lang, 2)
  const rate = scaled(c.apr, lang, 4)
  const changes = new Map([[c.start, 0n]])
  const errors = {
    range: !days || days > 62,
    opening: opening === null && !!c.opening.trim(),
    apr: rate === null || rate > 1000000n,
    entries: c.entries.map(({ kind, date, amount: raw }) => {
      const amount = scaled(raw, lang, 2)
      if (amount)
        changes.set(
          date,
          (changes.get(date) ?? 0n) + (kind === "payment" ? -amount : amount)
        )
      return {
        date: !parseISODateInput(date) || date < c.start || date > c.end,
        amount: !amount,
      }
    }),
  }
  if (
    errors.range ||
    opening === null ||
    rate === null ||
    errors.apr ||
    errors.entries.some((e) => e.date || e.amount)
  )
    return { errors }
  const dates = [...changes.keys()].sort()
  let balance = opening
  let total = 0n
  const rows = dates.map((from, i) => {
    balance += changes.get(from)!
    const next = dates[i + 1]
    const length =
      calendarDayDifference(new Date(from), new Date(next ?? c.end)) +
      (next ? 0 : 1)
    // A credit offsets future purchases without earning interest.
    if (balance > 0n) total += balance * BigInt(length)
    return { from, days: length, balance }
  })
  const interest = round(total * rate, 1000000n * BigInt(c.basis))
  return {
    errors,
    result: {
      interest,
      average: round(total, BigInt(days)),
      closing: balance + interest,
      days,
      rows,
    },
  }
}
