/// <reference lib="es2023.intl" />
import { Decimal } from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"

export type Unit = "m" | "ft"
export type Mode = "area" | "rectangle"
export function example(unit: Unit) {
  return unit === "m"
    ? {
        area: "100",
        length: "10",
        width: "10",
        extra: "5",
        coverage: "1",
        pack: "40",
        price: "",
      }
    : {
        area: "1000",
        length: "40",
        width: "25",
        extra: "5",
        coverage: "9",
        pack: "50",
        price: "",
      }
}
type Plan = ReturnType<typeof example>
export type Field = keyof Plan
type Errors = Partial<
  Record<Field, "positive" | "negative" | "invalid" | "integer">
>

// Keep products exact through division and rounding at whole-roll boundaries.
const D = Decimal.clone({ precision: 96 })
export function estimate(plan: Plan, mode: Mode, lang: string) {
  const errors: Errors = {}
  function read(key: Field) {
    const text = plan[key].trim()
    const optional = key === "extra" || key === "price"
    if (!text) return optional ? new D(0) : undefined
    const parsed = parseDecimalText(
      text.replace(/[０-９．，]/g, (c) => c.normalize("NFKC")),
      lang,
      { allowGrouping: false }
    )
    if (
      parsed.kind !== "valid" ||
      /e/i.test(parsed.value) ||
      parsed.value.replace(/\D/g, "").length > 12
    ) {
      errors[key] = "invalid"
      return
    }
    const n = new D(parsed.value)
    if (key === "pack" && (!n.isInteger() || n.lte(0))) errors[key] = "integer"
    else if (optional ? n.lt(0) : n.lte(0))
      errors[key] = optional ? "negative" : "positive"
    return errors[key] ? undefined : n
  }
  function rectangle() {
    const length = read("length"),
      width = read("width")
    return length && width && length.times(width)
  }
  const area = mode === "area" ? read("area") : rectangle()
  const extra = read("extra"),
    coverage = read("coverage"),
    pack = read("pack"),
    price = read("price")
  if (!area || !extra || !coverage || !pack || !price) return { errors }
  const target = area.times(extra.plus(100)).div(100)
  const rolls = target.div(coverage).ceil()
  const pallets = rolls.div(pack).ceil()
  const quantity = pallets.times(pack)
  const formatNumber = new Intl.NumberFormat(lang, {
    maximumFractionDigits: 20,
  })
  const format = (n: Decimal) => formatNumber.format(n.toFixed() as `${number}`)
  function order(count: Decimal) {
    return {
      surplus: format(count.times(coverage).minus(target)),
      cost: plan.price.trim() ? format(count.times(price)) : undefined,
    }
  }
  return {
    errors,
    result: {
      target: format(target),
      rolls: format(rolls),
      full: format(rolls.divToInt(pack)),
      loose: format(rolls.mod(pack)),
      pallets: format(pallets),
      quantity: format(quantity),
      mixed: order(rolls),
      whole: order(quantity),
    },
  }
}
