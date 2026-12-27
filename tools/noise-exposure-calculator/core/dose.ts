import { parseDecimalText } from "@workspace/localized-number"

export type Period = { level: string; hours: string; minutes: string }

function read(raw: string, lang: string) {
  const text = raw.trim().replace(/[０-９．，]/g, (c) => c.normalize("NFKC"))
  if (!text) return 0
  if (text.length > 12 || /e/i.test(text)) return NaN
  const parsed = parseDecimalText(text, lang, { allowGrouping: false })
  return parsed.kind === "valid" ? Number(parsed.value) : NaN
}

function period(row: Period, lang: string) {
  if (!(row.level.trim() || row.hours.trim() || row.minutes.trim())) return
  const level = read(row.level, lang)
  const hours = read(row.hours, lang)
  const minutes = read(row.minutes, lang)
  if (!(level >= 80 && level <= 140)) return { error: "levelError" } as const
  const duration = hours * 60 + minutes
  if (
    !Number.isInteger(hours) ||
    hours < 0 ||
    hours > 24 ||
    !Number.isInteger(minutes) ||
    minutes < 0 ||
    minutes > 59 ||
    duration < 1
  )
    return { error: "timeError" } as const

  // Each 3 dB increase doubles the dose for the same duration.
  const fraction = (duration / 480) * 2 ** ((level - 85) / 3)
  return { duration, fraction }
}

export function calculate(periods: Period[], lang: string) {
  const rows = periods.map((row) => period(row, lang))
  let duration = 0
  let fraction = 0
  for (const row of rows) {
    if (!row) continue
    if (row.error) return { rows }
    duration += row.duration
    fraction += row.fraction
  }
  if (duration > 1440) return { rows, tooLong: true }
  if (!duration) return { rows }
  const average = 85 + 3 * Math.log2(fraction)
  return { rows, total: { duration, fraction, average } }
}
