import { parseDecimalText } from "@workspace/localized-number"

export const example = { rise: "280", run: "420", count: "16" }
export const units = { mm: 1, cm: 10, m: 1000, in: 25.4, ft: 304.8 }
export type Unit = keyof typeof units

export function calculate(
  input: typeof example,
  lang: string,
  unit: Unit,
  enteredIn: Record<"rise" | "run", Unit>
) {
  const errors: Partial<
    Record<keyof typeof example, "invalidCount" | "invalidLength">
  > = {}
  function read(key: keyof typeof example) {
    const raw = input[key].trim()
    if (!raw) return
    const parsed =
      raw.length <= 32 && !/[eE]/.test(raw)
        ? parseDecimalText(raw, lang, { allowGrouping: false })
        : null
    const value = parsed?.kind === "valid" ? Number(parsed.value) : NaN
    if (key === "count") {
      if (Number.isInteger(value) && value >= 2 && value <= 100) return value
      errors.count = "invalidCount"
    } else {
      if (value > 0) return value * (units[enteredIn[key]] / units[unit])
      errors[key] = "invalidLength"
    }
    return undefined
  }
  const rise = read("rise")
  const run = read("run")
  const count = read("count")
  if (!rise || !run || !count) return { errors, rise, run }
  const height = rise / count
  const treads = count - 1
  const going = run / treads
  const pitch = (Math.atan2(height, going) * 180) / Math.PI
  return {
    errors,
    rise,
    run,
    result: { height, going, treads, pitch, stride: 2 * height + going },
  }
}
