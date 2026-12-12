import {
  MAX_CALENDAR_DAY_OFFSET,
  parseISODateInput,
  toISODate,
} from "@workspace/calendar-date"

export { parseISODateInput, toISODate }

export type WeekdayIndex = 0 | 1 | 2 | 3 | 4 | 5 | 6

export type BusinessDayCountResult = Readonly<{
  businessDays: number
  totalDays: number
  weekendDays: number
  holidayDays: number
  isReversed: boolean
}>

export const weekdayOrder: WeekdayIndex[] = [0, 1, 2, 3, 4, 5, 6]

export function normalizeWeekdayList(values: ReadonlyArray<number>) {
  const unique = new Set<WeekdayIndex>()

  for (const value of values) {
    if (!Number.isInteger(value) || value < 0 || value > 6) {
      continue
    }

    unique.add(value as WeekdayIndex)
  }

  return Array.from(unique).sort((left, right) => left - right)
}

// Inputs represent calendar dates. Midnight and skipped days in a local time
// zone must not change which weekday or holiday a date represents.
export function addDays(date: Date, days: number) {
  const next = new Date(date)
  next.setUTCDate(next.getUTCDate() + days)
  return next
}

export function parseHolidayList(input: string) {
  const dates = new Set<string>()
  const invalid: string[] = []

  for (const rawLine of input.split(/\r?\n/)) {
    const line = rawLine.trim()

    if (!line) {
      continue
    }

    const parsed = parseISODateInput(line)

    if (!parsed) {
      invalid.push(line)
      continue
    }

    dates.add(toISODate(parsed))
  }

  return { dates, invalid }
}

export function isBusinessDay(
  date: Date,
  weekendDays: ReadonlySet<number>,
  holidays: ReadonlySet<string>
) {
  if (weekendDays.has(date.getUTCDay())) {
    return false
  }

  return !holidays.has(toISODate(date))
}

export function countBusinessDays(
  start: Date,
  end: Date,
  options: Readonly<{
    weekendDays: ReadonlySet<number>
    holidays: ReadonlySet<string>
    includeEndpoints?: boolean
  }>
): BusinessDayCountResult {
  const includeEndpoints = options.includeEndpoints ?? true
  let rangeStart = start
  let rangeEnd = end
  let isReversed = false

  if (rangeStart.getTime() > rangeEnd.getTime()) {
    rangeStart = end
    rangeEnd = start
    isReversed = true
  }

  let businessDays = 0
  let totalDays = 0
  let weekendDays = 0
  let holidayDays = 0

  for (
    let cursor = new Date(rangeStart.getTime());
    cursor.getTime() <= rangeEnd.getTime();
    cursor = addDays(cursor, 1)
  ) {
    const isStart = cursor.getTime() === rangeStart.getTime()
    const isEnd = cursor.getTime() === rangeEnd.getTime()

    if (!includeEndpoints && (isStart || isEnd)) {
      continue
    }

    totalDays += 1

    if (options.weekendDays.has(cursor.getUTCDay())) {
      weekendDays += 1
      continue
    }

    if (options.holidays.has(toISODate(cursor))) {
      holidayDays += 1
      continue
    }

    businessDays += 1
  }

  return {
    businessDays,
    totalDays,
    weekendDays,
    holidayDays,
    isReversed,
  }
}

export function shiftBusinessDays(
  baseDate: Date,
  offset: number,
  options: Readonly<{
    weekendDays: ReadonlySet<number>
    holidays: ReadonlySet<string>
    includeStart?: boolean
  }>
) {
  if (
    !Number.isFinite(offset) ||
    Math.abs(offset) > MAX_CALENDAR_DAY_OFFSET + 1
  ) {
    return null
  }

  if (options.weekendDays.size === 7) {
    return null
  }

  if (offset === 0) {
    return baseDate
  }

  const includeStart = options.includeStart ?? false
  const direction = offset > 0 ? 1 : -1
  let remaining = Math.abs(Math.trunc(offset))
  let cursor = baseDate

  if (
    includeStart &&
    isBusinessDay(cursor, options.weekendDays, options.holidays)
  ) {
    remaining -= 1

    if (remaining === 0) {
      return cursor
    }
  }

  // Leave the final working day for the loop so the result never lands on a weekend.
  const workdaysPerWeek = 7 - options.weekendDays.size
  const weeks = Math.floor((remaining - 1) / workdaysPerWeek)
  if (weeks > 0) {
    cursor = addDays(cursor, weeks * 7 * direction)
    remaining -= weeks * workdaysPerWeek
    for (const value of options.holidays) {
      const holiday = parseISODateInput(value)
      if (
        holiday &&
        (direction > 0
          ? holiday > baseDate && holiday <= cursor
          : holiday < baseDate && holiday >= cursor) &&
        !options.weekendDays.has(holiday.getUTCDay())
      ) {
        remaining += 1
      }
    }
  }

  while (remaining > 0) {
    cursor = addDays(cursor, direction)

    if (isBusinessDay(cursor, options.weekendDays, options.holidays)) {
      remaining -= 1
    }
  }

  return cursor.getUTCFullYear() >= 1 && cursor.getUTCFullYear() <= 9999
    ? cursor
    : null
}
