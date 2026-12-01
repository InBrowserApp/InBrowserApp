import { parseDecimalText } from "@workspace/localized-number"

type Fraction = { numerator: bigint; denominator: bigint }
type Operation = "add" | "subtract" | "multiply" | "divide" | "simplify"
type Step = {
  label: "rewrite" | "commonDenominator" | "reciprocal" | "combine" | "reduce"
  equation: string
}

const symbols = { add: "+", subtract: "−", multiply: "×", divide: "÷" }
const integerPattern = /^[+-]?\d+$/
const decimalPattern = /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/
const decimalPlaces = 12
const decimalScale = 10n ** BigInt(decimalPlaces)

function abs(value: bigint) {
  return value < 0n ? -value : value
}

function gcd(left: bigint, right: bigint): bigint {
  let a = abs(left)
  let b = abs(right)
  while (b !== 0n) {
    const remainder = a % b
    a = b
    b = remainder
  }
  return a
}

function fraction(numerator: bigint, denominator: bigint): Fraction {
  return denominator < 0n
    ? { numerator: -numerator, denominator: -denominator }
    : { numerator, denominator }
}

function decimalText(input: string, lang: string): string | undefined {
  if (decimalPattern.test(input)) return input
  if (!/^[+-]?\p{Nd}*(?:[.,٫]\p{Nd}*)?$/u.test(input)) return
  const parsed = parseDecimalText(input, lang)
  if (parsed.kind !== "valid") return
  if (/[.,٫]/.test(input) && !parsed.value.includes(".")) return
  return parsed.value
}

function parseFraction(input: string, lang: string) {
  const text = input
    .replace(/[０-９＋－／．]/g, (character) => character.normalize("NFKC"))
    .replaceAll(/[⁄∕]/g, "/")
    .replaceAll("−", "-")
    .replaceAll(/\p{Bidi_Control}/gu, "")
    .trim()
  if (!text) return { kind: "empty" } as const

  if (!text.includes("/")) {
    const decimal = decimalText(text, lang)
    if (decimal === undefined) return { kind: "invalid" } as const
    const [whole, digits = ""] = decimal.split(".")
    const value = fraction(BigInt(whole + digits), 10n ** BigInt(digits.length))
    return { kind: "valid", value, text } as const
  }

  const pieces = text.split("/")
  if (pieces.length !== 2) return { kind: "invalid" } as const
  const left = pieces[0]!.trim().split(/\s+/)
  const denominatorText = decimalText(pieces[1]!.trim(), lang)
  const numeratorText = decimalText(left.at(-1)!, lang)
  if (
    left.length > 2 ||
    numeratorText === undefined ||
    denominatorText === undefined ||
    !integerPattern.test(numeratorText) ||
    !integerPattern.test(denominatorText)
  ) {
    return { kind: "invalid" } as const
  }

  const denominator = BigInt(denominatorText)
  let numerator = BigInt(numeratorText)
  if (denominator === 0n) return { kind: "zeroDenominator" } as const

  if (left.length === 2) {
    const whole = decimalText(left[0]!, lang)
    if (
      whole === undefined ||
      !integerPattern.test(whole) ||
      /^[+-]/.test(numeratorText) ||
      /^[+-]/.test(denominatorText) ||
      numerator >= denominator
    ) {
      return { kind: "invalid" } as const
    }
    numerator = abs(BigInt(whole)) * denominator + numerator
    if (whole.startsWith("-")) numerator = -numerator
  }
  return {
    kind: "valid",
    value: fraction(numerator, denominator),
    text,
  } as const
}

function formatFraction(value: Fraction) {
  return value.denominator === 1n
    ? String(value.numerator)
    : `${value.numerator}/${value.denominator}`
}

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
      const common =
        (first.denominator / gcd(first.denominator, right.denominator)) *
        right.denominator
      const leftNumerator = first.numerator * (common / first.denominator)
      const rightNumerator = right.numerator * (common / right.denominator)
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
