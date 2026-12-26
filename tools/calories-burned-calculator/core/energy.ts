import { readMeasurement, type WeightUnit } from "@workspace/body-measurements"

// 2024 Adult Compendium (ages 19–59). Codes identify the exact activity and effort.
export const activities = {
  slow: 2.8, // 17152
  walk: 3.8, // 17190
  brisk: 4.8, // 17200
  hike: 6, // 17080
  jog: 7.5, // 12020
  run: 8.5, // 12030
  runTen: 9.3, // 12050
  cycle: 4, // 01010
  bike: 8, // 01030
  swim: 5.8, // 18240
  fastSwim: 9.8, // 18230
  lift: 3.5, // 02054
  elliptical: 5, // 02048
  yoga: 2.3, // 02150
  soccer: 7, // 15610
  basketball: 8, // 15040
  custom: null,
}
export type Activity = keyof typeof activities
export type Session = {
  activity: Activity
  weight: string
  unit: WeightUnit
  duration: string
  custom: string
}
type Field = "weight" | "duration" | "custom"
const speeds: Partial<Record<Activity, [number, number]>> = {
  slow: [2, 2.4],
  walk: [2.8, 3.4],
  brisk: [3.5, 3.9],
  run: [5, 5.2],
  runTen: [6, 6.3],
  cycle: [0, 10],
  bike: [12, 13.9],
}

export function speed(activity: Activity, lang: string) {
  const range = speeds[activity]
  if (!range) return
  const [min, max] = range
  function band(factor: number) {
    const number = (n: number) =>
      (n * factor).toLocaleString(lang, { maximumFractionDigits: 1 })
    return (min ? number(min) + "–" : "< ") + number(max)
  }
  return band(1.609344) + " km/h · " + band(1) + " mph"
}

const kgPerLb = "0.45359237"

export function estimate(input: Session, lang: string, unit: WeightUnit) {
  const errors: Partial<Record<Field, "invalid" | "positive" | "metRange">> = {}
  function read(key: Field) {
    const text = input[key]
    const value = readMeasurement(text, lang === "th" ? "th-u-nu-thai" : lang)
    if (!value) return
    if (!value.isFinite() || value.precision() > 8) errors[key] = "invalid"
    else if (key === "custom" && value.lt(1)) errors[key] = "metRange"
    else if (value.lte(0)) errors[key] = "positive"
    else return value
    return undefined
  }
  const weight = read("weight"),
    minutes = read("duration")
  const intensity = activities[input.activity] ?? read("custom")
  const kg = weight?.times(input.unit === "kg" ? 1 : kgPerLb)
  // Keep the original weight until the user edits the converted field.
  const displayed =
    kg && unit !== input.unit
      ? kg
          .div(unit === "kg" ? 1 : kgPerLb)
          .toNumber()
          .toLocaleString(lang, {
            useGrouping: false,
            maximumSignificantDigits: 8,
          })
      : input.weight
  const data = { errors, displayed }
  if (!kg || !minutes || !intensity) return { ...data, result: undefined }
  const rest = kg.times(minutes).times("0.0175")
  const total = rest.times(intensity)
  const active = total.minus(rest)
  const show = (n: typeof rest) =>
    n.gt(0) && n.lt("0.1")
      ? "< " + (0.1).toLocaleString(lang)
      : n
          .toDecimalPlaces(1)
          .toNumber()
          .toLocaleString(lang, { maximumFractionDigits: 1 })
  return {
    ...data,
    result: {
      activePercent: active.div(total).times(100).toNumber(),
      total: show(total),
      rest: show(rest),
      active: show(active),
    },
  }
}
