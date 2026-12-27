import {
  calendarDayDifference,
  parseISODateInput,
  shiftCalendarDays,
  toISODate,
} from "@workspace/calendar-date"
import { parseYear } from "@workspace/calendar-date/month"
import { writeCsv } from "@workspace/record-csv"
import type english from "./messages/en.json"

export type Messages = typeof english
export const frequencies = ["biweekly", "weekly", "twice", "monthly"] as const
export const weekends = ["keep", "before", "after"] as const
export type Input = {
  year: string
  frequency: (typeof frequencies)[number]
  anchor: string
  day: number
  first: number
  second: number
  weekend: (typeof weekends)[number]
}
export const initial: Input = {
  year: "",
  frequency: "biweekly",
  anchor: "",
  day: 31,
  first: 15,
  second: 31,
  weekend: "keep",
}
export const example: Input = { ...initial, year: "2027", anchor: "2027-01-01" }
type Payment = { scheduled: Date; date: Date }
type Errors = {
  year?: "yearError"
  anchor?: "dateError"
  second?: "orderError"
}
const usual = { weekly: 4, biweekly: 2, twice: 2, monthly: 1 }

export function calculate(input: Input) {
  const { frequency, first, second, weekend } = input
  const year = parseYear(input.year)
  const errors: Errors = {}
  const interval =
    frequency === "weekly" ? 7 : frequency === "biweekly" ? 14 : 0
  const anchor = parseISODateInput(input.anchor)
  if (year < 1001 || year > 9998) errors.year = "yearError"
  if (interval && input.anchor && (!anchor || anchor.getUTCFullYear() < 1000))
    errors.anchor = "dateError"
  if (frequency === "twice" && first >= second) errors.second = "orderError"
  if (Object.keys(errors).length || (interval && !anchor)) return { errors }

  const months = Array.from({ length: 12 }, () => [] as Payment[])
  function add(scheduled: Date) {
    const weekday = scheduled.getUTCDay()
    let date = scheduled
    if (weekday === 0 || weekday === 6) {
      if (weekend === "before")
        date = shiftCalendarDays(scheduled, weekday === 6 ? -1 : -2)!
      if (weekend === "after")
        date = shiftCalendarDays(scheduled, weekday === 6 ? 2 : 1)!
    }
    if (date.getUTCFullYear() === year)
      months[date.getUTCMonth()]!.push({ scheduled, date })
  }
  // Include neighboring dates before filtering. A weekend can shift a payment into another year.
  if (interval && anchor) {
    const start = new Date(Date.UTC(year, 0, -1))
    const end = new Date(Date.UTC(year, 11, 33))
    for (let d = start; d <= end; d = shiftCalendarDays(d, 1)!) {
      if (calendarDayDifference(anchor, d) % interval === 0) add(d)
    }
  } else {
    const days = frequency === "twice" ? [first, second] : [input.day]
    for (let month = -1; month <= 12; month++) {
      const last = new Date(Date.UTC(year, month + 1, 0)).getUTCDate()
      for (const day of days)
        add(new Date(Date.UTC(year, month, Math.min(day, last))))
    }
  }
  const extra = months.flatMap((payments, i) =>
    payments.length > usual[frequency] ? [i] : []
  )
  return { errors, plan: { year, months, extra, payments: months.flat() } }
}

export function csv(payments: Payment[], m: Messages) {
  return writeCsv(
    [m.scheduled, m.payday],
    payments.map((p) => [toISODate(p.scheduled), toISODate(p.date)])
  )
}

export async function calendar(payments: Payment[], m: Messages) {
  const { writeCalendar } = await import("@workspace/icalendar/write")
  return writeCalendar(
    payments.map(({ scheduled, date }) => ({
      title: m.payday,
      transparent: true,
      start: { value: toISODate(date), zone: "" },
      description: m.scheduled + " · " + toISODate(scheduled),
      location: "",
      recurrence: "",
      uid: "",
    }))
  )
}
