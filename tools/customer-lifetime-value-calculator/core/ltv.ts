import { Decimal } from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"

const D = Decimal.clone({ precision: 64 })
export const example = { monthly: "50", churn: "5", margin: "80", cac: "200" }
export type Inputs = typeof example

export function calculate(input: Inputs, lang: string) {
  function read(key: keyof Inputs) {
    const raw = input[key]
      .trim()
      .replace(/[０-９．，％]/g, (c) => c.normalize("NFKC"))
    if (!raw) return undefined
    if (raw.length > 20 || /e/i.test(raw)) return null
    const percent = key === "margin" || key === "churn"
    const parsed = parseDecimalText(
      percent ? raw.replace(/^[%٪]|[%٪]$/, "") : raw,
      lang
    )
    if (parsed.kind !== "valid") return null
    const value = new D(parsed.value)
    if (percent && value.gt(100)) return null
    return (key === "margin" ? value.gte(0) : value.gt(0)) ? value : null
  }
  const monthly = read("monthly")
  const churn = read("churn")
  const margin = read("margin")
  const cac = read("cac")
  const invalid = {
    monthly: monthly === null,
    churn: churn === null,
    margin: margin === null,
    cac: cac === null,
  }
  if (!monthly || !churn || !margin) return { invalid }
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
