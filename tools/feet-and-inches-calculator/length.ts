/// <reference lib="es2023.intl" />
import {
  abs,
  addFractions,
  subtractFractions,
  fraction,
  formatRecipeQuantity,
  parseFraction,
  type Fraction,
} from "@workspace/fraction-math"

export type Length = { feet: string; inches: string }
type ErrorKey = "feetError" | "inchesError" | "long" | "zero"
export function readLength({ feet, inches }: Length, lang: string) {
  const errors: Partial<Record<keyof Length, ErrorKey>> = {}
  const feetText = feet.trim()
  const inchText = inches.trim()
  let whole = 0n
  let part = fraction(0n, 1n)
  if (feet.length > 30) errors.feet = "long"
  else if (feetText) {
    const parsed = parseFraction(feetText, lang)
    if (!/^[+＋]?\p{Nd}+$/u.test(feetText) || parsed.kind !== "valid")
      errors.feet = "feetError"
    else whole = parsed.value.numerator
  }
  if (inches.length > 30) errors.inches = "long"
  else if (inchText) {
    const parsed = parseFraction(
      inchText.replace(/[¼½¾⅐-⅞]$/u, (d) => " " + d.normalize("NFKC")),
      lang
    )
    if (parsed.kind === "zeroDenominator") errors.inches = "zero"
    else if (parsed.kind !== "valid" || /[-−－]/.test(inchText))
      errors.inches = "inchesError"
    else part = parsed.value
  }
  return {
    errors,
    value:
      errors.feet || errors.inches || !(feetText || inchText)
        ? undefined
        : addFractions(fraction(whole * 12n, 1n), part),
  }
}

export function calculate(
  first: Fraction,
  second: Fraction,
  subtract: boolean,
  lang: string
) {
  const { numerator, denominator: d } = (
    subtract ? subtractFractions : addFractions
  )(first, second)
  const sign = numerator < 0n ? "−" : ""
  const n = abs(numerator)
  const feet = n / (12n * d)
  const inches = n % (12n * d)
  const mixed = (value: bigint) =>
    formatRecipeQuantity(fraction(value, d)) + " in"
  const primary = [feet && feet + " ft", (!feet || inches) && mixed(inches)]
    .filter(Boolean)
    .join(" ")
  const format = new Intl.NumberFormat(lang, {
    maximumFractionDigits: 6,
    useGrouping: false,
  })
  function decimal(a: bigint, b: bigint) {
    const scaled = a * 1000000n
    const digits = ((scaled + b / 2n) / b).toString().padStart(7, "0")
    const number = format.format(
      `${digits.slice(0, -6)}.${digits.slice(-6)}` as `${number}`
    )
    return (scaled % b ? "≈ " : "") + sign + number
  }
  return {
    primary: sign && feet && inches ? "−(" + primary + ")" : sign + primary,
    total: sign + mixed(n),
    decimal: decimal(n, d * 12n) + " ft",
    metric: decimal(n * 127n, d * 5n) + " mm",
  }
}
