import { parseDecimalText } from "@workspace/localized-number"

export const rad = Math.PI / 180
export const presets = { corner: [90, 135, 225, 270], spring: [38, 45, 52] }
export type Field = "corner" | "spring" | "projection" | "drop"
export type Input = Record<Field, string> & { measure: boolean }

export function degrees(value: number, fmt: (n: number) => string) {
  if (value > 0 && value < 0.01) return "<" + fmt(0.01) + "°"
  if (value > 89.99 && value < 90) return ">" + fmt(89.99) + "°"
  return fmt(value) + "°"
}

export function calculate(input: Input, lang: string) {
  const errors: Partial<
    Record<Field, "missing" | "badCorner" | "badSpring" | "badLength">
  > = {}
  function read(key: Field) {
    const angle = key === "corner" || key === "spring"
    const raw = input[key]
      .trim()
      .replace(/[０-９．，]/g, (c) => c.normalize("NFKC"))
    const parsed = parseDecimalText(angle ? raw.replace(/°$/, "") : raw, lang, {
      allowGrouping: false,
    })
    if (parsed.kind === "valid") {
      const value = Number(parsed.value)
      if (value > 0) {
        if (angle && /^\d{1,3}(?:\.\d{0,2})?$/.test(parsed.value)) {
          if (key === "corner" ? value < 360 && value !== 180 : value < 90)
            return value
        }
        if (
          !angle &&
          /^\d{1,4}(?:\.\d{0,3})?$/.test(parsed.value) &&
          value <= 9999
        )
          return value
      }
    }
    errors[key] = !raw
      ? "missing"
      : key === "corner"
        ? "badCorner"
        : key === "spring"
          ? "badSpring"
          : "badLength"
    return 0
  }
  const corner = read("corner")
  const spring = input.measure
    ? Math.atan2(read("projection"), read("drop")) / rad
    : read("spring")
  if (Object.keys(errors).length) return { errors }

  // With the crown nested, a square cut is zero and the two ends share the turn.
  // Subtract in hundredths so mirrored corners round identically at half steps.
  const nested = Math.abs(18000 - Math.round(corner * 100)) / 200
  const turn = nested * rad
  const tilt = spring * rad
  // Rotating the cut plane into the flat stock frame splits its transverse
  // component into horizontal (table rotation) and vertical (blade tilt).
  const miter =
    Math.atan2(Math.sin(turn) * Math.sin(tilt), Math.cos(turn)) / rad
  const bevel = Math.asin(Math.sin(turn) * Math.cos(tilt)) / rad
  return {
    errors,
    result: { corner, spring, nested, miter, bevel, inside: corner < 180 },
  }
}
export type Settings = NonNullable<ReturnType<typeof calculate>["result"]>
