import { parseISODateInput } from "@workspace/calendar-date"
import { getTimeZoneOffsetMs } from "@workspace/calendar-date/time-zone"

const day = 86_400_000
export function clockValue(ms: number, zone: string) {
  return new Date(ms + getTimeZoneOffsetMs(ms, zone)).toISOString().slice(0, 19)
}

export function instants(input: string, zone: string) {
  const match =
    /^(\d{4}-\d{2}-\d{2})T([01]\d|2[0-3]):[0-5]\d(?::[0-5]\d)?$/.exec(input)
  if (!match || input < "1970-01-01" || !parseISODateInput(match[1]!))
    return null
  const wall = Date.parse(input + "Z")
  // Try offsets on both sides of a clock change and round-trip the local time.
  const offsets = new Set(
    [wall - day, wall, wall + day].map((ms) => getTimeZoneOffsetMs(ms, zone))
  )
  return Array.from(offsets, (offset) => wall - offset)
    .filter((ms) => ms + getTimeZoneOffsetMs(ms, zone) === wall)
    .sort((a, b) => a - b)
}

const numericDate = {
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
} as const
const clock = { hour: "numeric", minute: "2-digit" } as const
export const formats = {
  F: { dateStyle: "full", timeStyle: "short" },
  R: null,
  f: { dateStyle: "long", timeStyle: "short" },
  t: { timeStyle: "short" },
  T: { timeStyle: "medium" },
  d: numericDate,
  D: { dateStyle: "long" },
  s: { ...numericDate, ...clock },
  S: { ...numericDate, ...clock, second: "2-digit" },
} as const
export const styles = Object.keys(formats) as (keyof typeof formats)[]

const units = [
  ["year", 365 * day],
  ["month", 30 * day],
  ["day", day],
  ["hour", 3600000],
  ["minute", 60000],
] as const
export function relative(ms: number, now: number, lang: string) {
  const diff = ms - now
  const [unit, size] = units.find(([, n]) => Math.abs(diff) >= n) ?? [
    "second",
    1000,
  ]
  return new Intl.RelativeTimeFormat(lang, {
    numeric: unit === "second" ? "auto" : "always",
  }).format(Math.sign(diff) * Math.round(Math.abs(diff) / size), unit)
}
