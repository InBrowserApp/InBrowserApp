/// <reference lib="es2023.intl" />
import { parseDecimalText } from "@workspace/localized-number"
import { Decimal } from "decimal.js"

export const blank = {
  capacity: "",
  current: "",
  target: "",
  power: "",
  efficiency: "",
  price: "",
}
export type Field = keyof typeof blank
type Issue = "positive" | "percent" | "efficiencyError" | "order" | "priceError"
const D = Decimal.clone({ precision: 80 })

export function example(lang: string) {
  const fmt = new Intl.NumberFormat(lang, { useGrouping: false })
  return {
    capacity: fmt.format(72),
    current: fmt.format(20),
    target: fmt.format(80),
    power: fmt.format(7.2),
    efficiency: fmt.format(90),
    price: fmt.format(0.25),
  }
}

export function calculate(input: typeof blank, lang: string) {
  const errors: Partial<Record<Field, Issue>> = {}
  function read(key: Field) {
    const raw = input[key].trim()
    if (!raw) return
    const parsed =
      raw.length <= 24 && !/[eE]/.test(raw)
        ? parseDecimalText(raw, lang, { allowGrouping: false })
        : null
    const n = parsed?.kind === "valid" ? new D(parsed.value) : null
    if (key === "current" || key === "target") {
      if (!n || n.lt(0) || n.gt(100)) errors[key] = "percent"
    } else if (key === "efficiency") {
      if (!n || n.lte(0) || n.gt(100)) errors[key] = "efficiencyError"
    } else if (key === "price") {
      if (!n || n.lt(0)) errors[key] = "priceError"
    } else if (!n || n.lte(0)) errors[key] = "positive"
    return errors[key] ? undefined : n?.abs()
  }
  const capacity = read("capacity"),
    current = read("current"),
    target = read("target"),
    power = read("power"),
    efficiency = read("efficiency"),
    price = read("price")
  if (current && target && target.lt(current)) errors.target = "order"
  if (
    !capacity ||
    !current ||
    !target ||
    !power ||
    !efficiency ||
    errors.target
  )
    return { errors }
  const change = capacity.times(target.minus(current))
  const stored = change.div(100)
  const drawn = change.div(efficiency)
  // Round the total duration once, before splitting it into hours and minutes.
  const minutes = change.times(60).div(efficiency.times(power)).round()
  const hours = minutes.divToInt(60)
  const remainder = minutes.mod(60)
  const unit = (value: Decimal, unit: "minute" | "hour") =>
    new Intl.NumberFormat(lang, { style: "unit", unit }).format(
      value.toFixed() as `${number}`
    )
  const time =
    minutes.isZero() && !change.isZero()
      ? "< " + unit(new D(1), "minute")
      : [
          hours.isZero() ? "" : unit(hours, "hour"),
          remainder.isZero() && !hours.isZero()
            ? ""
            : unit(remainder, "minute"),
        ]
          .filter(Boolean)
          .join(" ")
  const format = (value: Decimal, money = false) => {
    const tiny = value.gt(0) && value.lt(money ? 0.005 : 0.0005)
    const options: Intl.NumberFormatOptions = tiny
      ? { maximumSignificantDigits: 3 }
      : money
        ? { minimumFractionDigits: 2, maximumFractionDigits: 2 }
        : { maximumFractionDigits: 3 }
    return new Intl.NumberFormat(lang, options).format(
      value.toFixed() as `${number}`
    )
  }
  const cost = price ? change.times(price).div(efficiency) : undefined
  return {
    errors,
    result: {
      time,
      current: current.toNumber(),
      target: target.toNumber(),
      stored: format(stored),
      drawn: format(drawn),
      loss: format(drawn.minus(stored)),
      cost: cost && format(cost, true),
    },
  }
}
