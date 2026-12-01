import {
  calendarDayDifference,
  parseISODateInput,
} from "@workspace/calendar-date"

const daysInWeek = 7

function offsetDays(date: Date, days: number) {
  const shifted = new Date(date)
  shifted.setUTCDate(shifted.getUTCDate() + days)
  return shifted
}

function mondayOf(date: Date) {
  return offsetDays(date, -((date.getUTCDay() + 6) % daysInWeek))
}

function firstWeekOf(year: number) {
  const januaryFourth = new Date(0)
  januaryFourth.setUTCFullYear(year, 0, 4)
  return mondayOf(januaryFourth)
}

export function isoWeeksInYear(year: number) {
  if (!Number.isInteger(year) || year < 1 || year > 9999) return null
  return (
    calendarDayDifference(firstWeekOf(year), firstWeekOf(year + 1)) / daysInWeek
  )
}

export function isoWeekFromDate(value: string) {
  const date = parseISODateInput(value)
  if (!date) return null

  const start = mondayOf(date)
  const year = offsetDays(start, 3).getUTCFullYear()
  const week = calendarDayDifference(firstWeekOf(year), start) / daysInWeek + 1
  return { year, week, start, end: offsetDays(start, 6) }
}

export function isoWeekRange(year: number, week: number) {
  const weeksInYear = isoWeeksInYear(year)
  if (
    weeksInYear === null ||
    !Number.isInteger(week) ||
    week < 1 ||
    week > weeksInYear
  ) {
    return null
  }

  const start = offsetDays(firstWeekOf(year), (week - 1) * daysInWeek)
  return { year, week, start, end: offsetDays(start, 6) }
}

export function isoWeekCode(year: number, week: number) {
  return `${String(year).padStart(4, "0")}-W${String(week).padStart(2, "0")}`
}
