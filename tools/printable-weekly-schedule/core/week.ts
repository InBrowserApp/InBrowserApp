import { parseISODateInput, shiftCalendarDays } from "@workspace/calendar-date"

export function week(value: string, first: number) {
  const date = parseISODateInput(value)
  if (!date) return null
  const offset = (date.getUTCDay() - first + 7) % 7
  const start = shiftCalendarDays(date, -offset)
  if (!start || !shiftCalendarDays(start, 6)) return null
  return Array.from({ length: 7 }, (_, i) => shiftCalendarDays(start, i)!)
}

export function clock(minutes: number) {
  return [Math.floor(minutes / 60), minutes % 60]
    .map((part) => String(part).padStart(2, "0"))
    .join(":")
}
