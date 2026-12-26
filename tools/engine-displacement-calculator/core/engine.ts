import { parseDecimalText } from "@workspace/localized-number"

export type Unit = "mm" | "in"
type Length = { value: string; unit: Unit }
export type Engine = {
  bore: Length
  stroke: Length
  cylinders: string
}
export const example: Engine = {
  bore: { value: "86", unit: "mm" },
  stroke: { value: "86", unit: "mm" },
  cylinders: "4",
}
const mm = { mm: 1, in: 25.4 }

function read(raw: string, lang: string, whole = false) {
  const text = raw.trim().replace(/[０-９．，]/g, (c) => c.normalize("NFKC"))
  if (!text) return null
  if (text.length > 24 || /e/i.test(text)) return NaN
  const parsed = parseDecimalText(text, lang === "th" ? "th-u-nu-thai" : lang, {
    allowGrouping: false,
  })
  if (parsed.kind !== "valid" || (whole && /\.\d*[1-9]/.test(parsed.value)))
    return NaN
  const value = Number(parsed.value)
  return value > 0 ? value : NaN
}

function millimeters(length: Length, lang: string) {
  const value = read(length.value, lang)
  return value && value * mm[length.unit]
}

export function display(length: Length, unit: Unit, lang: string) {
  if (length.unit === unit) return length.value
  const value = millimeters(length, lang)
  if (!value) return length.value
  return (value / mm[unit]).toLocaleString(lang, {
    maximumSignificantDigits: 8,
    useGrouping: false,
  })
}

export function calculate(input: Engine, lang: string) {
  const bore = millimeters(input.bore, lang)
  const stroke = millimeters(input.stroke, lang)
  const cylinders = read(input.cylinders, lang, true)
  const invalid = {
    bore: Number.isNaN(bore),
    stroke: Number.isNaN(stroke),
    cylinders: cylinders !== null && !Number.isSafeInteger(cylinders),
  }
  if (!bore || !stroke || !cylinders || invalid.cylinders) return { invalid }
  const single = (Math.PI * (bore / 2) ** 2 * stroke) / 1000
  const total = single * cylinders
  function volume(value: number, unit: string, digits = 2) {
    return (
      value.toLocaleString(
        lang,
        value < 0.1
          ? { maximumSignificantDigits: 4 }
          : { maximumFractionDigits: digits }
      ) +
      " " +
      unit
    )
  }
  return {
    invalid,
    result: {
      cc: volume(total, "cc"),
      liters: volume(total / 1000, "L", 4),
      inches: volume(total / 16.387064, "in³"),
      single: volume(single, "cc"),
    },
  }
}
