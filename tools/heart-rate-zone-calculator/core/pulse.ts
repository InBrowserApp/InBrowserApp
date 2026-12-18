import { normalizeDigits } from "@workspace/ui/lib/file-size-input"

export const blank = { age: "", max: "", rest: "" }
export const sample = { age: "40", max: "180", rest: "60" }
export type Source = "estimate" | "known"
export type Method = "percent" | "reserve"

function read(raw: string, min: number, max: number) {
  const text = raw.trim()
  if (!text) return null
  if (!/^[0-9０-９٠-٩۰-۹०-९๐-๙]{1,3}$/.test(text)) return NaN
  const n = Number(
    normalizeDigits(text).replace(/[०-९๐-๙]/g, (c) =>
      String(c.charCodeAt(0) - (c >= "๐" ? 0xe50 : 0x966))
    )
  )
  return n >= min && n <= max ? n : NaN
}
export function calculate(input: typeof blank, source: Source, method: Method) {
  const estimated = source === "estimate"
  const age = estimated ? read(input.age, 18, 100) : null
  const max = estimated
    ? age === null
      ? null
      : 220 - age
    : read(input.max, 60, 250)
  const rest = method === "reserve" ? read(input.rest, 20, 200) : 0
  const errors = {
    age: Number.isNaN(age) ? "ageError" : null,
    max: !estimated && Number.isNaN(max) ? "maxError" : null,
    rest: Number.isNaN(rest)
      ? "restError"
      : max && rest !== null && rest >= max
        ? "order"
        : null,
  } as const
  if (!max || rest === null || Number.isNaN(rest) || rest >= max)
    return { errors, max, zones: null }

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
