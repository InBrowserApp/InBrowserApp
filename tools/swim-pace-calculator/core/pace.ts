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
  const base = source === "pace" ? 100 : distance
  // Round once per checkpoint, even when a single length takes fractional seconds.
  const at = (mark: number) => seconds.times(mark).times(100).div(base)
  const pace = at(100)
  const m = (pool === "yards" ? pace.div("0.9144") : pace).round().toNumber()
  const yd = (pool === "yards" ? pace : pace.times("0.9144")).round().toNumber()
  const time = at(distance).round().toNumber()
  const perLength = at(length).round().toNumber()
  if (![time, perLength, m, yd].every((n) => Number.isSafeInteger(n) && n > 0))
    return null

  const lengths = distance / length
  const step = Math.ceil(lengths / 100) * length
  const splits = []
  for (let mark = step; mark < distance; mark += step) {
    splits.push({ mark, ticks: at(mark).round().toNumber() })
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
