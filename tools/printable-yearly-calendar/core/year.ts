import { calendar, parseYear } from "@workspace/calendar-date/month"

export function yearlyCalendar(
  input: string,
  month: number,
  first: number,
  lang: string
) {
  const year = parseYear(input)
  if (!year || year > 9998) return null
  const months = Array.from({ length: 12 }, (_, i) => {
    const index = month + i
    return calendar(year + Math.floor(index / 12), index % 12, first, lang)
  })
  return { year, months }
}
