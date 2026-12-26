import { parseDecimalText } from "@workspace/localized-number"

export type Unit = "mm" | "in"
export type Field = "thickness" | "radius" | "angle" | "factor" | "a" | "b"
export type Inputs = Record<Field, { text: string; unit: Unit }>

export function example(lang: string): Inputs {
  const mm = (text: string) => ({ text, unit: "mm" as const })
  return {
    thickness: mm("2"),
    radius: mm("3"),
    angle: mm("90"),
    factor: mm(new Intl.NumberFormat(lang).format(0.4)),
    a: mm("50"),
    b: mm("30"),
  }
}

export function calculate(inputs: Inputs, unit: Unit, lang: string) {
  const errors: Partial<
    Record<
      Field,
      "positive" | "nonnegative" | "angleError" | "factorError" | "short"
    >
  > = {}
  const display = {} as Record<Field, string>
  const format = new Intl.NumberFormat(lang, {
    useGrouping: false,
    maximumSignificantDigits: 6,
  })
  // Keep the original measurement when showing another unit. Rounded inch
  // values must not make a leg exactly at the tangent point too short.
  function read(key: Field) {
    const { text, unit: source } = inputs[key]
    display[key] = text
    const raw = text.trim().replace(/[０-９．，]/g, (c) => c.normalize("NFKC"))
    const parsed = parseDecimalText(raw, lang, { allowGrouping: false })
    const n =
      parsed.kind === "valid" && !/e/i.test(raw) ? Number(parsed.value) : NaN
    if (key === "angle") {
      if (!(n > 0 && n < 180)) errors.angle = "angleError"
      return n
    }
    if (key === "factor") {
      if (!(n > 0 && n <= 0.5)) errors.factor = "factorError"
      return n
    }
    if (
      !Number.isFinite(n) ||
      n > Number.MAX_SAFE_INTEGER ||
      n < 0 ||
      (n === 0 && key !== "radius")
    ) {
      errors[key] = key === "radius" ? "nonnegative" : "positive"
      return NaN
    }
    if (source === unit) return n
    const value = source === "in" ? n * 25.4 : n / 25.4
    display[key] = format.format(value)
    return value
  }
  const thickness = read("thickness"),
    radius = read("radius"),
    angle = read("angle"),
    factor = read("factor")
  const a = read("a"),
    b = read("b")
  if (errors.thickness || errors.radius || errors.angle || errors.factor)
    return { errors, display }

  const radians = (angle * Math.PI) / 180
  const allowance = radians * (radius + factor * thickness)
  const setback = (radius + thickness) * Math.tan(radians / 2)
  const deduction = 2 * setback - allowance
  function straight(leg: number, key: "a" | "b") {
    if (leg < setback * (1 - 1e-12)) errors[key] = "short"
    return Math.max(0, leg - setback)
  }
  const developed = straight(a, "a") + allowance + straight(b, "b")
  const flat = errors.a || errors.b ? undefined : developed
  return {
    errors,
    display,
    result: { angle, inside: 180 - angle, allowance, setback, deduction, flat },
  }
}
