import { parseDecimalText } from "@workspace/localized-number"

export type Unit = "in" | "cm"
export const example = {
  in: { width: "60", length: "80", fabric: "40", strip: "2.5", extra: "10" },
  cm: { width: "150", length: "200", fabric: "105", strip: "6", extra: "25" },
}
export type Input = typeof example.in
export type Field = keyof Input
export const fields = Object.keys(example.in) as Field[]

export function sample(unit: Unit, lang: string) {
  const values = example[unit]
  return { ...values, strip: Number(values.strip).toLocaleString(lang) }
}

export function initial(unit: Unit, lang: string) {
  return { ...sample(unit, lang), width: "", length: "" }
}

export function calculate(input: Input, unit: Unit, lang: string) {
  const errors: Partial<Record<Field, "invalid" | "allowance" | "narrow">> = {}
  // Thousandths keep an exact fit from spilling into another strip.
  function read(key: Field) {
    const raw = input[key]
      .trim()
      .replace(/[０-９．，]/g, (c) => c.normalize("NFKC"))
    if (!raw) return
    const parsed = parseDecimalText(
      raw,
      lang === "th" ? "th-u-nu-thai" : lang,
      { allowGrouping: false }
    )
    if (
      parsed.kind === "valid" &&
      /^\d{1,4}(?:\.\d{0,3})?$/.test(parsed.value)
    ) {
      const n = Math.round(Number(parsed.value) * 1000)
      if (n <= 9999000 && (n > 0 || key === "extra")) return n
    }
    errors[key] = key === "extra" ? "allowance" : "invalid"
    return
  }
  const width = read("width"),
    length = read("length"),
    fabric = read("fabric"),
    strip = read("strip"),
    extra = read("extra")
  if (fabric && strip && strip >= fabric) errors.strip = "narrow"
  if (
    !width ||
    !length ||
    !fabric ||
    !strip ||
    extra === undefined ||
    errors.strip
  )
    return { errors, message: "empty" as const }
  const perimeter = 2 * (width + length)
  const target = perimeter + extra
  const count = 1 + Math.ceil(Math.max(0, target - fabric) / (fabric - strip))
  if (count > 1000) return { errors, message: "limit" as const }
  const joined = fabric + (count - 1) * (fabric - strip)
  const minimum = count * strip
  // Convert once to hundred-thousandths of a centimeter for both shop increments.
  const scaled = minimum * (unit === "in" ? 254 : 100)
  return {
    errors,
    result: {
      perimeter,
      target,
      count,
      joined,
      minimum,
      fabric,
      strip,
      eighths: Math.ceil(scaled / 1143000),
      tenths: Math.ceil(scaled / 1000000),
    },
  }
}
