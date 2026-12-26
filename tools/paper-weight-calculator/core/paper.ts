import { Decimal } from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"

const D = Decimal.clone({ precision: 56 })
const mm = { mm: 1, cm: 10, in: 25.4 }
export type Unit = keyof typeof mm
export const sizes = {
  A0: [841, 1189, "mm"],
  A1: [594, 841, "mm"],
  A2: [420, 594, "mm"],
  A3: [297, 420, "mm"],
  A4: [210, 297, "mm"],
  A5: [148, 210, "mm"],
  A6: [105, 148, "mm"],
  "US Letter": [8.5, 11, "in"],
  "US Legal": [8.5, 14, "in"],
  Tabloid: [11, 17, "in"],
} as const
type Length = { text: string; unit: Unit }
export type Inputs = {
  size: keyof typeof sizes | "custom"
  width: Length
  height: Length
  gsm: string
  sheets: string
}
export const example: Inputs = {
  size: "A4",
  width: { text: "210", unit: "mm" },
  height: { text: "297", unit: "mm" },
  gsm: "80",
  sheets: "500",
}

function read(raw: string, lang: string, whole = false) {
  const text = raw.trim().replace(/[０-９．，]/g, (c) => c.normalize("NFKC"))
  if (!text) return undefined
  if (text.length > 20 || /e/i.test(text)) return null
  const parsed = parseDecimalText(text, lang === "th" ? "th-u-nu-thai" : lang, {
    allowGrouping: false,
  })
  if (parsed.kind !== "valid" || parsed.value.replace(/\D/g, "").length > 12)
    return null
  const value = new D(parsed.value)
  return value.gt(0) && (!whole || value.isInteger()) ? value : null
}

function length({ text, unit }: Length, lang: string) {
  const value = read(text, lang)
  return value && value.mul(mm[unit])
}

export function display(input: Length, unit: Unit, lang: string) {
  if (input.unit === unit) return input.text
  const value = length(input, lang)
  return value
    ? value.div(mm[unit]).toNumber().toLocaleString(lang, {
        maximumSignificantDigits: 10,
        useGrouping: false,
      })
    : input.text
}

export function calculate(input: Inputs, lang: string) {
  const preset = input.size === "custom" ? null : sizes[input.size]
  const width = preset
    ? new D(preset[0]).mul(mm[preset[2]])
    : length(input.width, lang)
  const height = preset
    ? new D(preset[1]).mul(mm[preset[2]])
    : length(input.height, lang)
  const gsm = read(input.gsm, lang)
  const sheets = read(input.sheets, lang, true)
  const invalid = {
    width: width === null,
    height: height === null,
    gsm: gsm === null,
    sheets: sheets === null,
  }
  if (!width || !height || !gsm || !sheets) return { invalid }
  const sheetArea = width.mul(height).div(1000000)
  const single = sheetArea.mul(gsm)
  const total = single.mul(sheets)
  const area = sheetArea.mul(sheets)
  return {
    invalid,
    result: {
      single,
      total,
      area,
      kg: total.div(1000),
      oz: total.div("28.349523125"),
      lb: total.div("453.59237"),
    },
  }
}
