import { parseNumber } from "@workspace/localized-number"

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
  const parsed = parseNumber(text, lang)
  const error = db ? "levelError" : "voltageError"
  if (parsed.kind !== "valid") return error
  const n = parsed.value
  let rms = n
  if (db) rms = (unit === "dBu" ? reference : 1) * 10 ** (n / 20)
  if (unit === "peak") rms = n / Math.SQRT2
  if (unit === "pp") rms = n / (2 * Math.SQRT2)
  const peak = rms * Math.SQRT2
  if (rms <= 0 || !Number.isFinite(peak * 2)) return error
  return {
    dBu: 20 * Math.log10(rms / reference),
    dBV: 20 * Math.log10(rms),
    rms,
    peak,
    pp: peak * 2,
  }
}
