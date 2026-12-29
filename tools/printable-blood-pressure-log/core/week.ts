import { parseISODateInput, shiftCalendarDays } from "@workspace/calendar-date"

export function week(start: string) {
  const date = parseISODateInput(start)
  if (!date || !shiftCalendarDays(date, 6)) return null
  return Array.from({ length: 7 }, (_, i) => shiftCalendarDays(date, i)!)
}
