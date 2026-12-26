import { parseDecimalText } from "@workspace/localized-number"

export const example = {
  sensitivity: "90",
  reference: "1 W",
  impedance: "8",
  distance: "2",
  unit: "m",
  power: "4",
  target: "80",
}
export type Inputs = typeof example

function read(raw: string, lang: string, db = false) {
  const text = raw.trim().replace(/[０-９．，]/g, (c) => c.normalize("NFKC"))
  if (!text) return undefined
  if (text.length > 20 || /e/i.test(text)) return null
  const parsed = parseDecimalText(text, lang)
  if (parsed.kind !== "valid") return null
  const n = Number(parsed.value)
  return (db ? n >= 0 && n <= 200 : n > 0) ? n : null
}

export function calculate(input: Inputs, lang: string) {
  const sensitivity = read(input.sensitivity, lang, true)
  const impedance =
    input.reference === "2.83 V" ? read(input.impedance, lang) : 8
  const distance = read(input.distance, lang)
  const power = read(input.power, lang)
  const target = read(input.target, lang, true)
  const invalid = {
    sensitivity: sensitivity === null,
    impedance: impedance === null,
    distance: distance === null,
    power: power === null,
    target: target === null,
  }
  if (
    sensitivity == null ||
    !impedance ||
    !distance ||
    (!power && target == null)
  )
    return { invalid }

  const meters = input.unit === "ft" ? distance * 0.3048 : distance
  const referencePower =
    input.reference === "2.83 V" ? 2.83 ** 2 / impedance : 1
  const normalized = sensitivity - 10 * Math.log10(referencePower)
  const change = -20 * Math.log10(meters)
  const atOneWatt = normalized + change
  const level = power ? atOneWatt + 10 * Math.log10(power) : undefined
  const required =
    target == null ? undefined : 10 ** ((target - atOneWatt) / 10)
  return { invalid, result: { level, required, change, normalized } }
}
