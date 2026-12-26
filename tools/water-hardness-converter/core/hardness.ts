import { parseDecimalText } from "@workspace/localized-number"

// Milligrams per liter as CaCO₃. Both gallon units use the same 64.79891 mg grain.
export const units = [
  ["mg", "mg/L ≈ ppm", 1],
  ["german", "°dH", 17.848],
  ["french", "°fH", 10],
  ["grain", "US gpg", 64.79891 / 3.785411784],
  ["clark", "°Clark", 64.79891 / 4.54609],
  ["molar", "mmol/L", 100.0869],
] as const
export type Unit = (typeof units)[number]

export function convert(raw: string, source: Unit, lang: string) {
  const text = raw
    .trim()
    .replace(/[０-９．，＋－]/g, (c) => c.normalize("NFKC"))
    .replace(/[๐-๙]/g, (c) => String(c.charCodeAt(0) - 0xe50))
  if (!text) return
  if (text.length > 32 || /e/i.test(text)) return null
  const parsed = parseDecimalText(text, lang, { allowGrouping: false })
  if (parsed.kind !== "valid" || Number(parsed.value) < 0) return null
  const mg = Number(parsed.value) * source[2] || 0
  const format = new Intl.NumberFormat(lang, {
    useGrouping: false,
    maximumSignificantDigits: 6,
  }).format
  return units.map(([, , factor]) => format(mg / factor))
}
