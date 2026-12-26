import {
  calendarDayDifference,
  parseISODateInput,
  shiftCalendarDays,
} from "@workspace/calendar-date"
import { parseDecimalText } from "@workspace/localized-number"

export const periods = ["weekly", "fortnight", "monthly"] as const
type Period = (typeof periods)[number]
const intervalDays = { weekly: 7, fortnight: 14 }
const amounts = ["balance", "rate", "day", "leave"] as const
type Amount = (typeof amounts)[number]
export type Plan = Record<Amount | "next" | "target", string> & {
  period: Period
}

// Integer ten-thousandths keep fractional credits exact across pay periods.
const scale = 10000
function hours(raw: string, field: Amount, lang: string) {
  const parsed = parseDecimalText(raw.replace("−", "-"), lang, {
    allowGrouping: false,
  })
  if (parsed.kind !== "valid" || !/^[-+]?\d+(?:\.\d{0,4})?$/.test(parsed.value))
    return null
  const n = Number(parsed.value)
  if (
    field === "day"
      ? n <= 0 || n > 24
      : n > 999999 || n < (field === "balance" ? -999999 : 0)
  )
    return null
  return Math.round(n * scale)
}

function monthsBetween(a: Date, b: Date) {
  return (
    (b.getUTCFullYear() - a.getUTCFullYear()) * 12 +
    b.getUTCMonth() -
    a.getUTCMonth()
  )
}

// Anchor every monthly posting to the original date, even after February.
function credit(first: Date, period: Period, index: number) {
  if (period !== "monthly")
    return shiftCalendarDays(first, index * intervalDays[period])
  if (index >= (10000 - first.getUTCFullYear()) * 12 - first.getUTCMonth())
    return null
  const date = new Date(first)
  date.setUTCMonth(first.getUTCMonth() + index + 1, 0)
  date.setUTCDate(Math.min(first.getUTCDate(), date.getUTCDate()))
  return date
}

export function projection(plan: Plan, lang: string) {
  const first = parseISODateInput(plan.next)
  const target = parseISODateInput(plan.target)
  const errors: Partial<
    Record<
      Amount | "next" | "target",
      "balanceError" | "hoursError" | "dayError" | "dateError"
    >
  > = {}
  if (!first) errors.next = "dateError"
  if (!target) errors.target = "dateError"
  const values = {} as Record<Amount, number>
  for (const key of amounts) {
    const n = hours(plan[key], key, lang)
    if (n === null)
      errors[key] =
        key === "day"
          ? "dayError"
          : key === "balance"
            ? "balanceError"
            : "hoursError"
    else values[key] = n
  }
  if (!first || !target || Object.keys(errors).length) return { errors }
  const period = plan.period
  let count = 0
  if (values.rate > 0 && target >= first) {
    if (period === "monthly") {
      const months = monthsBetween(first, target)
      count = months + Number(credit(first, period, months)! <= target)
    } else {
      count =
        Math.floor(
          calendarDayDifference(first, target) / intervalDays[period]
        ) + 1
    }
  }
  const { balance, rate, day, leave } = values
  const earned = count * rate
  const available = balance + earned
  const remaining = available - leave
  return {
    errors,
    result: {
      count,
      earned: earned / scale,
      available: available / scale,
      days: available / day,
      remaining: remaining / scale,
      last: count ? credit(first, period, count - 1) : null,
      enough:
        remaining < 0 && rate > 0
          ? credit(first, period, Math.ceil((leave - balance) / rate) - 1)
          : null,
    },
  }
}
