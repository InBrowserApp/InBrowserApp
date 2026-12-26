import { parseDecimalText } from "@workspace/localized-number"
import { Decimal } from "decimal.js"

export type Fields = { hours: string; minutes: string; seconds: string }
export type Source = "time" | "pace"
export type Pool = 25 | 50 | "yards"

export function readNumber(value: string, lang: string) {
  const parsed = parseDecimalText(
    value.replace(/[０-９．，]/g, (c) => c.normalize("NFKC")),
    lang
  )
  return parsed.kind === "valid" ? new Decimal(parsed.value) : null
}

export function readDistance(value: string, lang: string) {
  const size = readNumber(value, lang)
  if (!size?.isInteger() || size.lte(0)) return null
  const n = size.toNumber()
  return Number.isSafeInteger(n) ? n : null
}

export function readTime(fields: Fields, lang: string) {
  const part = (value: string) => readNumber(value.trim() || "0", lang)
  const h = part(fields.hours),
    m = part(fields.minutes),
    s = part(fields.seconds)
  if (
    !h?.isInteger() ||
    !m?.isInteger() ||
    !s ||
    h.lt(0) ||
    m.lt(0) ||
    s.lt(0) ||
    s.gte(60)
  )
    return null
  const total = h.times(3600).plus(m.times(60)).plus(s)
  return total.gt(0) ? total : null
}

export function planSwim(
  distance: number,
  pool: Pool,
  seconds: Decimal,
  source: Source
) {
  const length = pool === "yards" ? 25 : pool
  const yard = 0.9144
  const unit = pool === "yards" ? yard : 1
  const base = new Decimal(source === "pace" ? 100 : distance).times(unit)
  // Convert both distances before dividing. Rounding a recurring pace first can lose a half-centisecond.
  const at = (mark: number, scale = unit) =>
    seconds.times(100).times(mark).times(scale).div(base).round().toNumber()
  const m = at(100, 1)
  const yd = at(100, yard)
  const time = at(distance)
  const perLength = at(length)
  if (![time, perLength, m, yd].every((n) => Number.isSafeInteger(n) && n > 0))
    return null

  const lengths = distance / length
  const step = Math.ceil(lengths / 100) * length
  const splits = []
  for (let mark = step; mark < distance; mark += step) {
    splits.push({ mark, ticks: at(mark) })
  }
  splits.push({ mark: distance, ticks: time })
  return {
    time,
    pace: pool === "yards" ? yd : m,
    m,
    yd,
    perLength,
    lengths,
    splits,
  }
}

export function timeFields(
  ticks: number,
  pace: boolean,
  format: Intl.NumberFormat
): Fields {
  const minutes = Math.floor(ticks / 6000)
  return {
    hours: pace ? "" : String(Math.floor(minutes / 60)),
    minutes: String(pace ? minutes : minutes % 60),
    seconds: format.format((ticks % 6000) / 100),
  }
}

export function clock(
  ticks: number,
  format: Intl.NumberFormat,
  mode: "pace" | "copy" | "split" = "split"
) {
  const { hours, minutes, seconds } = timeFields(ticks, mode === "pace", format)
  return (
    (mode === "copy" || (hours && hours !== "0")
      ? hours + ":" + minutes.padStart(2, "0")
      : minutes) +
    ":" +
    seconds
  )
}
