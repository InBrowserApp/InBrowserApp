import {
  calendarDayDifference,
  parseISODateInput,
  shiftCalendarDays,
  toISODate,
} from "@workspace/calendar-date"
import { parseNumber } from "@workspace/localized-number"
import type english from "./messages/en.json"

export type Messages = typeof english
export const initial = {
  topics: "",
  start: "",
  exam: "",
  pace: "1",
  offsets: "1, 3, 7, 14, 30",
}
export type Inputs = typeof initial
type Day = { date: Date; learn: string[]; review: string[] }
type Errors = {
  topics?: "topicsError"
  start?: "dateError" | "rangeError"
  exam?: "dateError" | "examError" | "fitError"
  pace?: "paceError"
  offsets?: "offsetsError"
}
type Result = {
  errors: Errors
  plan?: { days: Day[]; reviews: number; excluded: number }
}

function count(raw: string, lang: string, max: number) {
  const text = raw.trim().replace(/[０-９]/g, (c) => c.normalize("NFKC"))
  if (!/^\p{Nd}{1,3}$/u.test(text)) return 0
  const n = parseNumber(text, lang)
  return n.kind === "valid" && n.value >= 1 && n.value <= max ? n.value : 0
}

export function calculate(
  input: Inputs,
  lang: string,
  partialExam = false
): Result {
  const errors: Errors = {}
  const topics = input.topics
    .split(/\r\n?|\n/)
    .map((line) => line.trim())
    .filter(Boolean)
  if (topics.length > 100 || topics.some((line) => [...line].length > 150))
    errors.topics = "topicsError"

  const start = parseISODateInput(input.start)
  const exam = parseISODateInput(input.exam)
  if (
    (input.start || topics.length) &&
    (!start || start.getUTCFullYear() < 1000)
  )
    errors.start = "dateError"
  if (partialExam || (input.exam && (!exam || exam.getUTCFullYear() < 1000)))
    errors.exam = "dateError"
  else if (exam && start && exam <= start) errors.exam = "examError"

  const pace = count(input.pace, lang, 100)
  if (!pace) errors.pace = "paceError"
  const offsets = input.offsets
    .trim()
    .split(/\s*[,，、،]\s*|\s+/, 13)
    .map((s) => count(s, lang, 365))
  if (
    offsets.length > 12 ||
    offsets.some((day, i) => day <= (offsets[i - 1] ?? 0))
  )
    errors.offsets = "offsetsError"

  if (!start || !topics.length || Object.keys(errors).length) return { errors }
  const cutoff = exam ? calendarDayDifference(start, exam) : Infinity
  if (Math.ceil(topics.length / pace) > cutoff)
    return { errors: { exam: "fitError" } }

  // Every review is relative to that topic's first day, including after a weekend.
  const sessions = [0, ...offsets]
  const byDay = new Map<number, Day>()
  let reviews = 0
  for (const [i, topic] of topics.entries()) {
    const first = Math.floor(i / pace)
    for (const offset of sessions) {
      const index = first + offset
      if (index >= cutoff) break
      let day = byDay.get(index)
      if (!day) {
        const date = shiftCalendarDays(start, index)
        if (!date) return { errors: { start: "rangeError" } }
        day = { date, learn: [], review: [] }
        byDay.set(index, day)
      }
      if (offset) {
        day.review.push(topic)
        reviews++
      } else day.learn.push(topic)
    }
  }
  const days = [...byDay.values()].sort(
    (a, b) => a.date.getTime() - b.date.getTime()
  )
  return {
    errors,
    plan: { days, reviews, excluded: topics.length * offsets.length - reviews },
  }
}

export const tasks = ["learn", "review"] as const
export function description(day: Day, m: Messages) {
  return tasks
    .filter((k) => day[k].length)
    .map((k) => [m[k], ...day[k].map((topic) => "• " + topic)].join("\n"))
    .join("\n\n")
}

export async function calendar(days: Day[], m: Messages) {
  const { writeCalendar } = await import("@workspace/icalendar/write")
  return writeCalendar(
    days.map((day) => ({
      title:
        day.learn.length + day.review.length === 1
          ? day.learn.length
            ? m.learn + " · " + day.learn[0]
            : m.review + " · " + day.review[0]
          : m.plan,
      start: { value: toISODate(day.date), zone: "" },
      description: description(day, m),
      location: "",
      recurrence: "",
      uid: "",
    }))
  )
}
