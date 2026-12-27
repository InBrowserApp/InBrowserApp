import {
  calendarDayDifference,
  parseISODateInput,
  shiftCalendarDays,
} from "@workspace/calendar-date"

export const minStart = "2013-10-18"
export const maxStart = "9998-12-31"
// Native date controls report an empty value for incomplete as well as empty dates.
export type DateInput = string | null
export type Stay = { entry: DateInput; exit: DateInput }
export type Input = {
  start: DateInput
  end: DateInput
  stays: (Stay & { id: number })[]
}
export const blank: Input = {
  start: "",
  end: "",
  stays: [{ id: 0, entry: "", exit: "" }],
}
export const example: Input = {
  start: "2027-05-01",
  end: "2027-06-01",
  stays: [{ id: 0, entry: "2027-01-01", exit: "2027-03-01" }],
}
export type Issue =
  | "dateError"
  | "startError"
  | "pairError"
  | "orderError"
  | "pastError"

function parse(text: DateInput) {
  return parseISODateInput(text ?? "")
}

export function calculate({ start, end, stays }: Input) {
  const entry = parse(start)
  const exit = parse(end)
  const errors: Record<string, Issue> = {}
  if (
    start !== "" &&
    (!entry || !start || start < minStart || start > maxStart)
  )
    errors.start = "startError"
  if (end !== "" && !exit) errors.end = "dateError"
  else if (entry && exit && exit < entry) errors.end = "orderError"

  // Offsets are relative to the planned entry, which is day zero.
  const days = new Set<number>()
  let pastWarning = false
  for (const stay of stays) {
    if (stay.entry === "" && stay.exit === "") continue
    const a = parse(stay.entry)
    const b = parse(stay.exit)
    if (!a || !b) {
      errors[stay.id] =
        stay.entry === null || stay.exit === null ? "dateError" : "pairError"
    } else if (b < a) errors[stay.id] = "orderError"
    else if (entry && b >= entry) errors[stay.id] = "pastError"
    else if (entry) {
      const first = -calendarDayDifference(entry, a)
      const last = -calendarDayDifference(entry, b)
      // A longer stay is already over the limit. Only its last 179 days can affect the plan.
      if (last - first >= 90) pastWarning = true
      for (let d = Math.max(first, last - 178); d <= last; d++) days.add(d)
    }
  }
  if (!entry || Object.keys(errors).length) return { errors }

  const history = [...days].sort((a, b) => a - b)
  if (history.some((day, i) => i >= 90 && day - history[i - 90]! < 180))
    pastWarning = true
  const recent = history.filter((day) => day >= -179)
  const priorDays = (offset: number) =>
    recent.filter((day) => day >= offset - 179).length
  const date = (offset: number) => shiftCalendarDays(entry, offset)!
  let maximum = 0
  while (maximum < 90 && priorDays(maximum) + maximum < 90) maximum++
  const duration = exit ? calendarDayDifference(entry, exit) + 1 : undefined
  const over = duration !== undefined && duration > maximum
  let alternative
  if (over && duration <= 90) {
    // During an uninterrupted visit the rolling total cannot decrease.
    // Check its final day for each later start, assuming no intervening visits.
    let delay = 1
    while (priorDays(delay + duration - 1) + duration > 90) delay++
    alternative = { start: date(delay), end: date(delay + duration - 1) }
  }
  return {
    errors,
    result: {
      entry,
      exit,
      maximum,
      used: recent.length,
      duration,
      over,
      pastWarning,
      last: maximum ? date(maximum - 1) : undefined,
      firstOver: over ? date(maximum) : undefined,
      alternative,
    },
  }
}
