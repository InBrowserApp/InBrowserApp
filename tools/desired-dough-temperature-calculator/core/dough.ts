import { parseDecimalText } from "@workspace/localized-number"

export type Unit = "C" | "F"
export type Mode = "mix" | "calibrate"
export type Field =
  | "target"
  | "actual"
  | "flour"
  | "room"
  | "starter"
  | "friction"
  | "water"
export type Plan = Partial<Record<Field, { text: string; unit: Unit }>>
export const example: Plan = {
  target: { text: "25", unit: "C" },
  actual: { text: "24", unit: "C" },
  room: { text: "22", unit: "C" },
  flour: { text: "23", unit: "C" },
  friction: { text: "4", unit: "C" },
  water: { text: "23", unit: "C" },
}

// Temperatures are hundredths of a degree. Differences have no zero-point shift.
function convert(n: number, unit: Unit, difference: boolean) {
  const offset = difference ? 0 : 3200
  return unit === "F"
    ? Math.round((n * 9) / 5) + offset
    : Math.round(((n - offset) * 5) / 9)
}

export function calculate(plan: Plan, mode: Mode, unit: Unit, lang: string) {
  const mix = mode === "mix"
  const fields: Field[] = [
    mix ? "target" : "actual",
    "room",
    "flour",
    "starter",
    mix ? "friction" : "water",
  ]
  const format = new Intl.NumberFormat(lang, {
    maximumFractionDigits: 2,
    useGrouping: false,
  }).format
  const show = (v: number) => format((v || 0) / 100)
  const inputs = fields.map((k) => {
    const saved = plan[k]
    const text = saved?.text ?? ""
    const raw = text
      .trim()
      .replace(/−/g, "-")
      .replace(/[０-９．，＋－]/g, (c) => c.normalize("NFKC"))
    const parsed = parseDecimalText(raw, lang, { allowGrouping: false })
    const delta = k === "friction"
    const min = unit === "C" ? (delta ? -100 : -50) : delta ? -180 : -58
    const max = unit === "C" ? 100 : delta ? 180 : 212
    const number =
      parsed.kind === "valid" && /^[+-]?\d+(?:\.\d{0,2})?$/.test(parsed.value)
        ? Math.round(Number(parsed.value) * 100)
        : NaN
    const change = saved?.unit !== unit && Number.isSafeInteger(number)
    const value = change ? convert(number, unit, delta) : number
    const invalid = !!raw && !(value >= min * 100 && value <= max * 100)
    return {
      k,
      text: change ? show(value) : text,
      value,
      invalid,
      min: format(min),
      max: format(max),
    }
  })
  const active = inputs.filter((i) => i.k !== "starter" || i.text.trim())
  if (active.some((i) => i.invalid || !i.text.trim())) return { inputs }
  const [dough, ...terms] = active.map((i) => i.value)
  const count = terms.length
  const result = count * dough! - terms.reduce((a, b) => a + b)
  const term = (v: number) => (v < 0 ? "(" + show(v) + ")" : show(v))
  const formula = [
    format(count) + " × " + term(dough!),
    ...terms.map(term),
  ].join(" − ")
  const other = unit === "C" ? "F" : "C"
  const note: "offset" | "cold" | "hot" | "check" = !mix
    ? "offset"
    : result <= (unit === "C" ? 0 : 3200)
      ? "cold"
      : result > (unit === "C" ? 4500 : 11300)
        ? "hot"
        : "check"
  return {
    inputs,
    result: {
      formula,
      value: show(result),
      alternate: show(convert(result, other, !mix)) + " °" + other,
      note,
      canApply: !mix && Math.abs(result) <= (unit === "C" ? 10000 : 18000),
    },
  }
}
