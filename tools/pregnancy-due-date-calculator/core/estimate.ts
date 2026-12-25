import {
  calendarDayDifference,
  parseISODateInput,
  shiftCalendarDays,
} from "@workspace/calendar-date"

export const cycleLengths = Array.from({ length: 15 }, (_, i) => 21 + i)

export function estimate(period: string, cycle: number, today: Date) {
  const start = parseISODateInput(period)
  if (!start || start > today) return null

  const adjustment = cycle - 28
  const due = shiftCalendarDays(start, 280 + adjustment)
  if (!due) return null
  const elapsed = calendarDayDifference(start, today) - adjustment
  const age =
    elapsed >= 0 && elapsed <= 42 * 7
      ? { weeks: Math.floor(elapsed / 7), days: elapsed % 7 }
      : null
  return { due, age }
}
