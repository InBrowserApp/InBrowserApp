import { Decimal } from "decimal.js"

export type Duration = { hours: string; minutes: string; seconds: string }

function digits(text: string) {
  return text
    .trim()
    .replace(/[\u2066\u2069]/g, "")
    .replace(/[０-９．，：]/g, (ch) => ch.normalize("NFKC"))
    .replace(/[٠-٩۰-۹๐-๙]/g, (ch) => String(ch.charCodeAt(0) % 16))
    .replace(/[०-९]/g, (ch) => String(ch.charCodeAt(0) - 0x966))
}

export function timestamp(text: string): Duration | null {
  const match = /^(?:(\d+):([0-5]?\d)|(\d+)):([0-5]?\d)$/.exec(digits(text))
  if (!match) return null
  const [, hours = "0", minutes, totalMinutes, seconds] = match
  return { hours, minutes: minutes ?? totalMinutes!, seconds: seconds! }
}

export const units = ["hours", "minutes", "seconds"] as const
const factors = { hours: 3600, minutes: 60, seconds: 1 }

export function readDuration(fields: Duration) {
  let total = 0
  const invalid: (keyof Duration)[] = []
  for (const unit of units) {
    const value = digits(fields[unit])
    if (!/^\d*$/.test(value)) invalid.push(unit)
    total += Number(value) * factors[unit]
  }
  if (invalid.length) return { duration: null, invalid }
  if (!Number.isSafeInteger(total) || total === 0) {
    return {
      duration: null,
      invalid: units.filter((unit) => fields[unit].trim()),
    }
  }
  return { duration: total, invalid }
}

export function readSpeed(text: string) {
  // Playback rates have a decimal separator but no thousands separators.
  const value = digits(text).replace(/[,٫]/, ".")
  if (!/^(?:\d+(?:\.\d*)?|\.\d+)$/.test(value)) return null
  const rate = new Decimal(value)
  return rate.gt(0) ? rate : null
}

export function playbackTime(duration: number, speed: Decimal) {
  const seconds = new Decimal(duration).div(speed).round().toNumber()
  return Number.isSafeInteger(seconds) ? seconds : null
}

export function clock(seconds: number) {
  return [
    Math.floor(seconds / 3600),
    String(Math.floor(seconds / 60) % 60).padStart(2, "0"),
    String(seconds % 60).padStart(2, "0"),
  ].join(":")
}
