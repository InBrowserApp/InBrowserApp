import { parseDecimalText } from "@workspace/localized-number"
import { Decimal } from "decimal.js"

export type Unit = "km" | "mi"
export type TimeFields = { hours: string; minutes: string; seconds: string }
export type Source = "time" | Unit

export const distancePrecision = 4
const km = { km: 1, mi: 1.609344 }

export function readNumber(text: string, lang: string) {
  const parsed = parseDecimalText(
    text
      .replace(/[０-９．，]/g, (ch) => ch.normalize("NFKC"))
      .replace(/[٠-٩]/g, (ch) => String(ch.charCodeAt(0) - 0x660)),
    lang
  )
  return parsed.kind === "valid" ? new Decimal(parsed.value) : null
}

export function readTime(fields: TimeFields, lang: string) {
  const read = (part: string) => readNumber(part.trim() || "0", lang)
  const h = read(fields.hours)
  const m = read(fields.minutes)
  const s = read(fields.seconds)
  if (
    !h ||
    !m ||
    !s ||
    [h, m, s].some((n) => n.lt(0) || !n.isInteger()) ||
    s.gte(60)
  )
    return null
  const seconds = h.times(3600).plus(m.times(60)).plus(s)
  return seconds.isZero() ? null : seconds
}

export function timeFields(seconds: number, pace = false): TimeFields {
  const minutes = Math.floor(seconds / 60)
  return {
    hours: pace ? "" : String(Math.floor(minutes / 60)),
    minutes: String(pace ? minutes : minutes % 60),
    seconds: String(seconds % 60).padStart(2, "0"),
  }
}

export function clock(
  seconds: number,
  format: "elapsed" | "pace" | "clipboard" = "elapsed"
) {
  const fields = timeFields(seconds, format === "pace")
  const showHours =
    format === "clipboard" || (fields.hours && fields.hours !== "0")
  const prefix = showHours ? fields.hours + ":" : ""
  return (
    prefix + fields.minutes.padStart(prefix ? 2 : 1, "0") + ":" + fields.seconds
  )
}

export function calculatePlan(
  distance: Decimal | null,
  unit: Unit,
  seconds: Decimal,
  source: Source,
  basis: Unit
) {
  const course = distance?.gt(0) ? distance.times(km[unit]) : null
  const known = source === "time" ? course : km[source]
  if (!known) return null
  // Compute each checkpoint from the original input so rounded paces never accumulate.
  const at = (kilometers: Decimal.Value) =>
    seconds.times(kilometers).div(known).round().toNumber()
  const perKm = at(km.km)
  const perMi = at(km.mi)
  if (![perKm, perMi].every(Number.isSafeInteger)) return null
  if (!course) return { time: null, km: perKm, mi: perMi, splits: [] }
  const finish = at(course)
  if (!Number.isSafeInteger(finish)) return null

  // A finish that displays as a whole marker replaces that marker.
  const length = course.div(km[basis]).toDecimalPlaces(distancePrecision)
  // Group long courses so the table and clipboard stay manageable.
  const step = length.div(100).ceil()
  const splits = []
  for (let mark = step; mark.lt(length); mark = mark.plus(step)) {
    splits.push({
      distance: mark.toNumber(),
      seconds: at(mark.times(km[basis])),
    })
  }
  splits.push({ distance: length.toNumber(), seconds: finish })
  return { time: finish, km: perKm, mi: perMi, splits }
}
