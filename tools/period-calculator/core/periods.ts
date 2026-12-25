import { parseISODateInput, shiftCalendarDays } from "@workspace/calendar-date"

export function estimate(
  start: string | null,
  cycle: number,
  duration: number,
  today: string
) {
  if (start === null || start > today) return "dateError"
  const first = parseISODateInput(start)
  if (start && !first) return "dateError"
  if (
    !Number.isInteger(cycle) ||
    !Number.isInteger(duration) ||
    duration < 1 ||
    duration >= cycle
  )
    return "lengthError"
  if (!first) return "empty"

  const ranges = []
  for (let i = 1; i <= 3; i++) {
    const from = shiftCalendarDays(first, cycle * i)
    const to = shiftCalendarDays(first, cycle * i + duration - 1)
    if (!from || !to) return "overflow"
    ranges.push({ from, to })
  }
  return ranges
}
