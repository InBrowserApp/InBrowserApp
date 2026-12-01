import {
  abs,
  commonDenominatorTerms,
  formatFraction,
  fraction,
  gcd,
  parseFraction,
} from "@workspace/fraction-math"
import type { Fraction } from "@workspace/fraction-math"

type Operation = "add" | "subtract" | "multiply" | "divide" | "simplify"
type Step = {
  label: "rewrite" | "commonDenominator" | "reciprocal" | "combine" | "reduce"
  equation: string
}

const symbols = { add: "+", subtract: "−", multiply: "×", divide: "÷" }
const decimalPlaces = 12
const decimalScale = 10n ** BigInt(decimalPlaces)

function formatMixed({ numerator, denominator }: Fraction) {
  const whole = numerator / denominator
  if (whole === 0n || denominator === 1n) return null
  return `${whole} ${abs(numerator % denominator)}/${denominator}`
}

function formatDecimal({ numerator, denominator }: Fraction, lang: string) {
  const scaled = abs(numerator) * decimalScale
  const units = (scaled + denominator / 2n) / denominator
  const whole = units / decimalScale
  const tail = Number(units % decimalScale) / Number(decimalScale)
  const signedWhole =
    numerator < 0n && units > 0n ? (whole === 0n ? -0 : -whole) : whole
  const formatter = new Intl.NumberFormat(lang, {
    maximumFractionDigits: decimalPlaces,
    useGrouping: false,
  })
  const fractionalText = formatter
    .formatToParts(tail)
    .filter(({ type }) => type === "decimal" || type === "fraction")
    .map(({ value }) => value)
    .join("")
  const formatted = formatter.format(signedWhole) + fractionalText
  return scaled % denominator === 0n ? formatted : `≈ ${formatted}`
}

function calculate(
  first: Fraction,
  ...[operation, right]:
    | [operation: "simplify"]
    | [operation: Exclude<Operation, "simplify">, right: Fraction]
) {
  const steps: Step[] = []
  let raw = first

  if (operation !== "simplify") {
    const symbol = symbols[operation]
    if (operation === "add" || operation === "subtract") {
      const {
        denominator: common,
        leftNumerator,
        rightNumerator,
      } = commonDenominatorTerms(first, right)
      if (common !== first.denominator || common !== right.denominator) {
        steps.push({
          label: "commonDenominator",
          equation: `${leftNumerator}/${common} ${symbol} ${rightNumerator}/${common}`,
        })
      }
      raw = {
        numerator:
          operation === "add"
            ? leftNumerator + rightNumerator
            : leftNumerator - rightNumerator,
        denominator: common,
      }
      steps.push({
        label: "combine",
        equation: `(${leftNumerator} ${symbol} ${rightNumerator})/${common} = ${formatFraction(raw)}`,
      })
    } else {
      const factor =
        operation === "divide"
          ? fraction(right.denominator, right.numerator)
          : right
      if (operation === "divide") {
        steps.push({
          label: "reciprocal",
          equation: `${formatFraction(first)} × ${formatFraction(factor)}`,
        })
      }
      raw = {
        numerator: first.numerator * factor.numerator,
        denominator: first.denominator * factor.denominator,
      }
      steps.push({
        label: "combine",
        equation: `(${first.numerator} × ${factor.numerator})/(${first.denominator} × ${factor.denominator}) = ${formatFraction(raw)}`,
      })
    }
  }

  const divisor = gcd(raw.numerator, raw.denominator)
  const result = {
    numerator: raw.numerator / divisor,
    denominator: raw.denominator / divisor,
  }
  if (divisor > 1n) {
    steps.push({
      label: "reduce",
      equation: `(${raw.numerator} ÷ ${divisor})/(${raw.denominator} ÷ ${divisor}) = ${formatFraction(result)}`,
    })
  }
  return { result, steps }
}

export {
  calculate,
  formatDecimal,
  formatFraction,
  formatMixed,
  parseFraction,
  symbols,
}
export type { Operation }
