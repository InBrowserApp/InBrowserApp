import {
  parseISODateInput,
  shiftCalendarDays,
  toISODate,
} from "@workspace/calendar-date"
import { parseNumber } from "@workspace/localized-number"

export type Input = {
  date: string
  timing: "same" | "before" | "after"
  offset: string
  min: string
  max: string
  days: string
  crop: string
}
export const initial: Input = {
  date: "",
  timing: "same",
  offset: "14",
  min: "6",
  max: "8",
  days: "7",
  crop: "",
}
type Count = "offset" | "min" | "max" | "days"
export type Milestone = {
  label: "first" | "last" | "sow" | "harden" | "plant"
  date: Date
}

export function calculate(input: Input, lang: string) {
  const errors: Partial<
    Record<
      Count | "date",
      "dateError" | "dayError" | "weekError" | "order" | "tooLong"
    >
  > = {}
  function read(key: Count) {
    const raw = input[key]
      .trim()
      .replace(/[０-９]/g, (c) => c.normalize("NFKC"))
    if (!raw) return
    const weeks = key === "min" || key === "max"
    const n = /^\p{Nd}{1,3}$/u.test(raw) ? parseNumber(raw, lang) : null
    if (
      n?.kind === "valid" &&
      (weeks ? n.value >= 1 && n.value <= 52 : n.value <= 365)
    )
      return n.value
    errors[key] = weeks ? "weekError" : "dayError"
    return undefined
  }
  const base = parseISODateInput(input.date)
  if (input.date && (!base || input.date < "1000-01-01"))
    errors.date = "dateError"
  const min = read("min"),
    max = input.max.trim() ? read("max") : min
  const days = read("days")
  const delta = input.timing === "same" ? 0 : read("offset")
  if (min && max && min > max) errors.max = "order"
  if (min && days !== undefined && days >= min * 7) errors.days = "tooLong"
  if (
    errors.date ||
    !base ||
    !min ||
    !max ||
    days === undefined ||
    delta === undefined ||
    errors.max ||
    errors.days
  )
    return { errors }
  const plant = shiftCalendarDays(
    base,
    input.timing === "before" ? -delta : delta
  )
  const first = plant && shiftCalendarDays(plant, -7 * max)
  // The calendar writer requires four-digit years for all-day events.
  if (!plant || !first || first.getUTCFullYear() < 1000) {
    errors.date = "dateError"
    return { errors }
  }
  // All intermediate dates lie within the checked sowing and transplant dates.
  const events: Milestone[] = []
  if (min === max) events.push({ label: "sow", date: first })
  else
    events.push(
      { label: "first", date: first },
      { label: "last", date: shiftCalendarDays(plant, -7 * min)! }
    )
  if (days)
    events.push({ label: "harden", date: shiftCalendarDays(plant, -days)! })
  events.push({ label: "plant", date: plant })
  return { errors, events }
}

export async function calendar(
  events: Milestone[],
  labels: Record<Milestone["label"], string>,
  crop: string
) {
  const { writeCalendar } = await import("@workspace/icalendar/write")
  return writeCalendar(
    events.map(({ label, date }) => ({
      title: [crop.trim(), labels[label]].filter(Boolean).join(" · "),
      start: { value: toISODate(date), zone: "" },
      uid: "",
      location: "",
      description: "",
      recurrence: "",
    }))
  )
}
