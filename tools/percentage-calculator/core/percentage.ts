import { Decimal } from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"

const Amount = Decimal.clone({ precision: 1000 })

export const fields = {
  percent: ["part", "whole"],
  part: ["percent", "whole"],
  whole: ["part", "percent"],
} as const

export type Target = keyof typeof fields

export function readNumber(raw: string, lang: string, key: Target) {
  let text = raw
    .replace(/\p{Bidi_Control}/gu, "")
    .replace(/[０-９．，％＋－]/g, (ch) => ch.normalize("NFKC"))
    .replaceAll("−", "-")
    .trim()
  if (key === "percent") text = text.replace(/^[%٪]|[%٪]$/u, "").trim()
  if (/^[+-]?$/.test(text)) return null
  const parsed = parseDecimalText(text, lang)
  return parsed.kind === "valid" ? new Amount(parsed.value) : "invalid"
}

export function calculate(target: Target, first: Decimal, second: Decimal) {
  if (target === "part") return first.times(second).div(100)
  if (second.isZero()) return null
  return first.times(100).div(second)
}

export function formatAnswer(value: Decimal, lang: string, target: Target) {
  const rounded =
    value.precision() <= 21
      ? value
      : value.toSignificantDigits(Math.min(21, Math.max(12, value.e + 1)))
  const percent = target === "percent"
  const approximate = !rounded.eq(value)
  if (rounded.e < -6 || rounded.e > 20) {
    const text = rounded.toString() + (percent ? "%" : "")
    return { text, copy: text, approximate }
  }
  function format(useGrouping: boolean) {
    const number = new Intl.NumberFormat(lang, {
      useGrouping,
      style: percent ? "percent" : "decimal",
      maximumSignificantDigits: 21,
    })
    // Pass decimal text directly so large values keep their low digits.
    const input = percent ? rounded.div(100) : rounded
    return (number.format as (value: string | number) => string)(
      input.toString()
    )
  }
  return {
    text: format(true),
    copy: format(false).replace(/\p{Bidi_Control}/gu, ""),
    approximate,
  }
}
