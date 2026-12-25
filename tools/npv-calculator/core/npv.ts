import {
  parseInvestment,
  discountedFlows,
  moneyFormatter,
  rounded,
  type Inputs,
} from "@workspace/cash-flows"
export function calculate(input: Inputs, lang: string) {
  const { cost, rate, flows, errors } = parseInvestment(input, lang, {
    periods: 360,
    characters: 12000,
  })
  if (
    cost === null ||
    rate === null ||
    !flows.length ||
    Object.keys(errors).length
  )
    return { errors, result: null }
  const money = moneyFormatter(lang)
  const initial = money(-cost)
  const rows = [{ cash: initial, present: initial }]
  let total = 0n,
    denominator = 1n
  for (const period of discountedFlows(flows, rate)) {
    const { flow, discounted } = period
    total = period.total
    denominator = period.denominator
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
      sign: npv > 0n ? "positive" : npv < 0n ? "negative" : "zero",
    } as const,
  }
}
