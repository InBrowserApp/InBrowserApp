import { parseISODateInput, shiftCalendarDays } from "@workspace/calendar-date"

export const MAX_START = "9999-12-25"

export function week(start: string) {
  const date = parseISODateInput(start)
  if (!date || start.trim() > MAX_START) return null
  return Array.from({ length: 7 }, (_, i) => shiftCalendarDays(date, i)!)
}
