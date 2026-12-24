import { parseDecimalText } from "@workspace/localized-number"

export const modes = ["rise", "pitch", "angle", "grade"] as const
export type Mode = (typeof modes)[number]
export type Field = Mode | "run" | "plan"
export const blank = {
  rise: "",
  pitch: "",
  angle: "",
  grade: "",
  run: "",
  plan: "",
}
export const example = { ...blank, rise: "2", run: "4", plan: "80" }

export function calculate(input: typeof blank, mode: Mode, lang: string) {
  const errors: Partial<Record<Field, "positive" | "invalid" | "degrees">> = {}
  function read(key: Field) {
    const raw = input[key].trim()
    if (!raw) return
    const parsed =
      raw.length <= 32 && !/[eE]/.test(raw)
        ? parseDecimalText(raw, lang, { allowGrouping: false })
        : null
    const value = parsed?.kind === "valid" ? Number(parsed.value) : NaN
    const positive = key === "run" || key === "plan"
    if (
      !Number.isFinite(value) ||
      value < 0 ||
      (positive && value === 0) ||
      (key === "angle" && value >= 90)
    ) {
      errors[key] =
        key === "angle" ? "degrees" : positive ? "positive" : "invalid"
      return
    }
    return value || 0
  }
  const known = read(mode)
  const run = read("run")
  const plan = read("plan")
  if (
    known === undefined ||
    (mode === "rise" && !run) ||
    errors.run ||
    errors.plan
  )
    return { errors }
  const slope =
    mode === "rise"
      ? known / run!
      : mode === "pitch"
        ? known / 12
        : mode === "grade"
          ? known / 100
          : Math.tan((known * Math.PI) / 180)
  const factor = Math.hypot(1, slope)
  return {
    errors,
    result: {
      slope,
      pitch: slope * 12,
      angle: mode === "angle" ? known : (Math.atan(slope) * 180) / Math.PI,
      grade: slope * 100,
      factor,
      run,
      rise: run === undefined ? undefined : run * slope,
      length: run === undefined ? undefined : run * factor,
      plan,
      area: plan === undefined ? undefined : plan * factor,
    },
  }
}
