export const blank = { age: "", max: "", rest: "" }
export const sample = { age: "40", max: "180", rest: "60" }
export type Source = "estimate" | "known"
export type Method = "percent" | "reserve"

const digits = "０１２３４５６７８９٠١٢٣٤٥٦٧٨٩۰۱۲۳۴۵۶۷۸۹०१२३४५६७८९๐๑๒๓๔๕๖๗๘๙"

function read(value: string, min: number, max: number, editing: boolean) {
  const text = value
    .trim()
    .replace(/[０-９٠-٩۰-۹०-९๐-๙]/g, (d) => String(digits.indexOf(d) % 10))
  if (!text) return null
  if (!/^\d{1,3}$/.test(text)) return NaN
  const n = Number(text)
  // A partial entry such as 18 in 180 is incomplete until the field loses focus.
  if (
    editing &&
    n < min &&
    (text.length === 1 ||
      (text.length === 2 && n * 10 <= max && n * 10 + 9 >= min))
  )
    return null
  return n >= min && n <= max ? n : NaN
}
export function calculate(
  input: typeof blank,
  source: Source,
  method: Method,
  editing?: keyof typeof blank
) {
  const estimated = source === "estimate"
  const age = estimated ? read(input.age, 18, 100, editing === "age") : null
  const max = estimated
    ? age === null
      ? null
      : 220 - age
    : read(input.max, 60, 250, editing === "max")
  const rest =
    method === "reserve" ? read(input.rest, 20, 200, editing === "rest") : 0
  const errors = {
    age: Number.isNaN(age) ? "ageError" : null,
    max: !estimated && Number.isNaN(max) ? "maxError" : null,
    rest: Number.isNaN(rest)
      ? "restError"
      : max && rest !== null && rest >= max
        ? "order"
        : null,
  } as const
  if (!max || rest === null || errors.rest) return { errors, max, zones: null }

  // Assign exact boundaries to the next zone. Only the last upper bound is inclusive.
  const boundary = (percent: number) =>
    rest + Math.ceil(((max - rest) * percent) / 100)
  const zones = [50, 60, 70, 80, 90].map((percent) => ({
    percent,
    low: boundary(percent),
    high: percent === 90 ? max : boundary(percent + 10) - 1,
  }))
  return { errors, max, zones }
}
