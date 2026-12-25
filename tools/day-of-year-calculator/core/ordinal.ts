import {
  calendarDayDifference,
  parseISODateInput,
  shiftCalendarDays,
  toISODate,
} from "@workspace/calendar-date"
import { parseNumber } from "@workspace/localized-number"

function describe(date: Date) {
  const iso = toISODate(date)
  const year = iso.slice(0, 4)
  const day =
    calendarDayDifference(parseISODateInput(year + "-01-01")!, date) + 1
  const left = calendarDayDifference(date, parseISODateInput(year + "-12-31")!)
  return {
    iso,
    date,
    day,
    left,
    code: year + "-" + String(day).padStart(3, "0"),
  }
}

export function fromDate(text: string) {
  const date = parseISODateInput(text)
  return date ? describe(date) : null
}

export function fromCode(text: string, lang: string) {
  const input = text
    .trim()
    // Copying an example in RTL text can include its direction markers.
    .replace(/^\u2066(.*)\u2069$/u, "$1")
    .replace(/[０-９－]/g, (c) => c.normalize("NFKC"))
    .replace(/[๐-๙]/g, (c) => String(c.charCodeAt(0) - 0xe50))
  const parts = /^(\p{Nd}{4})-?(\p{Nd}{3})$/u.exec(input)
  if (!parts) return null
  const year = parseNumber(parts[1]!, lang)
  const day = parseNumber(parts[2]!, lang)
  if (
    year.kind !== "valid" ||
    day.kind !== "valid" ||
    year.value === 0 ||
    day.value < 1 ||
    day.value > 366
  )
    return null
  const jan = parseISODateInput(String(year.value).padStart(4, "0") + "-01-01")!
  const date = shiftCalendarDays(jan, day.value - 1)
  if (!date || date.getUTCFullYear() !== year.value) return "common"
  return describe(date)
}
