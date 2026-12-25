/// <reference lib="es2023.intl" />
import { parseDecimalText } from "@workspace/localized-number"
import { Decimal } from "decimal.js"

export type Room = { id: number; length: string; width: string }
export type Plan = {
  rooms: Room[]
  net: string
  coverage: string
  waste: string
  price: string
}

// Retain both dimension products and fractional waste through the box threshold.
const D = Decimal.clone({ precision: 96 })

export function estimate(plan: Plan, dimensions: boolean, lang: string) {
  const errors: Record<string, "invalid" | "positive" | "percent"> = {}
  function read(key: string, raw: string) {
    const text = raw.trim()
    if (!text) return
    const parsed = /[eE]/.test(text)
      ? null
      : parseDecimalText(text, lang, { allowGrouping: false })
    if (
      parsed?.kind !== "valid" ||
      parsed.value.replace(/\D/g, "").length > 12
    ) {
      errors[key] = "invalid"
      return
    }
    const value = new D(parsed.value)
    if (key === "waste") {
      if (value.lt(0) || value.gt(100)) errors[key] = "percent"
    } else if (value.lte(0)) errors[key] = "positive"
    return errors[key] ? undefined : value
  }
  function sumRooms() {
    let total = new D(0)
    let complete = true
    for (const room of plan.rooms) {
      const length = read("length" + room.id, room.length)
      const width = read("width" + room.id, room.width)
      if (length && width) total = total.plus(length.times(width))
      else complete = false
    }
    return complete ? total : undefined
  }
  const net = dimensions ? sumRooms() : read("net", plan.net)
  const coverage = read("coverage", plan.coverage)
  const waste = read("waste", plan.waste.trim() || "0")
  const price = read("price", plan.price)
  if (!net || !coverage || !waste) return { errors }
  const target = net.times(waste.plus(100)).div(100)
  const boxes = target.div(coverage).ceil()
  const purchased = boxes.times(coverage)
  const format = new Intl.NumberFormat(lang, { maximumFractionDigits: 40 })
  function show(n: Decimal) {
    return format.format(n.toFixed() as `${number}`)
  }
  return {
    errors,
    result: {
      boxes: show(boxes),
      net: show(net),
      target: show(target),
      purchased: show(purchased),
      surplus: show(purchased.minus(target)),
      cost: price ? show(price.times(boxes)) : undefined,
    },
  }
}
