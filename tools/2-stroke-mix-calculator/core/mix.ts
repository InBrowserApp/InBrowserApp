import { parseDecimalText } from "@workspace/localized-number"
import Decimal from "decimal.js"

export const liters = { L: 1, "US gal": 3.785411784, "imp gal": 4.54609 }
export type Unit = keyof typeof liters
export type Mix = {
  known: "gas" | "total"
  amount: string
  unit: Unit
  ratio: string
}
export const example: Mix = {
  known: "gas",
  amount: "5",
  unit: "L",
  ratio: "50",
}

function read(raw: string, lang: string) {
  const text = raw
    .trim()
    .replace(/[๐-๙]/g, (d) => String(d.charCodeAt(0) - 0xe50))
  if (!text) return null
  if (text.length > 14 || /e/i.test(text)) return "invalid"
  const parsed = parseDecimalText(text, lang, { allowGrouping: false })
  if (
    parsed.kind !== "valid" ||
    text.match(/\p{Nd}/gu)!.length > 12 ||
    Number(parsed.value) <= 0
  )
    return "invalid"
  return new Decimal(parsed.value)
}

export function calculate(input: Mix, lang: string) {
  const amount = read(input.amount, lang)
  const ratio = read(input.ratio, lang)
  const invalid = { amount: amount === "invalid", ratio: ratio === "invalid" }
  const selected = ratio && ratio !== "invalid" ? ratio.toFixed() : ""
  if (!amount || !ratio || amount === "invalid" || ratio === "invalid")
    return { invalid, selected }
  const fromGas = input.known === "gas"
  const oil = amount.div(fromGas ? ratio : ratio.plus(1))
  const gas = fromGas ? amount : oil.mul(ratio)
  const ml = oil.mul(liters[input.unit]).mul(1000)
  function format(n: Decimal, unit: string, digits = 6) {
    return (
      n.toNumber().toLocaleString(lang, {
        useGrouping: false,
        maximumSignificantDigits: digits,
        notation: n.e < -4 || n.e >= 12 ? "scientific" : "standard",
      }) +
      " " +
      unit
    )
  }
  return {
    invalid,
    selected,
    result: {
      oil: format(ml, "mL"),
      us: format(ml.div(29.5735295625), "US fl oz"),
      imperial: format(ml.div(28.4130625), "imp fl oz"),
      gas: format(gas, input.unit, fromGas ? 12 : 6),
      total: format(
        fromGas ? amount.plus(oil) : amount,
        input.unit,
        fromGas ? 6 : 12
      ),
      ratio:
        ratio.toNumber().toLocaleString(lang, {
          useGrouping: false,
          maximumSignificantDigits: 12,
        }) + ":1",
    },
  }
}
