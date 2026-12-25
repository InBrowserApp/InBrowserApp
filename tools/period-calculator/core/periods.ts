import { parseISODateInput, shiftCalendarDays } from "@workspace/calendar-date"

export function estimate(
  start: string | null,
  cycle: number,
  duration: number,
  today: string
) {
  const first = parseISODateInput(start ?? "")
  const invalid = {
    start: start === null || start > today || (start !== "" && !first),
    cycle: !Number.isInteger(cycle) || cycle < 2,
    duration: !Number.isInteger(duration) || duration < 1,
  }
  if (!invalid.cycle && !invalid.duration && duration >= cycle) {
    invalid.cycle = true
    invalid.duration = true
  }
  if (!first || invalid.start || invalid.cycle || invalid.duration)
    return { invalid, ranges: [] }

  const ranges = []
  for (let i = 1; i <= 3; i++) {
    const from = shiftCalendarDays(first, cycle * i)
    const to = shiftCalendarDays(first, cycle * i + duration - 1)
    if (!from || !to)
      return {
        invalid: { ...invalid, cycle: true },
        overflow: true,
        ranges: [],
      }
    ranges.push({ from, to })
  }
  return { invalid, ranges }
}
