import { calendarDayDifference } from "@workspace/calendar-date"

// Always use the original day, even if an intervening month was shorter.
function anniversary(start: Date, months: number) {
  const date = new Date(start)
  const month = start.getUTCMonth() + months
  date.setUTCMonth(month)
  if (date.getUTCMonth() !== month % 12) date.setUTCDate(0)
  return date
}
export function difference(a: Date, b: Date) {
  const [start, end] = a <= b ? [a, b] : [b, a]
  let months =
    (end.getUTCFullYear() - start.getUTCFullYear()) * 12 +
    end.getUTCMonth() -
    start.getUTCMonth()
  let anchor = anniversary(start, months)
  if (anchor > end) anchor = anniversary(start, --months)
  return {
    year: Math.floor(months / 12),
    month: months % 12,
    day: calendarDayDifference(anchor, end),
  }
}
export function duration(a: Date, b: Date, lang: string) {
  const parts = difference(a, b)
  const labels = []
  for (const unit of ["year", "month", "day"] as const) {
    if (parts[unit] || (unit === "day" && !labels.length))
      labels.push(
        new Intl.NumberFormat(lang, {
          style: "unit",
          unit,
          unitDisplay: "long",
          useGrouping: false,
        })
          .format(parts[unit])
          .replaceAll(" ", "\u00a0")
      )
  }
  return new Intl.ListFormat(lang, { type: "unit", style: "long" }).format(
    labels
  )
}
