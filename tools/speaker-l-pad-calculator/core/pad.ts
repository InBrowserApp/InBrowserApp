import { parseDecimalText } from "@workspace/localized-number"
export const example = {
  load: "8",
  loss: "6",
  power: "10",
  series: "4",
  shunt: "8",
}
export type Field = keyof typeof example
export type Mode = "design" | "check"
const limits = {
  load: [1, 100, "badLoad"],
  loss: [0.1, 60, "badLoss"],
  power: [0.01, 10000, "badPower"],
  series: [0.001, 10000, "badResistor"],
  shunt: [0.001, 10000, "badResistor"],
} as const

export function calculate(values: typeof example, mode: Mode, lang: string) {
  const errors: Partial<Record<Field, (typeof limits)[Field][2]>> = {}
  function read(key: Field) {
    const raw = values[key]
      .trim()
      .replace(/[０-９．，]/g, (c) => c.normalize("NFKC"))
    if (!raw) return
    const parsed = parseDecimalText(raw, lang, { allowGrouping: false })
    const [min, max, error] = limits[key]
    if (
      parsed.kind !== "valid" ||
      Number(parsed.value) < min ||
      Number(parsed.value) > max
    ) {
      errors[key] = error
      return
    }
    return Number(parsed.value)
  }
  const load = read("load")
  const power = read("power")
  let series, shunt
  if (mode === "design") {
    const loss = read("loss")
    if (!load || !loss) return { errors }
    const k = 10 ** (-loss / 20)
    series = load * (1 - k)
    shunt = (load * k) / (1 - k)
  } else {
    series = read("series")
    shunt = read("shunt")
    if (!load || !series || !shunt) return { errors }
  }
  if (!power) return { errors }
  const parallel = (load * shunt) / (load + shunt)
  const input = series + parallel
  const loss = (20 / Math.LN10) * Math.log1p(series / parallel)
  // Both parallel branches see the same squared output voltage.
  const currentSquared = power / input
  const voltageSquared = currentSquared * parallel ** 2
  return {
    errors,
    result: {
      series,
      shunt,
      input,
      loss,
      heat: {
        series: currentSquared * series,
        shunt: voltageSquared / shunt,
        driver: voltageSquared / load,
      },
    },
  }
}
