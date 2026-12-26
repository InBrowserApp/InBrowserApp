import { parseDecimalText } from "@workspace/localized-number"

export const units = ["dBu", "dBV", "rms", "peak", "pp"] as const
export type Unit = (typeof units)[number]
const reference = 0.775

export function convert(unit: Unit, raw: string, lang: string) {
  const text = raw
    .trim()
    .replace(/[０-９．，＋－]/g, (c) => c.normalize("NFKC"))
    .replace("−", "-")
  if (!text) return undefined
  const db = unit === "dBu" || unit === "dBV"
  const parsed = parseDecimalText(text, lang)
  const n = parsed.kind === "valid" ? Number(parsed.value) : NaN
  if (
    !Number.isFinite(n) ||
    (db ? Math.abs(n) > 300 : n <= 0 || n > 1e300 || n < 1e-300)
  )
    return db ? "levelError" : "voltageError"
  let rms = n
  if (db) rms = (unit === "dBu" ? reference : 1) * 10 ** (n / 20)
  if (unit === "peak") rms = n / Math.SQRT2
  if (unit === "pp") rms = n / (2 * Math.SQRT2)
  return {
    dBu: 20 * Math.log10(rms / reference),
    dBV: 20 * Math.log10(rms),
    rms,
    peak: rms * Math.SQRT2,
    pp: rms * 2 * Math.SQRT2,
  }
}
