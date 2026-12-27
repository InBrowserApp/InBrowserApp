import { parseDecimalText } from "@workspace/localized-number"

export const units = { pF: 1e-12, nF: 1e-9, µF: 1e-6, mF: 1e-3, F: 1 }
export type Capacitor = { value: string; unit: keyof typeof units }

function read({ value, unit }: Capacitor, lang: string) {
  const text = value
    .replace(/[０-９．，]/g, (c) => c.normalize("NFKC"))
    .replace(/[๐-๙]/g, (c) => String(c.charCodeAt(0) - 0xe50))
  const parsed = parseDecimalText(text, lang, {
    allowGrouping: false,
    allowOutOfRange: true,
  })
  if (parsed.kind === "empty") return null
  if (parsed.kind === "invalid" || Number(parsed.value) <= 0) return "positive"
  const farads = Number(parsed.value) * units[unit]
  // Compare exponents so unit conversion roundoff at the limits is harmless.
  if (Math.abs(Math.log10(farads)) > 50) return "range"
  return farads
}
function display(farads: number, lang: string) {
  const rounded = Number(farads.toPrecision(10))
  const unit =
    rounded >= 1
      ? "F"
      : rounded >= 1e-3
        ? "mF"
        : rounded >= 1e-6
          ? "µF"
          : rounded >= 1e-9
            ? "nF"
            : "pF"
  const amount = rounded / units[unit]
  return (
    new Intl.NumberFormat(lang, {
      useGrouping: false,
      maximumSignificantDigits: 10,
      notation: amount < 0.0001 || amount >= 1e10 ? "scientific" : "standard",
    }).format(amount) +
    " " +
    unit
  )
}
export function calculate(rows: Capacitor[], lang: string) {
  const values = rows.map((row) => read(row, lang))
  if (!values.every((v) => typeof v === "number")) return { values }
  const series = 1 / values.reduce((sum, c) => sum + 1 / c, 0)
  const parallel = values.reduce((sum, c) => sum + c, 0)
  return {
    values,
    totals: {
      series: display(series, lang),
      parallel: display(parallel, lang),
    },
  }
}
