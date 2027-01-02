import { parseDecimalText } from "@workspace/localized-number"

export type Unit = "C" | "F"
export type Mode = "mix" | "calibrate"
type Field =
  | "target"
  | "actual"
  | "flour"
  | "room"
  | "starter"
  | "friction"
  | "water"
export type Plan = Partial<
  Record<Field, { text: string; unit: Unit; ticks?: number }>
>
export const example: Plan = {
  target: { text: "25", unit: "C" },
  actual: { text: "24", unit: "C" },
  room: { text: "22", unit: "C" },
  flour: { text: "23", unit: "C" },
  friction: { text: "4", unit: "C" },
  water: { text: "23", unit: "C" },
}

// One tick is 1/900 °C. Both 0.01 °C and 0.01 °F are whole ticks.
function hundredths(ticks: number, unit: Unit, difference: boolean) {
  return unit === "C" ? ticks / 9 : ticks / 5 + (difference ? 0 : 3200)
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
  const show = (v: number) => format(Math.round(v) / 100 || 0)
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
    const ticks =
      saved?.ticks ??
      (saved?.unit === "F" ? (number - (delta ? 0 : 3200)) * 5 : number * 9)
    const value = hundredths(ticks, unit, delta)
    const invalid = !!raw && !(value >= min * 100 && value <= max * 100)
    return {
      k,
      text:
        saved?.unit !== unit && Number.isSafeInteger(ticks)
          ? show(value)
          : text,
      value,
      ticks,
      invalid,
      min: format(min),
      max: format(max),
    }
  })
  const active = inputs.filter((i) => i.k !== "starter" || i.text.trim())
  if (active.some((i) => i.invalid || !i.text.trim())) return { inputs }
  const [dough, ...terms] = active
  const count = terms.length
  const ticks =
    count * dough!.ticks - terms.reduce((sum, i) => sum + i.ticks, 0)
  const result = hundredths(ticks, unit, !mix)
  const term = (v: number) => (v < 0 ? "(" + show(v) + ")" : show(v))
  const formula = [
    format(count) + " × " + term(dough!.value),
    ...terms.map((i) => term(i.value)),
  ].join(" − ")
  const other = unit === "C" ? "F" : "C"
  const note: "offset" | "cold" | "hot" | "check" = !mix
    ? "offset"
    : ticks <= 0
      ? "cold"
      : ticks > 45 * 900
        ? "hot"
        : "check"
  return {
    inputs,
    result: {
      formula,
      ticks,
      approximate: active.some((i) => !Number.isInteger(i.value)),
      value: show(result),
      alternate: show(hundredths(ticks, other, !mix)) + " °" + other,
      note,
      canApply: !mix && Math.abs(ticks) <= 100 * 900,
    },
  }
}
