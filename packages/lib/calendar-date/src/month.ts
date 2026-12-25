const dateOptions = { calendar: "gregory", timeZone: "UTC" }
const localDigits =
  "٠١٢٣٤٥٦٧٨٩۰۱۲۳۴۵۶۷۸۹०१२३४५६७८९０１２３４５６７８９๐๑๒๓๔๕๖๗๘๙"

export function parseYear(input: string) {
  const digits = input
    .trim()
    .replace(/[٠-٩۰-۹०-९０-９๐-๙]/g, (d) => String(localDigits.indexOf(d) % 10))
  return /^\d{1,4}$/.test(digits) ? Number(digits) : 0
}

export function calendar(
  year: number,
  month: number,
  first: number,
  lang: string
) {
  // Use the Gregorian calendar even when another calendar is the locale default.
  const date = new Date(0)
  date.setUTCFullYear(year, month, 1)
  const title = new Intl.DateTimeFormat(lang, {
    ...dateOptions,
    month: "long",
    year: "numeric",
  }).format(date)
  const offset = (date.getUTCDay() - first + 7) % 7
  date.setUTCMonth(month + 1, 0)
  const days = date.getUTCDate()
  const number = new Intl.NumberFormat(lang)
  const weeks = Array.from(
    { length: Math.ceil((offset + days) / 7) },
    (_, row) =>
      Array.from({ length: 7 }, (_, col) => {
        const day = row * 7 + col + 1 - offset
        return day > 0 && day <= days ? number.format(day) : ""
      })
  )
  return { title, weeks }
}
export function names(lang: string) {
  const formatter = (options: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat(lang, {
      ...dateOptions,
      ...options,
    })
  const month = formatter({ month: "long" })
  const full = formatter({ weekday: "long" })
  const short = formatter({
    weekday: ["ar", "he", "th", "vi"].includes(lang) ? "narrow" : "short",
  })
  const months = Array.from({ length: 12 }, (_, i) =>
    month.format(Date.UTC(2024, i, 1))
  )
  const weekdays = Array.from({ length: 7 }, (_, i) => {
    const date = Date.UTC(2024, 0, 7 + i)
    return { full: full.format(date), short: short.format(date) }
  })
  return { months, weekdays }
}
