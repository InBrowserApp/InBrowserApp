import { parseDecimalText } from "@workspace/localized-number"
export const fields = [
  "side",
  "perimeter",
  "area",
  "inradius",
  "radius",
] as const
export type Field = (typeof fields)[number]

export function read(raw: string, lang: string, sides = false) {
  const parsed = parseDecimalText(
    raw.replace(/[０-９．，]/g, (c) => c.normalize("NFKC")),
    lang,
    { allowGrouping: false }
  )
  if (parsed.kind !== "valid" || !/^\d+(?:\.\d{0,6})?$/.test(parsed.value))
    return null
  const n = Number(parsed.value)
  if (sides) return Number.isInteger(n) && n >= 3 && n <= 1000 ? n : null
  return n > 0 && n <= 1e9 ? n : null
}

export function calculate(n: number, field: Field, value: number) {
  const half = Math.PI / n
  const tan = Math.tan(half)
  const sin = Math.sin(half)
  const side = {
    side: value,
    perimeter: value / n,
    area: 2 * Math.sqrt((value * tan) / n),
    inradius: 2 * value * tan,
    radius: 2 * value * sin,
  }[field]
  const perimeter = n * side
  const inradius = side / (2 * tan)
  return {
    side,
    perimeter,
    area: (perimeter * inradius) / 2,
    inradius,
    radius: side / (2 * sin),
    [field]: value,
    interior: 180 - 360 / n,
    exterior: 360 / n,
    miter: 180 / n,
  }
}
