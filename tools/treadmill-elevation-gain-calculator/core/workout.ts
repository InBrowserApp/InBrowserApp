import { parseDecimalText } from "@workspace/localized-number"

export const units = ["km/h", "mph", "km", "mi"] as const
export type Interval = {
  unit: (typeof units)[number]
  grade: string
  speed: string
  minutes: string
  distance: string
}
export const example: Interval = {
  unit: "mph",
  grade: "12",
  speed: "3",
  minutes: "30",
  distance: "",
}

export type Field = Exclude<keyof Interval, "unit">

function measure(input: Interval, lang: string) {
  const errors: Partial<Record<Field, "invalidGrade" | "invalidValue">> = {}
  function read(key: Field) {
    const raw = input[key].trim()
    if (!raw) return
    const parsed =
      raw.length <= 24 && !/e/i.test(raw)
        ? parseDecimalText(raw.replace("−", "-"), lang, {
            allowGrouping: false,
          })
        : undefined
    const n = parsed?.kind === "valid" ? Number(parsed.value) : NaN
    if (key === "grade") {
      if (Math.abs(n) <= 100) return n
      errors[key] = "invalidGrade"
    } else {
      if (n > 0 && n <= 10000) return n
      errors[key] = "invalidValue"
    }
    return undefined
  }
  const timed = input.unit === "km/h" || input.unit === "mph"
  const amount = read(timed ? "speed" : "distance")
  const minutes = timed ? read("minutes") : 60
  const grade = read("grade")
  if (!amount || !minutes || grade === undefined) return { errors, timed }
  const meters = input.unit === "km/h" || input.unit === "km" ? 1000 : 1609.344
  const distance = amount * (minutes / 60) * meters
  // Grade is rise over horizontal run. Belt travel is the hypotenuse.
  const slope = Math.max(0, grade) / 100
  return {
    errors,
    timed,
    distance,
    gain: (distance * slope) / Math.hypot(1, slope),
  }
}

export function calculate(workout: Interval[], lang: string) {
  const rows = workout.map((input) => measure(input, lang))
  let distance = 0
  let gain = 0
  for (const row of rows) {
    if (row.gain === undefined) return { rows }
    distance += row.distance
    gain += row.gain
  }
  return { rows, total: { distance, gain } }
}
