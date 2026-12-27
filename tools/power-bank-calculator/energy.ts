import Decimal from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"

export type Battery = "bank" | "device"
export type Field = Battery | "bankV" | "deviceV" | "efficiency" | "target"
export type Unit = "mAh" | "Wh"
export type Input = Record<Field | "bankWh" | "deviceWh", string> &
  Record<"bankUnit" | "deviceUnit", Unit>
export function example(lang: string): Input {
  const format = new Intl.NumberFormat(lang).format
  return {
    bank: "10000",
    bankV: format(3.7),
    bankUnit: "mAh",
    bankWh: "",
    device: "4000",
    deviceV: format(3.85),
    deviceUnit: "mAh",
    deviceWh: "",
    efficiency: "80",
    target: "2",
  }
}
export function activeKey(key: Field, input: Input) {
  if ((key === "bank" || key === "device") && input[`${key}Unit`] === "Wh")
    return `${key}Wh` as const
  return key
}
type ErrorKey = "whole" | "range" | "positive" | "number" | "tooLong"
const D = Decimal.clone({ precision: 90 })
export function calculate(input: Input, lang: string) {
  const errors: Partial<Record<Field, ErrorKey>> = {}
  function read(key: Field) {
    const text = input[activeKey(key, input)].trim()
    if (!text) return undefined
    if (text.length > 12) {
      errors[key] = "tooLong"
      return undefined
    }
    const parsed = parseDecimalText(
      text.replace(/[０-９．，]/g, (c) => c.normalize("NFKC")),
      lang === "th" ? "th-u-nu-thai" : lang,
      { allowGrouping: false }
    )
    if (parsed.kind !== "valid" || /e/i.test(parsed.value)) {
      errors[key] = "number"
      return undefined
    }
    const n = new D(parsed.value)
    if (key === "target" && (!n.isInteger() || n.lte(0))) errors[key] = "whole"
    else if (key === "efficiency" && (n.lte(0) || n.gt(100)))
      errors[key] = "range"
    else if (n.lte(0)) errors[key] = "positive"
    else return n
    return undefined
  }
  const bank = read("bank"),
    device = read("device"),
    efficiency = read("efficiency"),
    target = read("target")
  const bankScale =
    input.bankUnit === "Wh" ? new D(1) : read("bankV")?.div(1000)
  const deviceScale =
    input.deviceUnit === "Wh" ? new D(1) : read("deviceV")?.div(1000)
  if (!device || !deviceScale || !efficiency || !bankScale) return { errors }
  const perCharge = device.times(deviceScale)
  const fraction = efficiency.div(100)
  const minimum = target
    ?.times(perCharge)
    .div(fraction.times(bankScale))
    .toDecimalPlaces(input.bankUnit === "Wh" ? 2 : 0, Decimal.ROUND_CEIL)
  if (!bank) return { errors, minimum }
  const stored = bank.times(bankScale)
  const usable = stored.times(fraction)
  const full = usable.divToInt(perCharge)
  const extra = usable.mod(perCharge).div(perCharge)
  return { errors, minimum, result: { full, extra, stored, usable, perCharge } }
}
