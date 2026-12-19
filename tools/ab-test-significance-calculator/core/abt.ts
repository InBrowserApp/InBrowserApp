import { parseDecimalText } from "@workspace/localized-number"
import { pnorm } from "lib-r-math.js"

export const fields = ["nA", "xA", "nB", "xB"] as const
export type Field = (typeof fields)[number]
export type Input = Record<Field, string>
export const example: Input = { nA: "1000", xA: "100", nB: "1000", xB: "120" }
export const blank: Input = { nA: "", xA: "", nB: "", xB: "" }

export function compare(nA: number, xA: number, nB: number, xB: number) {
  // Integer cross-products stay exact at the 50 million visitor limit.
  const delta = xB * nA - xA * nB
  const difference = delta / (nA * nB)
  const rates = {
    rateA: xA / nA,
    rateB: xB / nB,
    difference,
    lift: xA === 0 ? null : delta / (xA * nB),
  }
  if (Math.min(xA, nA - xA, xB, nB - xB) < 10) return { ...rates, test: null }
  const total = nA + nB
  const successes = xA + xB
  // The smallest expected cell is in the smaller group for the rarer outcome.
  const minExpected =
    (Math.min(nA, nB) * Math.min(successes, total - successes)) / total
  if (minExpected < 10) return { ...rates, test: null }
  const variance =
    (successes / total) * ((total - successes) / total) * (1 / nA + 1 / nB)
  const z = difference / Math.sqrt(variance)
  const p = 2 * pnorm(-Math.abs(z))
  return { ...rates, test: { z, p } }
}

type Answer = {
  result?: ReturnType<typeof compare>
  field?: Field
  error?: "count" | "positive" | "excess"
}
export function calculate(input: Input, lang: string): Answer {
  const values: Partial<Record<Field, number>> = {}
  for (const field of fields) {
    const raw = input[field].trim()
    if (!raw) continue
    const parsed = parseDecimalText(raw, lang, { allowGrouping: false })
    if (
      parsed.kind !== "valid" ||
      !/^\d+$/.test(parsed.value) ||
      Number(parsed.value) > 50_000_000
    )
      return { field, error: "count" }
    const count = Number(parsed.value)
    if (field === "nA" || field === "nB") {
      if (count === 0) return { field, error: "positive" }
    } else {
      const visitors = values[field === "xA" ? "nA" : "nB"]
      if (visitors !== undefined && count > visitors)
        return { field, error: "excess" }
    }
    values[field] = count
  }
  const { nA, xA, nB, xB } = values
  if (
    nA === undefined ||
    xA === undefined ||
    nB === undefined ||
    xB === undefined
  )
    return {}
  return { result: compare(nA, xA, nB, xB) }
}
