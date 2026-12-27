import { parseDecimalText } from "@workspace/localized-number"

export type Time = { minutes: string; seconds: string }

export function readTime({ minutes, seconds }: Time, lang: string) {
  if (!minutes.trim() && !seconds.trim()) return { ticks: null }
  function read(raw: string, pattern: RegExp) {
    const parsed = parseDecimalText(
      raw.trim().replace(/[０-９．，]/g, (c) => c.normalize("NFKC")) || "0",
      lang,
      { allowGrouping: false }
    )
    return parsed.kind === "valid" && pattern.test(parsed.value)
      ? Number(parsed.value)
      : NaN
  }
  const m = read(minutes, /^\d+$/)
  const s = read(seconds, /^\d+(?:\.\d{0,2})?$/)
  const zero = m === 0 && s === 0
  const invalid = { minutes: zero || !(m <= 999), seconds: zero || !(s < 60) }
  if (invalid.minutes || invalid.seconds) return { ticks: NaN, invalid }
  return { ticks: m * 6000 + Math.round(s * 100) }
}

// All clock values are in hundredths. Round only at the requested distance.
export function calculate(long: number, short: number) {
  if (long <= 2 * short) return null
  const delta = long - short
  return {
    speed: 20000 / delta,
    pace: Math.round(delta / 2),
    targets: [25, 50, 200, 400].map((distance) => ({
      distance,
      ticks: Math.round((delta * distance) / 200),
    })),
  }
}

export function clockFormatter(lang: string) {
  const seconds = new Intl.NumberFormat(lang, {
    minimumIntegerDigits: 2,
    maximumFractionDigits: 2,
    numberingSystem: "latn",
  }).format
  return (ticks: number) => {
    if (!ticks) return "< 0:" + seconds(0.01)
    return Math.floor(ticks / 6000) + ":" + seconds((ticks % 6000) / 100)
  }
}
