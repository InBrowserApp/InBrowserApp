// Nationwide closures in Bank of Thailand notifications 31/2568 and 37/2569.
// https://www.bot.or.th/en/financial-institutions-holiday.html
// December 16, 2026 was added by announcement 46/2569. Bangkok's October 16
// closure and branch- or institution-specific exceptions are outside this list.
export const thaiFinancialHolidays = [
  "2026-01-01",
  "2026-01-02",
  "2026-03-03",
  "2026-04-06",
  "2026-04-13",
  "2026-04-14",
  "2026-04-15",
  "2026-05-01",
  "2026-05-04",
  "2026-06-01",
  "2026-06-03",
  "2026-07-28",
  "2026-07-29",
  "2026-08-12",
  "2026-10-13",
  "2026-10-23",
  "2026-12-07",
  "2026-12-10",
  "2026-12-16",
  "2026-12-31",
  "2027-01-01",
  "2027-02-22",
  "2027-04-06",
  "2027-04-13",
  "2027-04-14",
  "2027-04-15",
  "2027-05-03",
  "2027-05-04",
  "2027-05-20",
  "2027-06-03",
  "2027-07-19",
  "2027-07-28",
  "2027-08-12",
  "2027-10-13",
  "2027-10-25",
  "2027-12-06",
  "2027-12-10",
  "2027-12-31",
]

const firstDate = "2026-01-01"
const lastDate = "2027-12-31"

export function isOutsideCalendar(date: string) {
  return date < firstDate || date > lastDate
}

export function describeCalendarYears(lang: string) {
  return new Intl.DateTimeFormat(lang, {
    calendar: lang === "th" ? "buddhist" : "gregory",
    timeZone: "UTC",
    year: "numeric",
  })
    .formatRange(new Date(firstDate), new Date(lastDate))
    .replace(/\s+/gu, " ")
}
