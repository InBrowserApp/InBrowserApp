import { parseDecimalText } from "@workspace/localized-number"

export type Mode = "speed" | "minutes"
export type Unit = "km/h" | "mph"
export function schedule(
  distance: number,
  anchor: string,
  mode: Mode,
  amount: string,
  unit: Unit,
  lang: string
) {
  const start = Date.parse(anchor + "Z")
  if (
    !/^\d{4}-\d\d-\d\dT\d\d:\d\d(:\d\d(\.\d{1,3})?)?$/.test(anchor) ||
    anchor.startsWith("0000") ||
    !Number.isFinite(start) ||
    !new Date(start).toISOString().startsWith(anchor)
  )
    return "badStart"
  const value = parseDecimalText(
    amount.replace(/[０-９．，＋－]/g, (c) => c.normalize("NFKC")),
    lang,
    { allowGrouping: false }
  )
  if (value.kind !== "valid" || Number(value.value) <= 0) return "positive"
  const n = Number(value.value)
  const ms =
    mode === "minutes"
      ? n * 60000
      : (distance / (n * (unit === "mph" ? 1609.344 : 1000))) * 3600000
  const duration = Math.round(ms)
  if (ms < 1 || start + duration > Date.UTC(10000, 0) - 1) return "range"
  return { start, duration, finish: new Date(start + duration).toISOString() }
}

export function clock(ms: number) {
  const time = new Date(ms % 3600000).toISOString()
  return Math.floor(ms / 3600000) + time.slice(13, 23).replace(/\.000$/, "")
}
