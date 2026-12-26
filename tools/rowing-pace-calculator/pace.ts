import { parseDecimalText } from "@workspace/localized-number"

export type Clock = { minutes: string; seconds: string }
export type Entry =
  | { source: "time" | "split"; fields: Clock }
  | { source: "power"; watts: string }

export function calculate(distance: string, entry: Entry, lang: string) {
  const locale = lang === "th" ? "th-u-nu-thai" : lang
  function read(raw: string, whole = false) {
    const parsed = parseDecimalText(
      raw.replace(/[０-９．]/g, (c) => c.normalize("NFKC")),
      locale,
      { allowGrouping: false }
    )
    if (parsed.kind !== "valid") return NaN
    const pattern = whole ? /^\d+$/ : /^\d+(?:\.\d?)?$/
    return pattern.test(parsed.value) ? Number(parsed.value) : NaN
  }
  const metres = read(distance, true)
  const distanceError = !!distance.trim() && !(metres >= 1 && metres <= 100000)
  let value: number
  if (entry.source === "power") {
    value = read(entry.watts)
    if (!entry.watts.trim()) return { distanceError, invalid: false }
  } else {
    const { minutes, seconds } = entry.fields
    if (!minutes.trim() && !seconds.trim())
      return { distanceError, invalid: false }
    const m = read(minutes.trim() || "0", true)
    const s = read(seconds.trim() || "0")
    if (Number.isNaN(m) || !(s < 60)) {
      return {
        distanceError,
        invalid: true,
        minutesError: Number.isNaN(m),
        secondsError: !(s < 60),
      }
    }
    // Keep input in tenths until the final division, including exact half-tenths.
    value = m * 600 + Math.round(s * 10)
  }
  const invalid = !(value > 0 && value <= Number.MAX_SAFE_INTEGER / 100000)
  if (invalid || distanceError || !metres) return { distanceError, invalid }

  const splitTicks =
    entry.source === "time"
      ? (value * 500) / metres
      : entry.source === "power"
        ? 5000 * Math.cbrt(2.8 / value)
        : value
  const time = entry.source === "time" ? value : (splitTicks * metres) / 500
  const power =
    entry.source === "power" ? value : 2.8 * (5000 / splitTicks) ** 3
  const format = new Intl.NumberFormat(lang, {
    useGrouping: false,
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  }).format
  const small = "< " + format(0.1)
  function clock(total: number): Clock {
    const ticks = Math.round(total)
    return {
      minutes: String(Math.floor(ticks / 600)),
      seconds: ticks === 0 ? small : format((ticks % 600) / 10),
    }
  }
  return {
    distanceError,
    invalid,
    result: {
      metres,
      time: clock(time),
      split: clock(splitTicks),
      power: power < 0.05 ? small : format(power),
    },
  }
}
