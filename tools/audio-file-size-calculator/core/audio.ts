import Decimal from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"

const D = Decimal.clone({ precision: 100 })
export const times = ["hours", "minutes", "seconds"] as const
export const units = { MB: 1e6, GB: 1e9, MiB: 2 ** 20, GiB: 2 ** 30 }
export const rates = [
  8000, 11025, 12000, 16000, 22050, 24000, 32000, 44100, 48000, 88200, 96000,
  176400, 192000, 352800, 384000,
]
export const depths = [8, 16, 24, 32, 64]
export type Mode = "size" | "time"
export const emptyFields = {
  hours: "",
  minutes: "",
  seconds: "",
  capacity: "",
  channels: "",
  bitrate: "",
}
export const sample = {
  ...emptyFields,
  hours: "1",
  capacity: "1",
  bitrate: "128",
  channels: "2",
  rate: 48000,
  depth: 24,
  unit: "GB" as keyof typeof units,
  pcm: true,
}
type Field = keyof typeof emptyFields

export function calculate(input: typeof sample, mode: Mode, lang: string) {
  const errors: Partial<Record<Field, "positive" | "integer" | "timeError">> =
    {}
  function read(key: Field) {
    const text = input[key].trim()
    if (!text) return
    const parsed =
      text.length > 20 || /e/i.test(text) ? null : parseDecimalText(text, lang)
    const n = parsed?.kind === "valid" ? new D(parsed.value) : null
    if (key === "channels") {
      if (n?.gt(0) && n.isInteger()) return n
      errors[key] = "integer"
    } else if (key === "bitrate" || key === "capacity") {
      if (n?.gt(0)) return n
      errors[key] = "positive"
    } else {
      if (n?.gte(0) && (key === "seconds" || n.isInteger())) return n.abs()
      errors[key] = "timeError"
    }
    return undefined
  }
  function duration() {
    const filled = times.filter((k) => input[k].trim())
    if (!filled.length) return
    const seconds = new D(read("hours") ?? 0)
      .times(60)
      .plus(read("minutes") ?? 0)
      .times(60)
      .plus(read("seconds") ?? 0)
    if (seconds.isZero() && !times.some((k) => errors[k])) {
      for (const key of filled) errors[key] = "timeError"
    }
    return seconds
  }
  const amount = mode === "size" ? duration() : read("capacity")
  const rate = input.pcm
    ? read("channels")?.times(input.rate).times(input.depth)
    : read("bitrate")?.times(1000)
  const timeError = times.some((k) => errors[k])
  if (!rate || !amount || Object.keys(errors).length)
    return { errors, timeError }
  function format(n: Decimal, unit: string) {
    return (
      n.toNumber().toLocaleString(lang, {
        maximumSignificantDigits: 8,
        notation: n.e < -5 || n.e >= 12 ? "scientific" : "standard",
      }) +
      " " +
      unit
    )
  }
  const bytesPerSecond = rate.div(8)
  const bitrate = format(rate.div(1000), "kbps")
  const minute = format(bytesPerSecond.times(60).div(units.MB), "MB")
  if (mode === "time") {
    const seconds = amount.times(units[input.unit]).div(bytesPerSecond).floor()
    const clock = [
      seconds.div(3600).floor(),
      seconds.div(60).floor().mod(60),
      seconds.mod(60),
    ]
      .map((n) => n.toFixed(0).padStart(2, "0"))
      .join(":")
    return { errors, timeError, result: { main: clock, bitrate, minute } }
  }
  const bytes = amount.times(bytesPerSecond)
  const decimal = bytes.gte(units.GB) ? "GB" : "MB"
  const binary = bytes.gte(units.GiB) ? "GiB" : "MiB"
  return {
    errors,
    timeError,
    result: {
      main: format(bytes.div(units[decimal]), decimal),
      binary: format(bytes.div(units[binary]), binary),
      bitrate,
      minute,
    },
  }
}
