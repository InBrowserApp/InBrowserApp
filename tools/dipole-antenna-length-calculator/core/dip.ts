import { parseDecimalText } from "@workspace/localized-number"

export const meters = { m: 1, cm: 0.01, ft: 0.3048, in: 0.0254 }
export type Unit = keyof typeof meters
export type Values = { target: string; measured: string; current: string }
export type Field = keyof Values

export function calculate(
  input: Values,
  unit: Unit,
  retune: boolean,
  lang: string
) {
  const errors: Partial<Record<Field, "invalid" | "range">> = {}
  function read(field: Field) {
    const text = input[field].replace(/[０-９．，]/g, (c) =>
      c.normalize("NFKC")
    )
    const parsed = parseDecimalText(text, lang, {
      allowGrouping: false,
    })
    if (parsed.kind === "empty") return
    const n = parsed.kind === "valid" ? Number(parsed.value) : 0
    if (n <= 0) errors[field] = "invalid"
    else if (n < 1e-6 || n > 1e6) errors[field] = "range"
    else return n
    return undefined
  }
  const target = read("target")
  if (!retune) return { errors, leg: target && (234 * meters.ft) / target }
  const measured = read("measured")
  const current = read("current")
  if (!target || !measured || !current) return { errors }
  const length = current * meters[unit]
  return {
    errors,
    leg: (length * measured) / target,
    change: (length * (measured - target)) / target,
  }
}

export function dimensions(length: number, lang: string) {
  // Compare at display precision so 12 inches and 1 foot use the same unit.
  const digits = 5
  const rounded = Number(length.toPrecision(digits))
  const fmt = new Intl.NumberFormat(lang, {
    maximumSignificantDigits: digits,
    useGrouping: false,
  })
  function show(unit: Unit) {
    return fmt.format(length / meters[unit]) + " " + unit
  }
  return [
    show(rounded < 1 ? "cm" : "m"),
    show(rounded < meters.ft ? "in" : "ft"),
  ]
}
