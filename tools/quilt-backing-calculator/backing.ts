import { parseDecimalText } from "@workspace/localized-number"

export type Unit = "in" | "cm"
export function sample(unit: Unit, lang: string) {
  const fmt = new Intl.NumberFormat(lang, { useGrouping: false }).format
  return unit === "in"
    ? {
        width: fmt(60),
        length: fmt(72),
        fabric: fmt(42),
        extra: fmt(4),
        seam: fmt(0.5),
      }
    : {
        width: fmt(150),
        length: fmt(180),
        fabric: fmt(106),
        extra: fmt(10),
        seam: fmt(1.2),
      }
}
export type Input = ReturnType<typeof sample>
export type Field = keyof Input
export const fields: Field[] = ["width", "length", "fabric", "extra", "seam"]

export function calculate(input: Input, unit: Unit, lang: string) {
  const errors: Partial<Record<Field, "invalid" | "allowance" | "missing">> = {}
  // Work in thousandths of the input unit so exact fits never add a panel.
  function read(key: Field) {
    const raw = input[key]
      .trim()
      .replace(/[０-９．，]/g, (c) => c.normalize("NFKC"))
    const zero = key === "extra" || key === "seam"
    const parsed = parseDecimalText(raw, lang, { allowGrouping: false })
    if (
      parsed.kind === "valid" &&
      /^\d{1,4}(?:\.\d{0,3})?$/.test(parsed.value)
    ) {
      const n = Math.round(Number(parsed.value) * 1000)
      if (n <= 9999000 && (zero || n > 0)) return n
    }
    errors[key] = !raw ? "missing" : zero ? "allowance" : "invalid"
    return 0
  }
  const width = read("width"),
    length = read("length"),
    fabric = read("fabric"),
    extra = read("extra"),
    seam = read("seam")
  if (Object.keys(errors).length) return { errors }
  const targetWidth = width + 2 * extra
  const targetLength = length + 2 * extra
  const gain = fabric - 2 * seam
  function layout(vertical: boolean) {
    const across = vertical ? targetWidth : targetLength
    const cut = vertical ? targetLength : targetWidth
    const remaining = across - fabric
    if (remaining > 0 && gain <= 0) return { error: "narrow" } as const
    const joins = remaining > 0 ? Math.ceil(remaining / gain) : 0
    if (joins >= 1000) return { error: "limit" } as const
    const joined = fabric + joins * gain
    const total = (joins + 1) * cut
    // One eighth yard is 11.43 cm. Convert once, then round up independently.
    const scaled = total * (unit === "in" ? 254 : 100)
    return {
      joins,
      cut,
      total,
      width: vertical ? joined : cut,
      length: vertical ? cut : joined,
      eighths: Math.ceil(scaled / 1143000),
      tenths: Math.ceil(scaled / 1000000),
    }
  }
  return {
    errors,
    result: {
      width,
      length,
      fabric,
      extra,
      seam,
      targetWidth,
      targetLength,
      vertical: layout(true),
      horizontal: layout(false),
    },
  }
}

export type Backing = NonNullable<ReturnType<typeof calculate>["result"]>
export type Layout = Extract<Backing["vertical"], { total: number }>
