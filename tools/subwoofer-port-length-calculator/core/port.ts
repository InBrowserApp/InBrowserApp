import { parseDecimalText } from "@workspace/localized-number"

export const ends = { one: 0.732, free: 0.614, both: 0.85 }
const linear = { cm: 1, mm: 0.1, in: 2.54 }
export const units = {
  volume: { L: 1, "ft³": 28.316846592 },
  diameter: linear,
  length: linear,
}
export type Target = "frequency" | "length"
export type Measurement = keyof typeof units
export type Field = Measurement | "count" | "frequency"
export type Inputs = Record<Field, string> & {
  target: Target
  ends: keyof typeof ends
  volumeUnit: keyof typeof units.volume
  diameterUnit: keyof typeof units.diameter
  lengthUnit: keyof typeof units.length
}
export const example: Inputs = {
  target: "length",
  ends: "one",
  count: "1",
  volume: "50",
  volumeUnit: "L",
  diameter: "10",
  diameterUnit: "cm",
  frequency: "35",
  length: "",
  lengthUnit: "cm",
}

function read(raw: string, lang: string) {
  const text = raw.trim().replace(/[０-９．，]/g, (c) => c.normalize("NFKC"))
  if (!text) return undefined
  if (text.length > 24 || /e/i.test(text)) return NaN
  const options = { allowGrouping: false }
  const value = parseDecimalText(text, lang, options)
  if (value.kind === "valid") return Number(value.value)
  // Accept decimal points from specification sheets unless they look like grouping.
  if (!text.includes(".") || parseDecimalText(text, lang).kind === "valid")
    return NaN
  const decimal = parseDecimalText(text, "en", options)
  return decimal.kind === "valid" ? Number(decimal.value) : NaN
}

export function editable(value: number, lang: string) {
  return value.toLocaleString(lang, {
    useGrouping: false,
    maximumSignificantDigits: 10,
  })
}

export function convert(raw: string, from: number, to: number, lang: string) {
  const value = read(raw, lang)
  return value && value > 0 ? editable((value * from) / to, lang) : raw
}

export function calculate(input: Inputs, lang: string) {
  const invalid: Partial<Record<Field, boolean>> = {}
  function field(key: Field) {
    const n = read(input[key], lang)
    if (n === undefined) return
    if (n > 0 && (key !== "count" || (Number.isInteger(n) && n <= 100)))
      return n
    invalid[key] = true
    return undefined
  }
  const v = field("volume")
  const d = field("diameter")
  const count = field("count")
  const forward = input.target === "length"
  const known = field(forward ? "frequency" : "length")
  if (!v || !d || !count || !known) return { invalid }
  const volume = v * units.volume[input.volumeUnit]
  const diameter = d * units.diameter[input.diameterUnit]
  // Conventional Helmholtz approximation with cm, liters and Hz.
  const correction = ends[input.ends] * diameter
  const factor = (23562.5 * count * diameter ** 2) / volume
  const length = forward
    ? factor / known ** 2 - correction
    : known * units.length[input.lengthUnit]
  // At the zero-length limit, subtraction can leave a few rounding bits.
  if (forward && length <= 8 * Number.EPSILON * correction)
    return { invalid, impossible: true }
  const frequency = forward ? known : Math.sqrt(factor / (length + correction))
  const area = count * Math.PI * (diameter / 2) ** 2
  return { invalid, result: { frequency, length, area, correction } }
}
