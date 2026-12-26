import { parseDecimalText } from "@workspace/localized-number"
import Decimal from "decimal.js"

const D = Decimal.clone({ precision: 50 })
export const sports = ["swim", "bike", "run"] as const
const stages = ["swim", "t1", "bike", "t2", "run"] as const
export const units = {
  swimPace: ["/ 100 m", "/ 100 yd"],
  bikeSpeed: ["km/h", "mph"],
  runPace: ["/ km", "/ mi"],
} as const
export type Rate = keyof typeof units
export type Choices = Record<Rate, number>
type Sport = (typeof sports)[number]
export type Field = (typeof stages)[number] | Rate
export type Values = Record<Field, string>
type Issue = "distanceError" | "speedError" | "paceError" | "transitionError"
export const courses = {
  sprint: [750, 20, 5],
  standard: [1500, 40, 10],
  middle: [1900, 90, 21.1],
  full: [3800, 180, 42.2],
} as const
export type Course = keyof typeof courses
export function distances(course: Course, lang: string) {
  const [swim, bike, run] = courses[course]
  return {
    swim: String(swim),
    bike: String(bike),
    run: run.toLocaleString(lang, { useGrouping: false }),
  }
}

function clock(seconds: number) {
  const pad = (n: number) => String(n).padStart(2, "0")
  return [
    Math.floor(seconds / 3600),
    pad(Math.floor(seconds / 60) % 60),
    pad(seconds % 60),
  ].join(":")
}

export function calculate(
  input: Values,
  choices: Choices,
  lang: string,
  editing?: Field
) {
  const errors: Partial<Record<Field, Issue>> = {}
  function text(key: Field) {
    if (input[key].length > 32) return null
    return input[key]
      .trim()
      .replace(/[０-９．，：]/g, (c) => c.normalize("NFKC"))
      .replace(/[٠-٩۰-۹०-९๐-๙]/g, (d) =>
        String("٠١٢٣٤٥٦٧٨٩۰۱۲۳۴۵۶۷۸۹०१२३४५६७८९๐๑๒๓๔๕๖๗๘๙".indexOf(d) % 10)
      )
  }
  function number(key: Sport | "bikeSpeed") {
    const raw = text(key)
    if (raw === "") return null
    const parsed =
      raw && !/e/i.test(raw)
        ? parseDecimalText(raw, lang, { allowGrouping: false })
        : null
    const n =
      parsed?.kind === "valid" && !/\.\d{5}/.test(parsed.value)
        ? new D(parsed.value)
        : null
    const speed = key === "bikeSpeed"
    if (n && n.gte(speed ? 0.1 : 0.0001) && n.lte(speed ? 200 : 10000)) return n
    errors[key] = speed ? "speedError" : "distanceError"
    return null
  }
  function duration(key: "swimPace" | "runPace" | "t1" | "t2") {
    const raw = text(key)
    if (raw === "") return null
    const transition = key === "t1" || key === "t2"
    if (raw && editing === key && /^\d{1,2}(?::[0-5]?)?$/.test(raw)) return null
    const match = raw && /^(\d{1,2}):([0-5]\d)$/.exec(raw)
    if (match) {
      const seconds = Number(match[1]) * 60 + Number(match[2])
      if (transition || seconds > 0) return seconds
    }
    errors[key] = transition ? "transitionError" : "paceError"
    return null
  }
  const swim = number("swim"),
    bike = number("bike"),
    run = number("run"),
    speed = number("bikeSpeed")
  const pace = duration("swimPace"),
    stride = duration("runPace"),
    t1 = duration("t1"),
    t2 = duration("t2")
  if (
    !swim ||
    !bike ||
    !run ||
    !speed ||
    !pace ||
    !stride ||
    t1 === null ||
    t2 === null
  )
    return { errors, rows: null }
  const mile = 1.609344
  // Accumulate fractions before division, including when two splits sum to a half second.
  const times: [Decimal, Decimal][] = [
    [swim.times(pace), new D(choices.swimPace ? 91.44 : 100)],
    [new D(t1), new D(1)],
    [bike.times(3600), speed.times(choices.bikeSpeed ? mile : 1)],
    [new D(t2), new D(1)],
    [run.times(stride), new D(choices.runPace ? mile : 1)],
  ]
  let numerator = new D(0),
    denominator = new D(1)
  const rows = stages.map((stage, i) => {
    const [n, d] = times[i]!
    numerator = numerator.times(d).plus(n.times(denominator))
    denominator = denominator.times(d)
    return {
      stage,
      split: clock(n.div(d).round().toNumber()),
      elapsed: clock(numerator.div(denominator).round().toNumber()),
    }
  })
  return { errors, rows }
}
