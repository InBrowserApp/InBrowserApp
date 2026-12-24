/// <reference lib="es2023.intl" />
import Decimal from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"

export const modes = ["interval", "clip", "duration"] as const
export type Mode = (typeof modes)[number]
export type Field = Mode | "fps" | "size"
export const example = {
  duration: "60",
  clip: "30",
  interval: "5",
  fps: "24",
  size: "4",
}
export const blank = { duration: "", clip: "", interval: "", fps: "", size: "" }
const D = Decimal.clone({ precision: 128 })

export function calculate(input: typeof example, mode: Mode, lang: string) {
  const errors: Partial<Record<Field, true>> = {}
  function read(key: Field) {
    if (mode === key) return
    const raw = input[key].trim()
    if (!raw) return
    const parsed =
      raw.length <= (key === "interval" ? 100 : 16) && !/[eE]/.test(raw)
        ? parseDecimalText(raw, /^\d*\.\d+$/.test(raw) ? "en" : lang, {
            allowGrouping: false,
          })
        : null
    const value = parsed?.kind === "valid" ? new D(parsed.value) : null
    if (value?.gt(0)) return value
    errors[key] = true
    return undefined
  }
  const fps = read("fps"),
    seconds = read("duration")?.times(60),
    clip = read("clip"),
    interval = read("interval"),
    size = read("size")
  if (!fps) return { errors }
  // Frame starts at 0, interval, ... strictly before the window ends.
  const photos = clip
    ? clip.mul(fps).ceil()
    : seconds && interval
      ? seconds.div(interval).ceil()
      : undefined
  if (!photos) return { errors }
  // Round suggestions up so re-entering one cannot add a shot. Keep more
  // significant digits than the frame count so the last shot still fits.
  const step =
    interval ??
    seconds?.div(photos).toSD(Math.max(7, photos.e + 2), D.ROUND_CEIL)
  if (!step) return { errors }
  return {
    errors,
    result: {
      photos,
      interval: step,
      clip: photos.div(fps),
      duration: seconds ?? photos.mul(step),
      last: photos.minus(1).mul(step),
      fps,
      storage: size?.mul(photos),
    },
  }
}

export function formatPlan(
  result: NonNullable<ReturnType<typeof calculate>["result"]>,
  lang: string
) {
  function number(n: Decimal, options: Intl.NumberFormatOptions = {}) {
    return new Intl.NumberFormat(lang, options).format(
      n.toFixed() as `${number}`
    )
  }
  function time(n: Decimal) {
    if (n.lt(1))
      return number(n, {
        style: "unit",
        unit: "second",
        maximumSignificantDigits: 5,
      })
    const value = n.toDecimalPlaces(3)
    const parts = []
    for (const [unit, amount] of [
      ["hour", value.divToInt(3600)],
      ["minute", value.mod(3600).divToInt(60)],
      ["second", value.mod(60)],
    ] as const) {
      if (!amount.isZero()) parts.push(number(amount, { style: "unit", unit }))
    }
    return parts.join(" ")
  }
  const mb = result.storage
  return {
    interval: number(result.interval, {
      style: "unit",
      unit: "second",
      maximumFractionDigits: 100,
      useGrouping: false,
    }),
    clip: time(result.clip),
    duration: time(result.duration),
    photos: number(result.photos),
    last: time(result.last),
    fps: number(result.fps, { maximumSignificantDigits: 16 }) + " fps",
    storage:
      mb &&
      number(mb.gte(1000) ? mb.div(1000) : mb, {
        maximumSignificantDigits: 6,
      }) + (mb.gte(1000) ? " GB" : " MB"),
  }
}
