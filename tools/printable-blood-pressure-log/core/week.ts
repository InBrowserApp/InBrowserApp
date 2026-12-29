import { parseISODateInput, shiftCalendarDays } from "@workspace/calendar-date"

export const MAX_START = "9999-12-25"

export function week(start: string) {
  const date = parseISODateInput(start)
  if (!date) return null
  const days = Array.from({ length: 7 }, (_, i) => shiftCalendarDays(date, i))
  return days.every((day) => day !== null) ? days : null
}
