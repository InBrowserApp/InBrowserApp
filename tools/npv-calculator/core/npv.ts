/// <reference lib="es2023.intl" />
import { parseDecimalText } from "@workspace/localized-number"

export type Inputs = { cost: string; rate: string; flows: string }
function fixed(text: string, lang: string, places: number) {
  const raw = text.trim().replaceAll("−", "-")
  if (raw.length > 32 || /e/i.test(raw)) return null
  const parsed = parseDecimalText(raw, lang, { allowGrouping: false })
  if (parsed.kind !== "valid") return null
  const [integer, digits = ""] = parsed.value.split(".")
  if (digits.length > places || Math.abs(Number(integer)) >= 1e12) return null
  return BigInt(integer + digits.padEnd(places, "0"))
}

function rounded(n: bigint, d: bigint) {
  return (n + (n < 0n ? -d : d) / 2n) / d
}
export function calculate(input: Inputs, lang: string) {
  const cost = fixed(input.cost, lang, 2)
  const rate = fixed(input.rate, lang, 4)
  const errors: { cost?: true; rate?: true; flows?: number | "limit" } = {}
  if (input.cost.trim() && (cost === null || cost < 0n)) errors.cost = true
  if (input.rate.trim() && (rate === null || rate < 0n || rate > 10000000n))
    errors.rate = true
  const flows: bigint[] = []
  const lines = input.flows.trimEnd().split(/\r\n?|\n/)
  if (input.flows.length > 12000 || lines.length > 360) errors.flows = "limit"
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
  if (
    cost === null ||
    rate === null ||
    !flows.length ||
    Object.keys(errors).length
  )
    return { errors, result: null }
  const currency = new Intl.NumberFormat(lang, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
  const money = (cents: bigint) => currency.format(`${cents}e-2` as `${number}`)
  const rows = [{ cash: money(-cost), present: money(-cost) }]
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
    rows.push({
      cash: money(flow),
      present: money(rounded(discounted, denominator)),
    })
  }
  const npv = rounded(total - cost * denominator, denominator)
  return {
    errors,
    result: {
      rows,
      npv: money(npv),
      future: money(rounded(total, denominator)),
      sign:
        npv > 0n
          ? ("positive" as const)
          : npv < 0n
            ? ("negative" as const)
            : ("zero" as const),
    },
  }
}
