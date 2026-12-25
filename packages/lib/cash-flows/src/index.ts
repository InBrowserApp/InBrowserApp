/// <reference lib="es2023.intl" />
import { parseDecimalText } from "@workspace/localized-number"

export type Inputs = { cost: string; rate: string; flows: string }
export function fixed(text: string, lang: string, places: number) {
  const raw = text.trim().replaceAll("−", "-")
  if (raw.length > 32 || /e/i.test(raw)) return null
  const parsed = parseDecimalText(raw, lang, { allowGrouping: false })
  if (parsed.kind !== "valid") return null
  const [integer, digits = ""] = parsed.value.split(".")
  if (digits.length > places || Math.abs(Number(integer)) >= 1e12) return null
  return BigInt(integer + digits.padEnd(places, "0"))
}

export function rounded(n: bigint, d: bigint) {
  return (n + (n < 0n ? -d : d) / 2n) / d
}
export function parseInvestment(
  input: Inputs,
  lang: string,
  limits: { periods: number; characters: number }
) {
  const cost = fixed(input.cost, lang, 2)
  const rate = fixed(input.rate, lang, 4)
  const errors: { cost?: true; rate?: true; flows?: number | "limit" } = {}
  if (input.cost.trim() && (cost === null || cost < 0n)) errors.cost = true
  if (input.rate.trim() && (rate === null || rate < 0n || rate > 10000000n))
    errors.rate = true
  const flows: bigint[] = []
  const lines =
    input.flows.length > limits.characters
      ? null
      : input.flows.trimEnd().split(/\r\n?|\n/)
  if (!lines || lines.length > limits.periods) errors.flows = "limit"
  else if (input.flows.trim()) {
    for (const [i, line] of lines.entries()) {
      const flow = fixed(line, lang, 2)
      if (flow === null) {
        errors.flows = i + 1
        break
      }
      flows.push(flow)
    }
  }
  return { cost, rate, flows, errors }
}

export function moneyFormatter(lang: string) {
  const currency = new Intl.NumberFormat(lang, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
  const money = (cents: bigint) => currency.format(`${cents}e-2` as `${number}`)
  return money
}

export function* discountedFlows(flows: bigint[], rate: bigint) {
  // With four decimal places in a percentage, the discount multiplier is
  // 1,000,000 / (1,000,000 + rate). Keep the sum over the current power's denominator.
  const base = 1000000n + rate
  let numerator = 1n,
    denominator = 1n,
    total = 0n
  for (const flow of flows) {
    numerator *= 1000000n
    denominator *= base
    const discounted = flow * numerator
    total = total * base + discounted
    yield { flow, discounted, total, denominator }
  }
}
