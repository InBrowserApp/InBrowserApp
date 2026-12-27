/// <reference lib="es2023.intl" />
import Decimal from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"

const D = Decimal.clone({ precision: 40 })
export type Inputs = Record<
  "daily" | "lead" | "maxDaily" | "maxLead" | "sdDaily" | "sdLead",
  string
>
export type Method = "peak" | "service"
// One-sided standard normal quantiles: sqrt(2) × erf⁻¹(2p − 1).
export const levels = [
  [90, "1.281551565544600466965103329449"],
  [95, "1.644853626951472714863848907992"],
  [97.5, "1.959963984540054235524594430521"],
  [98, "2.053748910631823052937351657740"],
  [99, "2.326347874040841100885606163347"],
  [99.5, "2.575829303548900760978576748604"],
  [99.9, "3.090232306167813541540399830107"],
] as const

export function calculate(
  inputs: Inputs,
  method: Method,
  level: number,
  lang: string
) {
  const locale = lang === "th" ? "th-u-nu-thai" : lang
  const format = new Intl.NumberFormat(lang, { maximumFractionDigits: 6 })
  const group = format
    .formatToParts(100000)
    .find((p) => p.type === "group")!.value
  const display = (n: Decimal) => format.format(n.toFixed() as `${number}`)
  const errors: Partial<
    Record<keyof Inputs, "positive" | "nonnegative" | "below">
  > = {}
  function read(key: keyof Inputs) {
    const input = inputs[key]
    const parsed = parseDecimalText(
      group.trim() ? input : input.replace(/[ \u00a0\u202f]/g, group),
      locale
    )
    if (parsed.kind === "empty") return key === "sdLead" ? new D(0) : undefined
    const sd = key === "sdDaily" || key === "sdLead"
    if (
      parsed.kind === "valid" &&
      /^\+?\d{1,6}(?:\.\d{0,3})?$/.test(parsed.value) &&
      (sd || Number(parsed.value) > 0)
    )
      return new D(parsed.value)
    errors[key] = sd ? "nonnegative" : "positive"
    return undefined
  }
  const daily = read("daily"),
    lead = read("lead")
  const service = method === "service"
  const demandInput = read(service ? "sdDaily" : "maxDaily")
  const leadInput = read(service ? "sdLead" : "maxLead")
  if (!service) {
    if (daily && demandInput?.lt(daily)) errors.maxDaily = "below"
    if (lead && leadInput?.lt(lead)) errors.maxLead = "below"
  }
  if (
    !daily ||
    !lead ||
    !demandInput ||
    !leadInput ||
    errors.maxDaily ||
    errors.maxLead
  )
    return { errors }
  const expected = daily.times(lead)
  const z = new D(levels[level]![1])
  const worst = demandInput.times(leadInput)
  const reserve = (
    service
      ? lead
          .times(demandInput.pow(2))
          .plus(daily.times(leadInput).pow(2))
          .sqrt()
          .times(z)
      : worst.minus(expected)
  ).ceil()
  return {
    errors,
    result: {
      reserve: display(reserve),
      expected: display(expected),
      detail: display(service ? z : worst),
      point: display(reserve.plus(expected).ceil()),
    },
  }
}
