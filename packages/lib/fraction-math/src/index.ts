import { parseDecimalText } from "@workspace/localized-number"

type Fraction = { numerator: bigint; denominator: bigint }

const integerPattern = /^[+-]?\d+$/
const decimalPattern = /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/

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

const recipeQuantityLimit = 30

function parseUnsignedQuantity(text: string, lang: string) {
  if (/[-−－]/u.test(text)) return { kind: "invalid" } as const
  // Separate the whole part before expanding 1½ into 1 1/2.
  const normalized = text
    .trim()
    .replace(/[๐-๙]/g, (d) => String(d.charCodeAt(0) - 0xe50))
    .replace(/[¼½¾⅐-⅞]$/u, (d) => " " + d.normalize("NFKC"))
  // A dot may group thousands in a pasted quantity such as German 1.000 g.
  if (
    /^\+?[1-9]\d{0,2}\.\d{3}$/.test(normalized.normalize("NFKC")) &&
    new Intl.NumberFormat(lang)
      .formatToParts(10000)
      .some((p) => p.type === "group" && p.value === ".")
  )
    return { kind: "invalid" } as const
  return parseFraction(normalized, lang)
}

function parseRecipeQuantity(text: string, lang: string) {
  if (text.length > recipeQuantityLimit) return null
  const parsed = parseUnsignedQuantity(text, lang)
  return parsed.kind === "valid" && parsed.value.numerator > 0n
    ? parsed.value
    : null
}

function formatRecipeQuantity({ numerator: n, denominator: d }: Fraction) {
  const whole = n / d
  const left = n % d
  if (!left) return String(whole)
  return (whole ? whole + " " : "") + left + "/" + d
}

function formatFraction(value: Fraction) {
  return value.denominator === 1n
    ? String(value.numerator)
    : `${value.numerator}/${value.denominator}`
}

function commonDenominatorTerms(first: Fraction, second: Fraction) {
  const denominator =
    (first.denominator / gcd(first.denominator, second.denominator)) *
    second.denominator
  return {
    denominator,
    leftNumerator: first.numerator * (denominator / first.denominator),
    rightNumerator: second.numerator * (denominator / second.denominator),
  }
}

function reduceFraction(value: Fraction): Fraction {
  const divisor = gcd(value.numerator, value.denominator)
  return fraction(value.numerator / divisor, value.denominator / divisor)
}

function addFractions(first: Fraction, second: Fraction) {
  const { denominator, leftNumerator, rightNumerator } = commonDenominatorTerms(
    first,
    second
  )
  return reduceFraction({
    numerator: leftNumerator + rightNumerator,
    denominator,
  })
}

function subtractFractions(first: Fraction, second: Fraction) {
  return addFractions(first, {
    numerator: -second.numerator,
    denominator: second.denominator,
  })
}

function multiplyFractions(first: Fraction, second: Fraction) {
  return reduceFraction({
    numerator: first.numerator * second.numerator,
    denominator: first.denominator * second.denominator,
  })
}

function divideFractions(first: Fraction, second: Fraction) {
  return multiplyFractions(
    first,
    fraction(second.denominator, second.numerator)
  )
}

export {
  abs,
  addFractions,
  commonDenominatorTerms,
  divideFractions,
  formatFraction,
  fraction,
  gcd,
  multiplyFractions,
  parseFraction,
  parseUnsignedQuantity,
  parseRecipeQuantity,
  formatRecipeQuantity,
  recipeQuantityLimit,
  reduceFraction,
  subtractFractions,
}
export type { Fraction }
