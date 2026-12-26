import { Decimal } from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"

const D = Decimal.clone({ precision: 64 })
export const example = {
  demand: "12000",
  ordering: "50",
  holding: "3",
  pack: "100",
}
export type Inputs = typeof example
function read(raw: string, lang: string, pack = false) {
  const text = raw.trim().replace(/[０-９．，]/g, (c) => c.normalize("NFKC"))
  if (!text) return pack ? new D(1) : undefined
  if (text.length > 20 || /e/i.test(text)) return null
  const parsed = parseDecimalText(text, lang === "th" ? "th-u-nu-thai" : lang, {
    allowGrouping: false,
  })
  if (parsed.kind !== "valid" || parsed.value.replace(/\D/g, "").length > 12)
    return null
  const value = new D(parsed.value)
  return value.gt(0) && (!pack || value.isInteger()) ? value : null
}

export function calculate(input: Inputs, lang: string) {
  const demand = read(input.demand, lang)
  const ordering = read(input.ordering, lang)
  const holding = read(input.holding, lang)
  const pack = read(input.pack, lang, true)
  const invalid = {
    demand: demand === null,
    ordering: ordering === null,
    holding: holding === null,
    pack: pack === null,
  }
  if (!demand || !ordering || !holding || !pack) return { invalid }
  const twiceDS = demand.mul(ordering).mul(2)
  const ideal = twiceDS.div(holding).sqrt()
  const lower = ideal.div(pack).floor().mul(pack)
  const upper = lower.plus(pack)
  // C(upper) < C(lower) exactly when 2DS > H × lower × upper.
  // This also selects the first pack when the lower multiple is zero.
  const quantity = twiceDS.gt(holding.mul(lower).mul(upper)) ? upper : lower
  const orders = demand.div(quantity)
  const average = quantity.div(2)
  const orderCost = twiceDS.div(quantity.mul(2))
  const holdCost = average.mul(holding)
  return {
    invalid,
    result: {
      quantity,
      ideal,
      packs: quantity.div(pack),
      orders,
      average,
      orderCost,
      holdCost,
      total: orderCost.plus(holdCost),
    },
  }
}
