import { parseDecimalText } from "@workspace/localized-number"

const kWPerHp = 0.7456998715822702
const gramsPerLb = 453.59237
export const units = {
  power: ["hp", "kW"],
  flow: ["cc/min", "lb/h"],
  bsfc: ["lb/(hp·h)", "g/(kW·h)"],
} as const
export type Quantity = keyof typeof units
export type Selection = Record<Quantity, number>
export type Target = "size" | "capacity"
export function example(lang: string) {
  const n = new Intl.NumberFormat(lang, { useGrouping: false }).format
  return {
    power: n(200),
    flow: n(500),
    count: n(4),
    bsfc: n(0.5),
    duty: n(80),
    density: n(0.75),
  }
}
export type Values = ReturnType<typeof example>
type Field = keyof Values

function read(value: string, lang: string, integer = false) {
  const text = value.trim().replace(/[０-９．，]/g, (c) => c.normalize("NFKC"))

  if (!text) return
  if (text.length > 32 || /e/i.test(text)) return NaN
  const parsed = parseDecimalText(text, lang === "th" ? "th-u-nu-thai" : lang, {
    allowGrouping: false,
  })
  if (parsed.kind !== "valid" || (integer && /\.\d*[1-9]/.test(parsed.value)))
    return NaN
  const number = Number(parsed.value)
  return number > 0 ? number : NaN
}
// Ratios of the second unit to the first for the same physical quantity.
function factor(key: Quantity, density: number) {
  if (key === "power") return kWPerHp
  if (key === "bsfc") return gramsPerLb / kWPerHp
  return (density * 60) / gramsPerLb
}
export function switchUnit(
  input: Values,
  key: Quantity,
  next: number,
  lang: string
) {
  const value = read(input[key], lang)
  if (!value) return input[key]
  const density = read(input.density, lang)
  if (key === "flow" && (!density || density < 0.1 || density > 2)) return ""
  const scale = factor(key, density!)
  return new Intl.NumberFormat(lang, {
    useGrouping: false,
    maximumSignificantDigits: 9,
  }).format(next ? value * scale : value / scale)
}

export function calculate(
  input: Values,
  selected: Selection,
  target: Target,
  lang: string
) {
  const source = target === "size" ? "power" : "flow"
  const invalid: Partial<
    Record<Field, "positive" | "densityError" | "countError" | "dutyError">
  > = {}
  function field(
    key: Field,
    error: NonNullable<(typeof invalid)[Field]> = "positive",
    min = 0,
    max = Infinity
  ) {
    const value = read(input[key], lang, key === "count")
    if (value === undefined) return
    if (!(value >= min && value <= max)) {
      invalid[key] = error
      return
    }
    return value
  }
  const given = field(source)
  const bsfc = field("bsfc")
  const density = field("density", "densityError", 0.1, 2)
  const count = field("count", "countError", 1, 128)
  const duty = field("duty", "dutyError", 1, 100)
  if (!given || !bsfc || !density || !count || !duty) return { invalid }

  const specific = selected.bsfc ? bsfc / factor("bsfc", density) : bsfc
  const lbPerCc = factor("flow", density)
  const active = (count * duty) / 100
  const total =
    target === "size"
      ? (given / (selected.power ? kWPerHp : 1)) * specific
      : given * (selected.flow ? 1 : lbPerCc) * active
  const hp = total / specific
  const lb = total / active
  return {
    invalid,
    result: {
      hp,
      kw: hp * kWPerHp,
      lb,
      cc: lb / lbPerCc,
      total,
      liters: (total * gramsPerLb) / (1000 * density),
    },
  }
}
