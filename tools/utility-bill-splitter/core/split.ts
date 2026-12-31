import {
  parseISODateInput,
  calendarDayDifference,
} from "@workspace/calendar-date"
import { parseDecimalText } from "@workspace/localized-number"
import { apportion, parseDecimal } from "@tool/bill-splitter/split"

export type Period = { start: string; end: string }
export type Stay = { name: string; start?: string; end?: string }
export function readAmount(raw: string, lang: string) {
  const value = parseDecimalText(
    raw.replace(/[０-９．，]/g, (c) => c.normalize("NFKC")),
    lang
  )
  return value.kind === "valid" ? parseDecimal(value.value, 2) : null
}
export function dateError({ start, end }: Period, bill?: Period) {
  if (!parseISODateInput(start) || !parseISODateInput(end)) return "missing"
  if (start > end) return "orderError"
  if (bill && (start < bill.start || end > bill.end)) return "rangeError"
  return null
}

// Split only at changes of occupancy. End offsets are exclusive.
export function split(cents: bigint, bill: Period, stays: Period[]) {
  const first = parseISODateInput(bill.start)!
  const offset = (date: string) =>
    calendarDayDifference(first, parseISODateInput(date)!)
  const days = offset(bill.end) + 1
  const ranges = stays.map((s) => ({
    start: offset(s.start),
    end: offset(s.end) + 1,
  }))
  const cuts = [
    ...new Set([0, days, ...ranges.flatMap((r) => [r.start, r.end])]),
  ].sort((a, b) => a - b)
  // n! is divisible by every possible headcount, so daily shares stay exact.
  const scale = stays.reduce((v, _, i) => v * BigInt(i + 1), 1n)
  const weights = stays.map(() => 0n)
  let vacant = 0
  for (let i = 1; i < cuts.length; i++) {
    const day = cuts[i - 1]!
    const length = cuts[i]! - day
    const present = ranges.flatMap((r, j) =>
      r.start <= day && day < r.end ? [j] : []
    )
    if (!present.length) {
      vacant += length
      continue
    }
    const weight = (BigInt(length) * scale) / BigInt(present.length)
    for (const j of present) weights[j]! += weight
  }
  const shares = apportion(cents, [...weights, BigInt(vacant) * scale])
  return { days, counts: ranges.map((r) => r.end - r.start), vacant, shares }
}
