import { parseISODateInput } from "@workspace/calendar-date"
import { Lunar, LunarYear, Solar } from "lunar-typescript"

export const MIN_LUNAR_YEAR = 1900
export const MAX_LUNAR_YEAR = 2100
export const MIN_GREGORIAN_DATE = "1900-01-31"
export const MAX_GREGORIAN_DATE = "2101-01-28"

export type LunarDate = {
  year: number
  /** A negative month number identifies the leap occurrence of that month. */
  month: number
  day: number
}

function isSupportedYear(year: number) {
  return (
    Number.isInteger(year) && year >= MIN_LUNAR_YEAR && year <= MAX_LUNAR_YEAR
  )
}

export function gregorianToLunar(value: string): LunarDate | null {
  if (value < MIN_GREGORIAN_DATE || value > MAX_GREGORIAN_DATE) {
    return null
  }

  const date = parseISODateInput(value)
  if (!date) {
    return null
  }

  const lunar = Solar.fromYmd(
    date.getUTCFullYear(),
    date.getUTCMonth() + 1,
    date.getUTCDate()
  ).getLunar()

  return { year: lunar.getYear(), month: lunar.getMonth(), day: lunar.getDay() }
}

export function getLunarMonths(year: number) {
  if (!isSupportedYear(year)) {
    return []
  }

  return LunarYear.fromYear(year)
    .getMonthsInYear()
    .map((month) => ({
      month: month.getMonth(),
      days: month.getDayCount(),
    }))
}

export function lunarToGregorian({
  year,
  month,
  day,
}: LunarDate): string | null {
  const days = getLunarMonths(year).find(
    (option) => option.month === month
  )?.days
  if (days === undefined || !Number.isInteger(day) || day < 1 || day > days) {
    return null
  }

  return Lunar.fromYmd(year, month, day).getSolar().toYmd()
}
