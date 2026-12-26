import Decimal from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"

export const example = {
  distance: "10",
  gain: "600",
  breaks: "30",
  start: "08:00",
}
export type Field = Exclude<keyof typeof example, "start">
export const units = {
  distance: { km: 1, mi: 1.609344 },
  gain: { m: 1, ft: 0.3048 },
}
export type Units = { [K in keyof typeof units]: keyof (typeof units)[K] }
export const metric: Units = { distance: "km", gain: "m" }

export function calculate(input: typeof example, u: Units, lang: string) {
  const errors: Partial<
    Record<Field, "number" | "positive" | "nonnegative" | "whole" | "large">
  > = {}
  function read(key: Field) {
    const parsed = parseDecimalText(
      input[key].replace(/[０-９．，]/g, (c) => c.normalize("NFKC")),
      lang === "th" ? "th-u-nu-thai" : lang,
      { allowGrouping: false }
    )
    if (parsed.kind === "empty")
      return key === "breaks" ? new Decimal(0) : undefined
    if (parsed.kind !== "valid" || /e/i.test(parsed.value))
      errors[key] = "number"
    else {
      const n = new Decimal(parsed.value)
      if (key === "distance" && n.lte(0)) errors[key] = "positive"
      else if (key === "breaks" && (!n.isInteger() || n.lt(0)))
        errors[key] = "whole"
      else if (n.lt(0)) errors[key] = "nonnegative"
      else return n.abs()
    }
    return undefined
  }
  const distance = read("distance"),
    gain = read("gain"),
    rest = read("breaks")
  if (!distance || !gain || !rest) return { errors }
  const flat = distance.times(units.distance[u.distance]).times(12)
  const climb = gain.times(units.gain[u.gain]).div(10)
  const moving = flat.plus(climb).ceil().toNumber()
  const total = moving + rest.toNumber()
  if (!Number.isSafeInteger(total + 1440)) {
    errors[rest.gt(moving) ? "breaks" : flat.gt(climb) ? "distance" : "gain"] =
      "large"
    return { errors }
  }
  const end =
    Number(input.start.slice(0, 2)) * 60 +
    Number(input.start.slice(3, 5)) +
    total
  const pad = (n: number) => String(n).padStart(2, "0")
  const finish = input.start
    ? {
        clock: pad(Math.floor(end / 60) % 24) + ":" + pad(end % 60),
        days: Math.floor(end / 1440),
      }
    : undefined
  return {
    errors,
    result: {
      total,
      moving,
      flat: flat.toNumber(),
      climb: climb.toNumber(),
      rest: rest.toNumber(),
      finish,
    },
  }
}
