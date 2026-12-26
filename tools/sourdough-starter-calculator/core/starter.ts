/// <reference lib="es2023.intl" />
import Decimal from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"

export const parts = ["starter", "flour", "water"] as const
export type Mode = "target" | "seed"
export const example = {
  recipe: "100",
  reserve: "20",
  available: "",
  starter: "1",
  flour: "2",
  water: "2",
}
export type Field = keyof typeof example
const Weight = Decimal.clone({ precision: 48 })

export function calculate(input: typeof example, mode: Mode, lang: string) {
  const errors = new Map<Field, "positive" | "nonnegative" | "tooLong">()
  function read(key: Field) {
    const text = input[key]
      .replace(/\p{Bidi_Control}/gu, "")
      .trim()
      .replace(/[０-９．，]/g, (c) => c.normalize("NFKC"))
    if (!text) return key === "reserve" ? new Weight(0) : undefined
    const parsed = parseDecimalText(
      text,
      lang === "th" ? "th-u-nu-thai" : lang,
      { allowGrouping: false }
    )
    if (
      parsed.kind === "valid" &&
      /^\+?\d+(?:\.\d{0,2})?$/.test(parsed.value)
    ) {
      if (/^\+?\d{13}/.test(parsed.value)) {
        errors.set(key, "tooLong")
        return
      }
      const n = new Weight(parsed.value)
      if (key === "reserve" || n.gt(0)) return n
    }
    errors.set(key, key === "reserve" ? "nonnegative" : "positive")
    return undefined
  }
  const amount = read(mode === "target" ? "recipe" : "available")
  const reserve = mode === "target" ? read("reserve") : new Weight(0)
  const starter = read("starter"),
    flour = read("flour"),
    water = read("water")
  if (!amount || !reserve || !starter || !flour || !water) return { errors }

  const sum = starter.plus(flour).plus(water)
  const base = amount.plus(reserve)
  const divisor = mode === "target" ? sum : starter
  const unit: Intl.NumberFormatOptions = {
    style: "unit",
    unit: "gram",
    // Arabic short units omit the numeral for a single gram.
    unitDisplay: lang === "ar" ? "narrow" : "short",
  }
  const grams = new Intl.NumberFormat(lang, {
    ...unit,
    maximumFractionDigits: 2,
  })
  const small = new Intl.NumberFormat(lang, {
    ...unit,
    maximumSignificantDigits: 3,
  })
  let rounded = false
  function weigh(part: Decimal) {
    const weight = base.times(part).div(divisor)
    const tiny = weight.lt(0.01)
    const value = tiny ? weight.toSD(3) : weight.toDP(2)
    const approximate = !weight.eq(value)
    if (approximate) rounded = true
    return (
      (approximate ? "≈ " : "") +
      (tiny ? small : grams).format(value.toFixed() as `${number}`)
    )
  }
  const weights = {
    starter: weigh(starter),
    flour: weigh(flour),
    water: weigh(water),
    total: weigh(sum),
  }
  const format = new Intl.NumberFormat(lang, {
    maximumFractionDigits: 2,
    useGrouping: false,
  })
  const ratio = [starter, flour, water]
    .map((n) => format.format(n.toNumber()))
    .join(":")
  return { errors, result: { weights, rounded, ratio } }
}
