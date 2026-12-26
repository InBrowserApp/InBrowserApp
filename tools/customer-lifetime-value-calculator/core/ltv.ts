import { Decimal } from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"

const D = Decimal.clone({ precision: 64 })
export const example = { monthly: "50", churn: "5", margin: "80", cac: "200" }
export type Inputs = typeof example

function read(raw: string, lang: string) {
  const text = raw.trim().replace(/[０-９．，]/g, (c) => c.normalize("NFKC"))
  if (!text) return undefined
  if (text.length > 20 || /e/i.test(text)) return null
  const parsed = parseDecimalText(text, lang)
  if (parsed.kind !== "valid") return null
  return new D(parsed.value)
}

export function calculate(input: Inputs, lang: string) {
  const monthly = read(input.monthly, lang)
  const churn = read(input.churn, lang)
  const margin = read(input.margin, lang)
  const cac = read(input.cac, lang)
  const invalid = {
    monthly: monthly === null || !!monthly?.lte(0),
    churn: churn === null || !!churn?.lte(0) || !!churn?.gt(100),
    margin: margin === null || !!margin?.lt(0) || !!margin?.gt(100),
    cac: cac === null || !!cac?.lte(0),
  }
  if (!monthly || !churn || !margin || Object.values(invalid).some(Boolean))
    return { invalid }
  // Both percentages are entered in points, so their factors of 100 cancel.
  const gross = monthly.mul(margin)
  return {
    invalid,
    result: {
      months: new D(100).div(churn),
      revenue: monthly.mul(100).div(churn),
      ltv: gross.div(churn),
      ratio: cac ? gross.div(churn.mul(cac)) : undefined,
    },
  }
}
