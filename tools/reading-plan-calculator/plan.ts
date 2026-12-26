import {
  calendarDayDifference,
  parseISODateInput,
  shiftCalendarDays,
  toISODate,
  toLocalISODate,
} from "@workspace/calendar-date"
import { parseDecimalText } from "@workspace/localized-number"

export const weekdays = [1, 2, 3, 4, 5, 6, 0]
export const initial = {
  first: "1",
  last: "300",
  start: "",
  end: "",
  days: weekdays,
}
type Inputs = typeof initial
export function defaults(today: Date) {
  const start = toLocalISODate(today)
  return {
    ...initial,
    start,
    end: toISODate(shiftCalendarDays(parseISODateInput(start)!, 13)!),
  }
}

function range(a: number, b: number) {
  return a === b ? String(a) : a + "–" + b
}

export function plan(input: Inputs, lang: string) {
  const locale = lang === "th" ? "th-u-nu-thai" : lang
  function page(text: string) {
    const p = parseDecimalText(
      text.replace(/[０-９]/g, (c) => c.normalize("NFKC")),
      locale,
      { allowGrouping: false }
    )
    if (p.kind === "empty") return undefined
    return p.kind === "valid" &&
      /^\d+$/.test(p.value) &&
      Number(p.value) <= 999999
      ? Number(p.value)
      : 0
  }
  const first = page(input.first)
  const last = page(input.last)
  if (first === 0 || last === 0)
    return { error: "pageError", first: first === 0, last: last === 0 } as const
  if (first && last && first > last)
    return { error: "orderError", last: true } as const
  if (!first || !last || !input.start || !input.end) return {}
  const start = parseISODateInput(input.start)
  const end = parseISODateInput(input.end)
  if (!start || !end)
    return { error: "dateBounds", start: !start, end: !end } as const
  const span = calendarDayDifference(start, end)
  if (end < start || span >= 3660)
    return { error: "dateError", end: true } as const

  const pages = last - first + 1
  const dates: Date[] = []
  for (let i = 0; i <= span && dates.length < pages; i++) {
    const d = shiftCalendarDays(start, i)!
    if (input.days.includes(d.getUTCDay())) dates.push(d)
  }
  if (!dates.length) return { error: "daysError" } as const
  const base = Math.floor(pages / dates.length)
  const extra = pages % dates.length
  let next = first
  const rows = dates.map((date, i) => {
    const count = base + (i < extra ? 1 : 0)
    const from = next
    next += count
    return { date, pages: range(from, next - 1), count }
  })
  return {
    result: {
      pages,
      rows,
      daily: range(base, Math.ceil(pages / dates.length)),
    },
  }
}
