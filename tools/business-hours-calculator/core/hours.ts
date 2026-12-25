import {
  parseISODateInput,
  shiftCalendarDays,
  toISODate,
} from "@workspace/calendar-date"

export const initial = {
  mode: "count" as "add" | "count",
  start: "",
  end: "",
  hours: "8",
  minutes: "0",
  days: [1, 2, 3, 4, 5],
  open: "09:00",
  close: "17:00",
  pause: false,
  from: "12:00",
  to: "13:00",
  holidays: "",
}
export type Settings = typeof initial

function clock(value: string) {
  if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(value)) return NaN
  return Number(value.slice(0, 2)) * 60 + Number(value.slice(3))
}

function stamp(value: string) {
  const [day = "", time = ""] = value.split("T")
  const date = parseISODateInput(day)
  const minutes = clock(time)
  return date && Number.isFinite(minutes) ? { date, minutes } : null
}
function normalizeDigits(value: string) {
  return value
    .trim()
    .normalize("NFKC")
    .replace(/[٠-٩۰-۹०-९๐-๙]/g, (d) =>
      String("٠١٢٣٤٥٦٧٨٩۰۱۲۳۴۵۶۷۸۹०१२३४५६७८९๐๑๒๓๔๕๖๗๘๙".indexOf(d) % 10)
    )
}
function whole(value: string) {
  const digits = normalizeDigits(value)
  return /^\d+$/.test(digits) ? Number(digits) : NaN
}

const maxDays = 3660
export function calculate(s: Settings) {
  const start = stamp(s.start)
  const end = s.mode === "count" ? stamp(s.end) : null
  const open = clock(s.open),
    close = clock(s.close)
  if (!start || (s.mode === "count" && !end) || !Number.isFinite(open + close))
    return { error: "invalid" } as const
  if (end && s.end < s.start) return { error: "order" } as const
  if (!s.days.length || open >= close) return { error: "work" } as const
  const intervals = [[open, close]] as [number, number][]
  if (s.pause) {
    const from = clock(s.from),
      to = clock(s.to)
    if (!(open < from && from < to && to < close))
      return { error: "pause" } as const
    intervals[0] = [open, from]
    intervals.push([to, close])
  }
  const excluded = new Set<string>()
  for (const row of s.holidays.split("\n")) {
    const date = normalizeDigits(row)
    if (!date) continue
    if (!parseISODateInput(date)) return { error: "holiday" } as const
    excluded.add(date)
  }
  let requested = 0
  if (!end) {
    const hours = whole(s.hours),
      minutes = whole(s.minutes)
    if (!(hours <= 99999 && minutes <= 59))
      return { error: "duration" } as const
    requested = hours * 60 + minutes
    if (requested === 0) return { total: 0, deadline: s.start }
  }
  let total = 0
  // Use UTC only as a calendar grid. A local day always has 1440 wall-clock minutes.
  for (let i = 0; i <= maxDays; i++) {
    const day = shiftCalendarDays(start.date, i)
    if (!day) break
    const last = day.getTime() === end?.date.getTime()
    if (s.days.includes(day.getUTCDay()) && !excluded.has(toISODate(day))) {
      for (const [a, b] of intervals) {
        const left = i === 0 ? Math.max(a, start.minutes) : a
        const right = last ? Math.min(b, end!.minutes) : b
        const available = Math.max(0, right - left)
        if (!end && total + available >= requested) {
          const deadline = new Date(
            day.getTime() + (left + requested - total) * 60000
          )
          return {
            total: requested,
            deadline: deadline.toISOString().slice(0, 16),
          }
        }
        total += available
      }
    }
    if (last) return { total }
  }
  return { error: "limit" } as const
}
