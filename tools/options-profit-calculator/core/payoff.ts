import { parseDecimalText } from "@workspace/localized-number"
import Decimal from "decimal.js"

export const positions = [
  "longCall",
  "longPut",
  "shortCall",
  "shortPut",
] as const
export type Position = (typeof positions)[number]
export const fields = [
  "strike",
  "premium",
  "contracts",
  "size",
  "spot",
] as const
type Field = (typeof fields)[number]
export type Inputs = Record<Field, string>
export const example: Inputs = {
  strike: "100",
  premium: "4",
  contracts: "1",
  size: "100",
  spot: "110",
}

// Up to 20 price digits and two whole-number multipliers of at most 10^6.
const Amount = Decimal.clone({ precision: 40 })

export function calculate(inputs: Inputs, position: Position, lang: string) {
  const errors = new Map<Field, "priceError" | "countError" | "spotError">()
  function read(field: Field) {
    const text = inputs[field]
      .trim()
      .replace(/[０-９．，]/g, (c) => c.normalize("NFKC"))
    if (!text) return
    const parsed = parseDecimalText(text, lang, { allowGrouping: false })
    const count = field === "size" || field === "contracts"
    if (
      parsed.kind === "valid" &&
      /^\+?\d{1,16}(?:\.\d{0,4})?$/.test(parsed.value)
    ) {
      const n = new Amount(parsed.value)
      if (
        count
          ? n.isInteger() && n.gt(0) && n.lte(1000000)
          : n.gt(0) || field === "spot"
      )
        return n
    }
    errors.set(
      field,
      count ? "countError" : field === "spot" ? "spotError" : "priceError"
    )
    return undefined
  }
  const strike = read("strike"),
    premium = read("premium"),
    contracts = read("contracts"),
    size = read("size"),
    spot = read("spot")
  if (!strike || !premium || !contracts || !size || !spot) return { errors }
  const call = position === "longCall" || position === "shortCall"
  const buyer = position === "longCall" || position === "longPut"
  const shares = contracts.times(size)
  const cost = premium.times(shares)
  const breakEven = call ? strike.plus(premium) : strike.minus(premium)
  const upside = call ? null : Amount.max(breakEven, 0).times(shares)
  const payoff = (price: Decimal) => {
    const intrinsic = Amount.max(
      call ? price.minus(strike) : strike.minus(price),
      0
    )
    return intrinsic
      .minus(premium)
      .times(shares)
      .times(buyer ? 1 : -1)
  }
  // Show both sides of the strike and keep the chosen scenario on the chart.
  const span = Amount.max(strike.div(5), premium.times(2)).toDecimalPlaces(
    4,
    Decimal.ROUND_UP
  )
  const left = Amount.max(0, Amount.min(spot, strike.minus(span)))
  const right = Amount.max(spot, strike.plus(span))
  const start = payoff(left),
    end = payoff(right)
  const high = Amount.max(start, end, 0),
    low = Amount.min(start, end, 0)
  const x = (price: Decimal) =>
    price.minus(left).div(right.minus(left)).toNumber()
  const y = (value: Decimal) =>
    high.minus(value).div(high.minus(low)).toNumber()
  const net = payoff(spot)
  return {
    errors,
    result: {
      buyer,
      net,
      cost,
      breakEven: breakEven.lt(0) ? null : breakEven,
      gain: buyer ? upside : cost,
      loss: buyer ? cost : upside,
      chart: {
        left,
        right,
        high,
        low,
        start: y(start),
        end: y(end),
        zero: y(new Amount(0)),
        strike: x(strike),
        spot: x(spot),
        net: y(net),
        kink: y(payoff(strike)),
      },
    },
  }
}
