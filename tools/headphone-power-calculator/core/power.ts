import { parseDecimalText } from "@workspace/localized-number"

export type Reference = "dB/mW" | "dB/V"
export type Inputs = {
  sensitivity: string
  impedance: string
  target: string
  headroom: string
  reference: Reference
}
export const example: Inputs = {
  sensitivity: "100",
  impedance: "32",
  target: "80",
  headroom: "20",
  reference: "dB/mW",
}

function read(raw: string, lang: string, min: number, max: number) {
  const text = raw.trim().replace(/[０-９．，]/g, (c) => c.normalize("NFKC"))
  if (!text) return null
  if (text.length > 20 || /e/i.test(text)) return NaN
  const parsed = parseDecimalText(text, lang === "th" ? "th-u-nu-thai" : lang, {
    allowGrouping: false,
  })
  if (parsed.kind !== "valid") return NaN
  const value = Number(parsed.value)
  return value >= min && value <= max ? value : NaN
}

export function calculate(input: Inputs, lang: string) {
  const sensitivity = read(input.sensitivity, lang, 0, 200)
  const impedance = read(input.impedance, lang, 0.1, 100000)
  const target = read(input.target, lang, 0, 200)
  const headroom = read(input.headroom, lang, 0, 60) ?? 0
  const invalid = {
    sensitivity: Number.isNaN(sensitivity),
    impedance: Number.isNaN(impedance),
    target: Number.isNaN(target),
    headroom: Number.isNaN(headroom),
  }
  if (
    Object.values(invalid).some(Boolean) ||
    sensitivity === null ||
    impedance === null ||
    target === null
  )
    return { invalid }

  const level = target + headroom
  const perVolt = input.reference === "dB/V"
  const offset = 10 * Math.log10(1000 / impedance)
  const equivalent = perVolt ? sensitivity - offset : sensitivity + offset
  const perMilliwatt = perVolt ? equivalent : sensitivity
  const required = 10 ** ((level - perMilliwatt) / 10)
  const voltage = Math.sqrt((required * impedance) / 1000)
  const current = (1000 * voltage) / impedance
  return { invalid, result: { required, voltage, current, level, equivalent } }
}
