import {
  parseISODateInput,
  toISODate,
  toLocalISODate,
} from "@workspace/calendar-date"
import { parseDecimalText } from "@workspace/localized-number"

export const schedules = [
  "day",
  "week",
  "month",
  "weekdays",
  "weekends",
] as const
export const formats = [
  "YYYY-MM-DD",
  "DD/MM/YYYY",
  "MM/DD/YYYY",
  "DD.MM.YYYY",
  "YYYYMMDD",
] as const
export type Options = {
  start: string
  end: string
  repeat: (typeof schedules)[number]
  step: string
  format: (typeof formats)[number]
  names: boolean
}
export const previewLimit = 100
export const initial: Options = {
  start: "",
  end: "",
  repeat: "day",
  step: "1",
  format: formats[0],
  names: false,
}

export function defaults(now: Date): Options {
  const start = toLocalISODate(now)
  const end = new Date(start)
  end.setUTCDate(end.getUTCDate() + 6)
  return { ...initial, start, end: toISODate(end) }
}

export function filtered(repeat: Options["repeat"]) {
  return repeat === "weekdays" || repeat === "weekends"
}

export function generate(
  { start, end, repeat, step, format, names }: Options,
  lang: string
) {
  const date = parseISODateInput(start)
  const last = parseISODateInput(end)
  if (!date || !last) return "invalid"
  if (date > last) return "reversed"
  let stride = 1
  if (!filtered(repeat)) {
    const parsed = parseDecimalText(
      step,
      lang === "th" ? "th-u-nu-thai" : lang,
      { allowGrouping: false }
    )
    if (
      parsed.kind !== "valid" ||
      !/^\d{1,4}$/.test(parsed.value) ||
      Number(parsed.value) === 0
    )
      return "badStep"
    stride = Number(parsed.value)
  }
  const rows: number[] = []
  const anchor = date.getUTCDate()
  while (date <= last) {
    const weekend = date.getUTCDay() === 0 || date.getUTCDay() === 6
    if (!filtered(repeat) || weekend === (repeat === "weekends")) {
      if (rows.length === 10000) return "limit"
      rows.push(date.getTime())
    }
    if (repeat === "month") {
      // Find the last day of the target month before applying the original anchor.
      date.setUTCMonth(date.getUTCMonth() + stride + 1, 0)
      date.setUTCDate(Math.min(anchor, date.getUTCDate()))
    } else
      date.setUTCDate(date.getUTCDate() + stride * (repeat === "week" ? 7 : 1))
  }
  if (!rows.length) return "empty"
  const label = names
    ? new Intl.DateTimeFormat(lang, { weekday: "long", timeZone: "UTC" })
    : null
  function formatRow(timestamp: number) {
    const iso = toISODate(new Date(timestamp))
    const text = format
      .replace("YYYY", iso.slice(0, 4))
      .replace("MM", iso.slice(5, 7))
      .replace("DD", iso.slice(8, 10))
    return label ? text + "\t" + label.format(timestamp) : text
  }
  return {
    count: rows.length,
    preview: rows.slice(0, previewLimit).map(formatRow).join("\n"),
    text: () => rows.map(formatRow).join("\n"),
  }
}
