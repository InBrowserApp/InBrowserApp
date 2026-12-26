import { parseDecimalText } from "@workspace/localized-number"

export type Inputs = Record<
  "scope" | "eyepiece" | "factor" | "aperture" | "apparent",
  string
>

export function calculate(inputs: Inputs, lang: string) {
  const errors: Partial<Record<keyof Inputs, "angle" | "invalid">> = {}
  function read(key: keyof Inputs) {
    const parsed = parseDecimalText(inputs[key], lang)
    if (parsed.kind === "empty") return key === "factor" ? 1 : undefined
    if (
      parsed.kind === "valid" &&
      parsed.value.length <= 48 &&
      !/[Ee]/.test(parsed.value)
    ) {
      const n = Number(parsed.value)
      if (n > 0 && (key !== "apparent" || n < 180)) return n
    }
    errors[key] = key === "apparent" ? "angle" : "invalid"
    return undefined
  }
  const scope = read("scope"),
    eyepiece = read("eyepiece"),
    factor = read("factor")
  const aperture = read("aperture"),
    apparent = read("apparent")
  if (!scope || !eyepiece || !factor) return { errors }
  const power = (scope * factor) / eyepiece
  return {
    errors,
    result: {
      power,
      pupil: aperture && aperture / power,
      field: apparent && apparent / power,
    },
  }
}
