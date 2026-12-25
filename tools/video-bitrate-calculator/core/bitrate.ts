import Decimal from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"

export const times = ["hours", "minutes", "seconds"] as const
export type Mode = "video" | "size"
export const example = {
  hours: "",
  minutes: "10",
  seconds: "",
  audio: "128",
  size: "150",
  video: "1872",
  sizeUnit: "MB",
  rateUnit: "kbps",
}
export const blank = { ...example, minutes: "", audio: "", size: "", video: "" }
type Field = (typeof times)[number] | "audio" | Mode

const D = Decimal.clone({ precision: 100 })

export function calculate(mode: Mode, input: typeof example, lang: string) {
  const invalid = new Set<Field>()
  function read(key: Field) {
    const raw = input[key].trim()
    if (!raw) return
    const parsed = parseDecimalText(raw, lang, { allowGrouping: false })
    if (
      parsed.kind === "valid" &&
      !/[eE]/.test(parsed.value) &&
      raw.length <= 20
    ) {
      const n = new D(parsed.value)
      if (
        n.gte(0) &&
        ((key !== "hours" && key !== "minutes") || n.isInteger()) &&
        ((key !== "size" && key !== "video") || n.gt(0))
      )
        return n.abs()
    }
    invalid.add(key)
    return undefined
  }
  const [hours, minutes, seconds] = times.map(read)
  const duration = new D(hours ?? 0)
    .mul(3600)
    .plus((minutes ?? new D(0)).mul(60))
    .plus(seconds ?? 0)
  const timeError =
    invalid.size > 0 ||
    (duration.isZero() && times.some((k) => input[k].trim()))
  const audio = read("audio")
  const amount = read(mode === "video" ? "size" : "video")
  const errors = { timeError, invalid, budget: false, result: undefined }
  if (timeError || duration.isZero() || !audio || !amount) return errors

  // Decimal MB contain 8000 kilobits. Divide only after reserving the audio bits.
  const audioBits = audio.mul(duration)
  const video =
    mode === "video"
      ? amount
          .mul(input.sizeUnit === "GB" ? 8000000 : 8000)
          .minus(audioBits)
          .div(duration)
          .floor()
      : amount.mul(input.rateUnit === "Mbps" ? 1000 : 1)
  if (video.lt(1) && mode === "video") return { ...errors, budget: true }
  const total = video.plus(audio)
  const size = total.mul(duration).div(8000)
  return {
    ...errors,
    result: { video, size, total, audioSize: audioBits.div(8000) },
  }
}
