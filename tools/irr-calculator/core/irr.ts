/// <reference lib="es2023.intl" />
import { parseDecimalText } from "@workspace/localized-number"

export type Inputs = { cost: string; flows: string }
function cents(text: string, lang: string) {
  const raw = text.trim().replaceAll("−", "-")
  if (raw.length > 32 || /e/i.test(raw)) return null
  const parsed = parseDecimalText(raw, lang, { allowGrouping: false })
  if (parsed.kind !== "valid") return null
  const [whole, fraction = ""] = parsed.value.split(".")
  if (fraction.length > 2 || whole!.replace(/^[+-]/, "").length > 12)
    return null
  return BigInt(whole + fraction.padEnd(2, "0"))
}

// One unit is 0.0001 percentage points. Search for 1 + IRR, using
// half units to compare the exact midpoint before rounding.
const scale = 1000000n
function solve(cost: bigint, flows: bigint[], receipts: bigint) {
  function balance(factor: bigint) {
    let amount = -cost,
      denominator = 1n
    for (const flow of flows) {
      denominator *= 2n * scale
      amount = amount * factor + flow * denominator
    }
    return amount
  }
  // A single sign change guarantees one positive root. Above 1,
  // even discounting every receipt for just one period gives an upper bound.
  let low = 0n,
    high = scale + (receipts * scale) / cost
  while (high - low > 1n) {
    const mid = (low + high) / 2n
    if (balance(2n * mid) >= 0n) low = mid
    else high = mid
  }
  const half = balance(2n * low + 1n)
  return (half > 0n || (half === 0n && low >= scale) ? high : low) - scale
}

export function calculate(input: Inputs, lang: string) {
  const cost = cents(input.cost, lang)
  const errors: {
    cost?: true
    flows?: number | "limit" | "missing" | "multiple"
  } = {}
  if (input.cost.trim() && (cost === null || cost <= 0n)) errors.cost = true
  const lines =
    input.flows.length > 12000 ? null : input.flows.trimEnd().split(/\r\n?|\n/)
  const flows: bigint[] = []
  let receipts = 0n
  if (!lines || lines.length > 360) errors.flows = "limit"
  else if (input.flows.trim()) {
    for (const [i, line] of lines.entries()) {
      const flow = cents(line, lang)
      if (flow === null) {
        errors.flows = i + 1
        break
      }
      if (flow < 0n && receipts > 0n) {
        errors.flows = "multiple"
        break
      }
      if (flow > 0n) receipts += flow
      flows.push(flow)
    }
    if (!errors.flows && !receipts) errors.flows = "missing"
  }
  if (!cost || errors.cost || errors.flows || !flows.length)
    return { errors, result: null }
  const net = flows.reduce((sum, n) => sum + n, -cost)
  const rate = solve(cost, flows, receipts)
  const percent = new Intl.NumberFormat(lang, {
    style: "percent",
    maximumFractionDigits: 4,
  })
  const pct = (v: bigint) => percent.format(`${v}e-6` as `${number}`)
  let irr = pct(rate)
  if (rate === -scale) irr = irr + " < IRR < " + pct(1n - scale)
  if (!rate && net)
    irr =
      net > 0n
        ? pct(0n) + " < IRR < " + pct(1n)
        : pct(-1n) + " < IRR < " + pct(0n)
  const money = new Intl.NumberFormat(lang, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
  return {
    errors,
    result: {
      irr,
      periods: flows.length.toLocaleString(lang),
      net: money.format(`${net}e-2` as `${number}`),
    },
  }
}
