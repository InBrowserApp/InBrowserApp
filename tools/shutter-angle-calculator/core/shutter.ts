import { Decimal } from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"

const D = Decimal.clone({ precision: 48 })
export const rates = [
  "23.976",
  "24",
  "25",
  "29.97",
  "30",
  "48",
  "50",
  "59.94",
  "60",
  "100",
  "120",
  "240",
] as const
export const fractional: Partial<Record<string, number>> = {
  "23.976": 24000,
  "29.97": 30000,
  "59.94": 60000,
}
export type Settings = {
  rate: (typeof rates)[number] | "custom"
  custom: string
  mode: "angle" | "speed"
  angle: string
  speed: string
}
export const initial: Settings = {
  rate: "24",
  custom: "",
  mode: "angle",
  angle: "180",
  speed: "",
}

function read(raw: string, lang: string) {
  if (raw.length > 20 || /e/i.test(raw)) return
  const parsed = parseDecimalText(raw, lang, { allowGrouping: false })
  if (parsed.kind !== "valid") return
  const value = new D(parsed.value)
  return value.gt(0) ? value : undefined
}

export function calculate(input: Settings, lang: string) {
  const { rate, custom } = input
  const ntsc = fractional[rate]
  const fps = rate === "custom" ? read(custom, lang) : new D(ntsc ?? rate)
  if (!fps || fps.lt(1) || fps.gt(100000))
    return {
      result: undefined,
      speeds: [],
      error: custom.trim() ? "rateError" : "empty",
    } as const
  const scale = ntsc ? 1001 : 1
  const min = fps.div(scale).ceil().toNumber()
  const choices =
    min > 240
      ? [min, min * 2, min * 4, min * 8]
      : [48, 50, 60, 96, 100, 120, 200, 240, 480, 960, 1920]
  const speeds = choices
    .filter((n) => n >= min)
    .slice(0, 4)
    .map((n) => "1/" + n)
  return { speeds, ...convert(input, lang, fps, scale) }
}

function convert(input: Settings, lang: string, fps: Decimal, scale: number) {
  const { mode, rate, custom } = input
  const value = input[mode].trim()
  if (!value) return { error: "empty" } as const
  let angle: Decimal
  if (mode === "angle") {
    const degrees = read(value, lang)
    if (!degrees || degrees.gt(360)) return { error: "angleError" } as const
    angle = degrees
  } else {
    const parts = value.split(/[/／⁄∕]/u, 3)
    const top = read(parts[0]!, lang)
    const bottom = parts.length === 1 ? new D(1) : read(parts[1]!, lang)
    if (parts.length > 2 || !top || !bottom)
      return { error: "speedError" } as const
    // Compare the two intervals before division so a full frame stays valid.
    const open = top.mul(fps)
    const frame = bottom.mul(scale)
    if (open.gt(frame)) return { error: "long" } as const
    angle = open.mul(360).div(frame)
  }
  const formatter = new Intl.NumberFormat(lang, {
    maximumSignificantDigits: 8,
    useGrouping: false,
  })
  function format(n: Decimal, reciprocal = false) {
    const rounded = n.toSignificantDigits(8)
    return (
      (rounded.eq(n.toSignificantDigits(36)) ? "" : "≈ ") +
      (reciprocal ? "1/" : "") +
      formatter.format(rounded.toNumber())
    )
  }
  function settingsAt(n: Decimal, d: number) {
    const ticks = n.mul(360)
    const exposed = angle.mul(d)
    return {
      speed: format(ticks.div(exposed), true) + " s",
      time: format(exposed.mul(1000).div(ticks)) + " ms",
    }
  }
  return {
    result: {
      ...settingsAt(fps, scale),
      duration: format(new D(scale).mul(1000).div(fps)) + " ms",
      angle: format(angle) + "°",
      degrees: angle.toNumber(),
      fps:
        scale === 1001
          ? fps.toString() + "/1001"
          : rate === "custom"
            ? custom.trim()
            : rate,
      comparison: [24, 25, 30, 50, 60, 120]
        .filter((n) => !fps.eq(n * scale))
        .map((n) => ({ rate: n, ...settingsAt(new D(n), 1) })),
    },
  }
}
