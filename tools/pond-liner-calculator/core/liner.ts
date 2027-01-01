import { parseDecimalText } from "@workspace/localized-number"

export type Unit = "metric" | "us"
export type Method = "estimate" | "contour"
export const blank = {
  length: "",
  width: "",
  depth: "",
  along: "",
  across: "",
  edge: "",
  roll: "",
}
export type Plan = typeof blank
export type Field = keyof Plan

export function example(unit: Unit, lang: string): Plan {
  const n = new Intl.NumberFormat(lang).format
  return unit === "metric"
    ? {
        length: n(4),
        width: n(2.5),
        depth: n(1),
        along: n(5.6),
        across: n(4),
        edge: n(0.3),
        roll: n(6),
      }
    : {
        length: n(12),
        width: n(8),
        depth: n(3),
        along: n(17),
        across: n(13),
        edge: n(1),
        roll: n(15),
      }
}

export function calculate(plan: Plan, method: Method, lang: string) {
  const errors = new Set<Field>()
  // Thousandths keep roll-fit comparisons exact. Even the largest sheet area fits a safe integer.
  function read(k: Field) {
    const raw = plan[k]
      .trim()
      .replace(/[０-９．，]/g, (c) => c.normalize("NFKC"))
    if (!raw) return
    const parsed = parseDecimalText(raw, lang, { allowGrouping: false })
    if (
      parsed.kind === "valid" &&
      /^\+?\d{1,4}(?:\.\d{0,3})?$/.test(parsed.value)
    ) {
      const value = Math.round(Number(parsed.value) * 1000)
      if (value > 0 || k === "edge") return value
    }
    errors.add(k)
    return undefined
  }
  const contour = method === "contour"
  const length = read(contour ? "along" : "length")
  const width = read(contour ? "across" : "width")
  const depth = contour ? 0 : read("depth")
  const edge = read("edge")
  const roll = read("roll")
  if (
    !length ||
    !width ||
    depth === undefined ||
    edge === undefined ||
    errors.size
  )
    return { errors }
  const extra = 2 * (depth + edge)
  const a = length + extra,
    b = width + extra
  const short = Math.min(a, b),
    long = Math.max(a, b)
  const cut = roll && roll >= short ? (roll >= long ? short : long) : undefined
  return {
    errors,
    result: {
      length: a / 1000,
      width: b / 1000,
      area: (a * b) / 1e6,
      minimum: short / 1000,
      narrow: !!roll && !cut,
      cut: cut && cut / 1000,
      order: roll && cut && (roll * cut) / 1e6,
    },
  }
}
