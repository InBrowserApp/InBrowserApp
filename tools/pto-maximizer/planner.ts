import {
  calendarDayDifference,
  parseISODateInput,
  shiftCalendarDays,
  toISODate,
  toLocalISODate,
} from "@workspace/calendar-date"
import { parseDecimalText } from "@workspace/localized-number"
import type english from "./messages/en.json"

export type Messages = typeof english
export type Input = {
  start: string
  end: string
  budget: string
  week: number[]
  changes: Record<string, boolean>
}
export const initial: Input = {
  start: "",
  end: "",
  budget: "5",
  week: [1, 2, 3, 4, 5],
  changes: {},
}
export const example: Input = {
  ...initial,
  start: "2027-05-01",
  end: "2027-05-31",
  budget: "4",
  changes: { "2027-05-03": false },
}
export function defaults() {
  const start = toLocalISODate(new Date())
  return {
    ...initial,
    start,
    end: toISODate(shiftCalendarDays(parseISODateInput(start)!, 89)!),
  }
}

export type Day = { iso: string; date: Date; work: boolean }
export function bestBreaks(days: Day[], limit: number) {
  let length = 0
  let used = 0
  let starts: number[] = []
  // Each workday costs one day of leave. Keep the earliest affordable start for each end.
  let left = 0,
    cost = 0
  for (const [right, day] of days.entries()) {
    if (day.work) cost++
    while (cost > limit) {
      if (days[left++]!.work) cost--
    }
    const span = right - left + 1
    if (!span) continue
    if (span > length || (span === length && cost < used)) {
      length = span
      used = cost
      starts = [left]
    } else if (span === length && cost === used) starts.push(left)
  }
  return { length, used, starts }
}

export function calculate(input: Input, lang: string) {
  const first = parseISODateInput(input.start)
  const last = parseISODateInput(input.end)
  const parsed = parseDecimalText(input.budget, lang, { allowGrouping: false })
  const limit =
    parsed.kind === "valid" && /^\d+$/.test(parsed.value)
      ? Number(parsed.value)
      : NaN
  const budgetError = !(limit >= 0 && limit <= 366)
  const errors = { budgetError }
  if (!first || !last) return { ...errors, dateError: "dateError" as const }
  if (last < first) return { ...errors, dateError: "orderError" as const }
  const count = calendarDayDifference(first, last) + 1
  if (count > 366) return { ...errors, dateError: "rangeError" as const }
  const days = Array.from({ length: count }, (_, i) => {
    const date = shiftCalendarDays(first, i)!
    const iso = toISODate(date)
    return {
      date,
      iso,
      work: input.changes[iso] ?? input.week.includes(date.getUTCDay()),
    }
  })
  return {
    budgetError,
    dateError: undefined,
    days,
    result: budgetError ? undefined : bestBreaks(days, limit),
  }
}
