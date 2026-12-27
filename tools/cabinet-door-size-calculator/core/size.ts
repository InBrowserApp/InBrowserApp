import {
  addFractions,
  subtractFractions,
  multiplyFractions,
  parseUnsignedQuantity,
  reduceFraction,
  formatRecipeQuantity,
  fraction,
  type Fraction,
} from "@workspace/fraction-math"

export type Unit = "mm" | "inch"
export const example = {
  mm: { width: "600", height: "720", overlap: "12", clearance: "2", gap: "2" },
  inch: {
    width: "24",
    height: "30",
    overlap: "1/2",
    clearance: "1/16",
    gap: "1/8",
  },
}
export type Field = keyof typeof example.mm

function measurement(text: string, lang: string) {
  if (text.length > 24) return
  const parsed = parseUnsignedQuantity(text, lang)
  if (parsed.kind === "valid" && parsed.value.numerator > 0n)
    return reduceFraction(parsed.value)
  return undefined
}

export function calculate(
  input: Record<Field, string>,
  pair: boolean,
  inset: boolean,
  lang: string
) {
  const edge = inset ? "clearance" : "overlap"
  const width = measurement(input.width, lang)
  const height = measurement(input.height, lang)
  const allowance = measurement(input[edge], lang)
  const gap = pair ? measurement(input.gap, lang) : fraction(0n, 1n)
  if (!width || !height || !allowance || !gap) {
    return {
      error: "invalid",
      invalid: [
        !width && "width",
        !height && "height",
        !allowance && edge,
        !gap && "gap",
      ],
    } as const
  }
  const adjust = inset ? subtractFractions : addFractions
  const both = multiplyFractions(allowance, fraction(2n, 1n))
  const span = subtractFractions(adjust(width, both), gap)
  const h = adjust(height, both)
  if (span.numerator <= 0n || h.numerator <= 0n)
    return { error: "tooSmall" } as const
  return {
    width: pair ? multiplyFractions(span, fraction(1n, 2n)) : span,
    height: h,
  }
}

export function dimensions(
  width: Fraction,
  height: Fraction,
  unit: Unit,
  lang: string
) {
  const factor = unit === "mm" ? fraction(5n, 127n) : fraction(127n, 5n)
  const decimal = new Intl.NumberFormat(lang, {
    maximumFractionDigits: 5,
    useGrouping: false,
  })
  function exact(v: Fraction) {
    if (
      unit === "mm" &&
      100000n % v.denominator === 0n &&
      v.numerator < 10n ** 14n
    )
      return decimal.format(Number(v.numerator) / Number(v.denominator))
    return formatRecipeQuantity(v)
  }
  function converted(value: Fraction) {
    const v = multiplyFractions(value, factor)
    const number = Number(v.numerator) / Number(v.denominator)
    return number < 0.00001 ? number.toExponential(3) : decimal.format(number)
  }
  return {
    size:
      exact(width) + " × " + exact(height) + (unit === "mm" ? " mm" : " in"),
    other:
      "≈ " +
      converted(width) +
      " × " +
      converted(height) +
      (unit === "mm" ? " in" : " mm"),
  }
}
