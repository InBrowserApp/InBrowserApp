import { parseISODateInput } from "@workspace/calendar-date"
import { parseDecimalText } from "@workspace/localized-number"
export function readSalary(raw: string, lang: string) {
  const text = raw.trim().replace(/[０-９．，＋]/g, (c) => c.normalize("NFKC"))
  if (!text) return null
  if (text.length > 32) return NaN
  const parsed = parseDecimalText(text, lang)
  if (
    parsed.kind !== "valid" ||
    !/^\+?\d{0,9}(?:\.\d{0,2})?$/.test(parsed.value)
  )
    return NaN
  const [units, fraction = ""] = parsed.value.split(".")
  const cents = Number(units) * 100 + Number(fraction.padEnd(2, "0"))
  return cents > 0 ? cents : NaN
}

export function monthDays(month: string) {
  const date = parseISODateInput(month + "-01")
  if (!date) return []
  const start = (date.getUTCDay() + 6) % 7
  const midnight = date.getTime()
  date.setUTCMonth(date.getUTCMonth() + 1, 0)
  return Array.from({ length: date.getUTCDate() }, (_, index) => ({
    date: new Date(midnight + index * 86400000),
    day: index + 1,
    weekday: (start + index) % 7,
  }))
}

export function compare(
  days: ReturnType<typeof monthDays>,
  cents: number,
  first: number,
  last: number,
  schedule: number[],
  unpaid: number[]
) {
  const workdays = days.filter(({ weekday }) => schedule.includes(weekday))
  if (!workdays.length || first > last || !cents) return null
  function amount(period: typeof days) {
    const paid = period.filter(
      ({ day }) => day >= first && day <= last && !unpaid.includes(day)
    ).length
    const total = period.length
    // The nine-digit salary limit keeps this numerator within safe integers.
    const pay = Math.floor((cents * paid + total / 2) / total) / 100
    return { paid, total, pay }
  }
  return { work: amount(workdays), calendar: amount(days) }
}
