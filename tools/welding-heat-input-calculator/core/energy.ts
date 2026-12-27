import Decimal from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"

const D = Decimal.clone({ precision: 44 })
const speeds = { "mm/min": 1, "cm/min": 10, "in/min": 25.4, "mm/s": 60 }
const lengths = { mm: 1, cm: 10, in: 25.4 }
export const units = {
  voltage: "V",
  current: "A",
  speed: speeds,
  length: lengths,
  time: "s",
  efficiency: "%",
}
export type Field = keyof typeof units
export type Values = Record<Field, string>
export type Options = {
  timed: boolean
  speed: keyof typeof speeds
  length: keyof typeof lengths
}

export function calculate(input: Values, options: Options, lang: string) {
  const errors: Partial<Record<Field, "positive" | "percent">> = {}
  function read(k: Field) {
    const raw = input[k]
      .trim()
      .replace(/[０-９．，]/g, (c) => c.normalize("NFKC"))
    if (!raw) return
    if (raw.length <= 24 && !/e/i.test(raw)) {
      const parsed = parseDecimalText(
        lang === "ar" ? raw.replace(".", "٫") : raw,
        lang,
        { allowGrouping: false }
      )
      if (parsed.kind === "valid") {
        const n = new D(parsed.value)
        if (n.gt(0) && (k !== "efficiency" || n.lte(100))) return n
      }
    }
    errors[k] = k === "efficiency" ? "percent" : "positive"
    return
  }
  const voltage = read("voltage")
  const current = read("current")
  const efficiency = read("efficiency")
  let speed
  if (options.timed) {
    const length = read("length")
    const time = read("time")
    if (length && time)
      speed = length.times(lengths[options.length]).times(60).div(time)
  } else {
    speed = read("speed")?.times(speeds[options.speed])
  }
  if (!voltage || !current || !efficiency || !speed) return { errors }
  const power = voltage.times(current).div(1000)
  const arc = power.times(60).div(speed)
  return {
    errors,
    result: { speed, power, arc, net: arc.times(efficiency).div(100) },
  }
}
