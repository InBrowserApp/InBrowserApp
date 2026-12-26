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
  if (!text) return
  if (text.length > 310 || /e/i.test(text)) return null
  const parsed = parseDecimalText(text, lang === "th" ? "th-u-nu-thai" : lang, {
    allowGrouping: false,
  })
  if (parsed.kind !== "valid") return null
  const mg = Number(parsed.value) * source[2]
  if (mg < 0 || !Number.isFinite(mg)) return null
  const format = new Intl.NumberFormat(lang, {
    useGrouping: false,
    maximumSignificantDigits: 6,
  }).format
  return units.map(([, , factor]) => format(Math.abs(mg) / factor))
}
