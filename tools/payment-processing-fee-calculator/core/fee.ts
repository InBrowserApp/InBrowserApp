import { Decimal } from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"

const Money = Decimal.clone({ precision: 1000 })
export type Inputs = { amount: string; rate: string; fixed: string }

export function calculate(
  input: Inputs,
  lang: string,
  reverse: boolean,
  places: number
) {
  function read(raw: string, allowGrouping = true) {
    const parsed = parseDecimalText(raw, lang, { allowGrouping })
    return parsed.kind === "valid" ? new Money(parsed.value) : null
  }
  const amount = read(input.amount)?.toDecimalPlaces(places)
  const fixed = read(input.fixed)
  // A rate below 100 never needs a thousands separator.
  const rate = read(input.rate, false)
  const errors = {
    amount: !amount?.gt(0),
    fixed: !fixed || fixed.lt(0),
    // Leave precision for the reverse quotient and the fee product near 100%.
    rate: !rate || rate.lt(0) || rate.gte(100) || rate.dp() > 100,
  }
  if (!amount || !fixed || !rate || Object.values(errors).some(Boolean))
    return { errors, result: null }

  const flat = fixed.toDecimalPlaces(places)
  const fraction = rate.div(100)
  let gross = amount
  if (reverse) {
    // Half-up rounding means gross × (1 − rate) must strictly exceed
    // target + flat − half a minor unit. Take the next whole minor unit.
    const unit = new Money(10).pow(-places)
    gross = amount
      .plus(flat)
      .minus(unit.div(2))
      .div(new Money(1).minus(fraction))
      .toDecimalPlaces(places, Decimal.ROUND_FLOOR)
      .plus(unit)
  }
  const fee = gross.times(fraction).toDecimalPlaces(places).plus(flat)
  return {
    errors,
    result: {
      gross,
      fee,
      roundedFixed: fixed.eq(flat) ? null : flat,
      net: gross.minus(fee),
      effective: fee.div(gross),
    },
  }
}
