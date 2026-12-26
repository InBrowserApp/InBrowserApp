import { fixed, rounded } from "@workspace/cash-flows"
export const fields = ["equity", "debt", "re", "rd", "tax"] as const
export type Field = (typeof fields)[number]
export type Values = Record<Field, string>
type Issue = "valueError" | "rateError" | "taxError" | "zero"

// Four decimal places in a percentage. 100% is represented as 1,000,000.
const one = 1_000_000n

export function calculate(input: Values, lang: string) {
  const errors: Partial<Record<Field, Issue>> = {}
  function read(key: Field) {
    const text = input[key]
      .trim()
      .replace(/[０-９．，＋－]/g, (c) => c.normalize("NFKC"))
    if (!text) return null
    const n = fixed(text, lang, 4)
    const amount = key === "equity" || key === "debt"
    if (
      n === null ||
      n < 0n ||
      (!amount && n > (key === "tax" ? one : 10n * one))
    ) {
      errors[key] = amount
        ? "valueError"
        : key === "tax"
          ? "taxError"
          : "rateError"
      return null
    }
    return n
  }
  const e = read("equity")
  const d = read("debt")
  const disabled: Partial<Record<Field, boolean>> = {
    re: e === 0n,
    rd: d === 0n,
    tax: d === 0n,
  }
  const re = disabled.re ? 0n : read("re")
  const rd = disabled.rd ? 0n : read("rd")
  const tax = disabled.tax ? 0n : read("tax")
  if (e === 0n && d === 0n) errors.debt = "zero"
  if (
    e === null ||
    d === null ||
    re === null ||
    rd === null ||
    tax === null ||
    errors.debt
  )
    return { errors, disabled, result: null }

  const total = e + d
  const afterTax = rd * (one - tax)
  const equity = e * re * one
  const debt = d * afterTax
  const percent = new Intl.NumberFormat(lang, {
    style: "percent",
    maximumFractionDigits: 4,
  })
  // Split the displayed 100% once. Keep exact amounts for both contributions.
  const equityWeight = rounded(e * one, total)
  function rate(n: bigint) {
    return percent.format(Number(n) / 1e6)
  }
  return {
    errors,
    disabled,
    result: {
      annual: rate(rounded(equity + debt, total * one)),
      equityWeight: rate(equityWeight),
      debtWeight: rate(one - equityWeight),
      afterTax: d === 0n ? null : rate(rounded(afterTax, one)),
      weightedEquity: rate(rounded(equity, total * one)),
      weightedDebt: rate(rounded(debt, total * one)),
      share: Number(equityWeight) / 1e6,
    },
  }
}
