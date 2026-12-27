import { parseDecimalText } from "@workspace/localized-number"

export const units = { mm: 1, cm: 10, m: 1000, in: 25.4, ft: 304.8 }
export type Unit = keyof typeof units
export const modes = ["ratio", "grade", "angle", "run", "length"] as const
export type Mode = (typeof modes)[number]
export type Input = {
  rise: string
  value: string
  mode: Mode
  riseUnit: Unit
  valueUnit: Unit
}
export const example: Input = {
  rise: "30",
  riseUnit: "cm",
  mode: "ratio",
  value: "12",
  valueUnit: "m",
}

export function isDistance(mode: Mode) {
  return mode === "run" || mode === "length"
}

function read(raw: string, lang: string) {
  const text = raw.trim().replace(/[０-９．，]/g, (c) => c.normalize("NFKC"))
  if (!text) return
  if (text.length > 24 || /e/i.test(text)) return NaN
  const options = { allowGrouping: false }
  const parsed = parseDecimalText(text, lang, options)
  if (parsed.kind === "valid") return Number(parsed.value)
  if (!text.includes(".") || parseDecimalText(text, lang).kind === "valid")
    return NaN
  const decimal = parseDecimalText(text, "en", options)
  return decimal.kind === "valid" ? Number(decimal.value) : NaN
}

export function calculate(input: Input, lang: string) {
  const { mode } = input
  const rawRise = read(input.rise, lang)
  const rawValue = read(input.value, lang)
  const errors: {
    rise?: "positive"
    value?: "positive" | "angleError" | "lengthError"
  } = {}
  if (rawRise !== undefined && !(rawRise > 0)) errors.rise = "positive"
  if (rawValue !== undefined) {
    if (mode === "angle" && !(rawValue > 0 && rawValue < 90))
      errors.value = "angleError"
    else if (!(rawValue > 0)) errors.value = "positive"
  }
  // Keep distances in millimeters until display.
  const rise = rawRise && rawRise * units[input.riseUnit]
  const value =
    rawValue && rawValue * (isDistance(mode) ? units[input.valueUnit] : 1)
  const state = { errors, rise, value, result: undefined }
  if (!rise || !value || errors.rise || errors.value) return state
  let run: number
  switch (mode) {
    case "ratio":
      run = rise * value
      break
    case "grade":
      run = (100 * rise) / value
      break
    case "angle":
      run = rise / Math.tan((value * Math.PI) / 180)
      break
    case "run":
      run = value
      break
    case "length":
      if (value - rise <= 2 * Number.EPSILON * rise) {
        errors.value = "lengthError"
        return state
      }
      run = Math.sqrt((value - rise) * (value + rise))
  }
  return {
    ...state,
    result: {
      rise,
      run,
      length: Math.hypot(rise, run),
      ratio: run / rise,
      grade: (100 * rise) / run,
      angle: (Math.atan2(rise, run) * 180) / Math.PI,
    },
  }
}
