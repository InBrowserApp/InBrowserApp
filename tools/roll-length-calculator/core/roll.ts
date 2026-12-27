import { Decimal } from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"

const D = Decimal.clone({ precision: 60 })
const pi = D.acos(-1)
const factors = {
  mm: 1,
  cm: 10,
  in: 25.4,
  µm: 0.001,
  mil: 0.0254,
  m: 1000,
  ft: 304.8,
  yd: 914.4,
}
export type Unit = keyof typeof factors
export const targets = ["length", "outer", "thickness"] as const
export type Target = (typeof targets)[number]
export type Field = Target | "core"
const diameters = ["mm", "cm", "in"] as const
export const units = {
  outer: diameters,
  core: diameters,
  thickness: ["µm", "mm", "mil", "in"],
  length: ["m", "ft", "yd"],
} as const
export type Inputs = Record<Field, { text: string; unit: Unit } | Decimal>
export const example = {
  outer: { text: "120", unit: "mm" },
  core: { text: "40", unit: "mm" },
  thickness: { text: "100", unit: "µm" },
  length: { text: "100", unit: "m" },
} satisfies Inputs
export const initialUnits: Record<Field, Unit> = {
  outer: "mm",
  core: "mm",
  thickness: "µm",
  length: "m",
}

export function format(mm: Decimal, unit: Unit, lang: string, digits = 8) {
  const value = mm.div(factors[unit])
  // Results become editable inputs when switching targets. Some locales
  // render exponents with symbols that the decimal parser cannot read.
  if (value.e < -6 || value.e > 12)
    return value.toSignificantDigits(digits).toExponential().toUpperCase()
  return value.toNumber().toLocaleString(lang, {
    maximumSignificantDigits: digits,
    useGrouping: false,
  })
}

function parseMeasurement(raw: string, unit: Unit, lang: string) {
  if (raw.length > 32) return
  const parsed = parseDecimalText(raw, lang, { allowGrouping: false })
  if (parsed.kind !== "valid") return
  const value = new D(parsed.value)
  if (value.e < -12 || value.e > 12 || value.lt(0)) return
  return value.mul(factors[unit])
}

export function calculate(
  input: Inputs,
  target: Target,
  selected: Record<Field, Unit>,
  lang: string
) {
  const errors: Partial<
    Record<Field, "positive" | "nonnegative" | "smaller" | "emptyRoll">
  > = {}
  const display: Partial<Record<Field, string>> = {}
  function read(key: Field) {
    if (key === target) return
    const source = input[key]
    const positive =
      key === "thickness" || (key === "length" && target === "thickness")
    // Keep calculated millimetres until the user edits the displayed value.
    let mm
    if (Decimal.isDecimal(source)) {
      mm = source
      display[key] = format(mm, selected[key], lang, 12)
    } else {
      const { text, unit } = source
      display[key] = text
      const raw = text
        .trim()
        .replace(/[０-９．，]/g, (c) => c.normalize("NFKC"))
      if (!raw) return
      mm = parseMeasurement(raw, unit, lang)
      if (mm && unit !== selected[key])
        display[key] = format(mm, selected[key], lang, 12)
    }
    if (!mm || (positive && mm.isZero())) {
      errors[key] = positive ? "positive" : "nonnegative"
      return
    }
    return mm
  }
  const core = read("core")
  let outer = read("outer"),
    length = read("length"),
    thickness = read("thickness")
  if (core && outer) {
    if (outer.lt(core)) errors.outer = "smaller"
    else if (target === "thickness" && outer.eq(core))
      errors.outer = "emptyRoll"
    else {
      const area = outer.pow(2).minus(core.pow(2)).mul(pi).div(4)
      if (thickness) length = area.div(thickness)
      if (target === "thickness" && length) thickness = area.div(length)
    }
  }
  if (target === "outer" && core && length && thickness) {
    outer = core.pow(2).plus(length.mul(thickness).mul(4).div(pi)).sqrt()
  }
  const result =
    core && outer && length && thickness
      ? { outer, core, length, thickness, build: outer.minus(core).div(2) }
      : undefined
  return { errors, display, result }
}
