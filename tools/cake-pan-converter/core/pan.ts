import { parseDecimalText } from "@workspace/localized-number"

export const shapes = ["round", "square", "rectangle"] as const
export type Pan = {
  shape: (typeof shapes)[number]
  unit: "cm" | "in"
  size: string
  width: string
  count: string
}

export function amount(text: string, lang: string) {
  const raw = text.trim()
  if (!raw || raw.length > 24 || /[eE]/.test(raw)) return
  const n = parseDecimalText(raw, lang, { allowGrouping: false })
  if (n.kind === "valid" && Number(n.value) > 0) return Number(n.value)
  return undefined
}

export function measure(pan: Pan, lang: string) {
  const size = amount(pan.size, lang)
  const rectangular = pan.shape === "rectangle"
  const width = rectangular ? amount(pan.width, lang) : size
  const count = amount(pan.count, lang)
  const validCount = count && Number.isInteger(count) && count <= 100
  const invalid = {
    size: !size,
    width: rectangular && !width,
    count: !validCount,
  }
  if (!size || !width || !validCount) return { invalid }
  const area = size * width * count * (pan.shape === "round" ? Math.PI / 4 : 1)
  return { invalid, area, cm2: area * (pan.unit === "cm" ? 1 : 2.54 ** 2) }
}
