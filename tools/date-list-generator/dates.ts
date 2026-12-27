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
const day = 86400000

export function defaults(now: Date): Options {
  const start = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate())
  return {
    start: new Date(start).toISOString().slice(0, 10),
    end: new Date(start + 6 * day).toISOString().slice(0, 10),
    repeat: "day",
    step: "1",
    format: formats[0],
    names: false,
  }
}

export function filtered(repeat: Options["repeat"]) {
  return repeat === "weekdays" || repeat === "weekends"
}

function valid(iso: string) {
  return (
    /^\d{4}-\d{2}-\d{2}$/.test(iso) &&
    iso >= "0001-01-01" &&
    Number.isFinite(Date.parse(iso)) &&
    new Date(iso).toISOString().startsWith(iso)
  )
}

export function generate(
  { start, end, repeat, step, format, names }: Options,
  lang: string
) {
  if (!valid(start) || !valid(end)) return "invalid"
  if (start > end) return "reversed"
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
  const label = names
    ? new Intl.DateTimeFormat(lang, { weekday: "long", timeZone: "UTC" })
    : null
  const rows: string[] = []
  const date = new Date(start)
  const anchor = date.getUTCDate()
  const last = Date.parse(end)
  while (date.getTime() <= last) {
    const weekend = date.getUTCDay() === 0 || date.getUTCDay() === 6
    if (!filtered(repeat) || weekend === (repeat === "weekends")) {
      if (rows.length === 10000) return "limit"
      const iso = date.toISOString()
      const text = format
        .replace("YYYY", iso.slice(0, 4))
        .replace("MM", iso.slice(5, 7))
        .replace("DD", iso.slice(8, 10))
      rows.push(label ? text + "\t" + label.format(date) : text)
    }
    if (repeat === "month") {
      // Find the last day of the target month before applying the original anchor.
      date.setUTCMonth(date.getUTCMonth() + stride + 1, 0)
      date.setUTCDate(Math.min(anchor, date.getUTCDate()))
    } else
      date.setUTCDate(date.getUTCDate() + stride * (repeat === "week" ? 7 : 1))
  }
  if (!rows.length) return "empty"
  return {
    count: rows.length,
    preview: rows.slice(0, previewLimit).join("\n"),
    text: () => rows.join("\n"),
  }
}
