import { parseDecimalText } from "@workspace/localized-number"
import { Decimal } from "decimal.js"

export type Known = "nominal" | "yield"
// A 100% nominal rate compounded daily yields just under 172% APY.
export const maximum = { nominal: 100, yield: 172 }
const Rate = Decimal.clone({ precision: 48 })
const periods = [
  ["annual", 1],
  ["semiannual", 2],
  ["quarterly", 4],
  ["monthly", 12],
  ["weekly", 52],
  ["daily", 365],
] as const

export function compareRates(raw: string, known: Known, lang: string) {
  const text = raw
    .replace(/\p{Bidi_Control}/gu, "")
    .trim()
    .replace(/[０-９．，％]/g, (c) => c.normalize("NFKC"))
    .replace(/[๐-๙]/g, (c) => String(c.charCodeAt(0) - 0xe50))
  if (!text) return { invalid: false }
  if (text.length > 24 || /e/i.test(text)) return { invalid: true }
  const parsed = parseDecimalText(text.replace(/^%|[%٪]$/, ""), lang, {
    allowGrouping: false,
  })
  if (parsed.kind !== "valid") return { invalid: true }
  const input = new Rate(parsed.value)
  if (input.lt(0) || input.gt(maximum[known])) return { invalid: true }
  const rate = input.abs().div(100)
  const format = new Intl.NumberFormat(lang, {
    style: "percent",
    ...(!rate.isZero() && rate.lt("0.0001")
      ? { maximumSignificantDigits: 5 }
      : { maximumFractionDigits: 4 }),
  })
  const rows = periods.map(([key, n]) => {
    const equivalent =
      known === "nominal"
        ? rate.div(n).plus(1).pow(n).minus(1)
        : rate.plus(1).pow(new Rate(1).div(n)).minus(1).times(n)
    return { key, value: format.format(equivalent.toNumber()) }
  })
  return {
    invalid: false,
    rows,
    source: new Intl.NumberFormat(lang, {
      style: "percent",
      maximumSignificantDigits: 16,
    }).format(rate.toNumber()),
  }
}
