import {
  calendarDayDifference,
  parseISODateInput,
} from "@workspace/calendar-date"
import { parseNumber } from "@workspace/localized-number"
import { parseCsv } from "@workspace/record-csv/table"

export function label(text: string) {
  return text
    .replace(/[\p{Bidi_Control}\u200B\uFEFF]/gu, "")
    .replace(/\s+/g, " ")
    .trim()
}

function percent(raw: string, lang: string) {
  if (!raw) return null
  const digits = raw.replace(/^[%٪％]|[%٪％]$/u, "").trim()
  if (!/^\p{Nd}+$/u.test(digits)) return undefined
  const value = parseNumber(digits, lang)
  return value.kind === "valid" && value.value <= 100 ? value.value : undefined
}

export function analyze(text: string, lang: string) {
  if (text.length > 12000) return { kind: "limit" } as const
  if (!text.trim()) return { kind: "empty" } as const
  let rows: string[][]
  try {
    // Optional progress makes column counts unreliable when names include punctuation.
    const separator = text.match(
      /([,;\t]) *"?\d{4}-\d{2}-\d{2}"? *\1 *"?\d{4}-/u
    )?.[1]
    rows = parseCsv(text.trimEnd(), "", "utf-8", separator).rows
  } catch {
    return { kind: "format" } as const
  }
  if (rows.length > 50) return { kind: "limit" } as const
  const tasks = []
  for (const [i, row] of rows.entries()) {
    const [name = "", from = "", to = "", amount = ""] = row.map(label)
    const start = parseISODateInput(from)
    const end = parseISODateInput(to)
    const progress = percent(amount, lang)
    if (
      row.length > 4 ||
      !name ||
      Array.from(name).length > 40 ||
      !start ||
      !end ||
      progress === undefined
    )
      return { kind: "invalid", row: i + 1 } as const
    if (end < start) return { kind: "reversed", row: i + 1 } as const
    tasks.push({
      name,
      start,
      end,
      progress,
      duration: 1 + calendarDayDifference(start, end),
    })
  }
  const start = new Date(Math.min(...tasks.map((t) => t.start.getTime())))
  const end = new Date(Math.max(...tasks.map((t) => t.end.getTime())))
  const days = calendarDayDifference(start, end) + 1
  if (days > 366) return { kind: "limit" } as const
  return {
    kind: "valid",
    start,
    days,
    tasks: tasks.map((task) => ({
      ...task,
      offset: calendarDayDifference(start, task.start),
    })),
  } as const
}
export type Chart = Extract<ReturnType<typeof analyze>, { kind: "valid" }>
