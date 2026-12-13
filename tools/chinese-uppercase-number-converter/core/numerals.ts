import {
  DIGITS_SIMPLIFIED,
  GROUP_UNITS_SIMPLIFIED,
  GROUP_UNITS_TRADITIONAL,
  SMALL_UNITS,
} from "./conversion-constants"
import {
  convertIntegerPart,
  parseChineseIntegerPart,
} from "./conversion-helpers"
import type { NumberParseResult, UppercaseVariant } from "./conversion"

const digits = "零一二三四五六七八九"
const units = "十百千"

function ordinaryInteger(integer: string, traditional: boolean) {
  return convertIntegerPart(
    integer,
    [...digits],
    traditional ? GROUP_UNITS_TRADITIONAL : GROUP_UNITS_SIMPLIFIED,
    ["", ...units]
  ).replace(/^一十/, "十")
}

export function formatNumerals(
  parsed: NumberParseResult,
  variant: UppercaseVariant
) {
  const traditional = variant === "traditional"
  const sign =
    parsed.isNegative && (parsed.integer !== "0" || parsed.fraction !== "00")
      ? traditional
        ? "負"
        : "负"
      : ""
  const decimal = parsed.fractionRaw
    ? (traditional ? "點" : "点") +
      parsed.fractionRaw.replace(/\d/g, (n) => digits[Number(n)]!)
    : ""
  return {
    ordinary: sign + ordinaryInteger(parsed.integer, traditional) + decimal,
    digits:
      sign +
      (parsed.integerRaw + decimal)
        .replace(/\d/g, (n) => digits[Number(n)]!)
        .replaceAll("零", "〇"),
  }
}

// Map ordinary units onto the same four-digit groups used for currency.
// Check the spelling again to avoid guessing the value of shorthand such as 一百二.
function readInteger(text: string): string | null {
  const financial = text.replace(/[零一二三四五六七八九十百千]/g, (char) =>
    digits.includes(char)
      ? DIGITS_SIMPLIFIED[digits.indexOf(char)]!
      : SMALL_UNITS[units.indexOf(char) + 1]!
  )
  const value = parseChineseIntegerPart(financial)
  if (value === null) return null
  const integer = String(value)
  return ordinaryInteger(integer, false) === text.replace(/^一十/, "十")
    ? integer
    : null
}

function readDigits(text: string) {
  return text.replace(/./g, (char) => String(digits.indexOf(char)))
}

export function readNumerals(input: string, field: "digits" | "ordinary") {
  const text = input
    .replace(/\s/g, "")
    .replaceAll("〇", "零")
    .replaceAll("萬", "万")
    .replaceAll("億", "亿")
    .replace(/[两兩]/g, "二")
  if (!text) return ""
  const match =
    /^([負负]?)([零一二三四五六七八九十百千万亿兆]+)(?:[点點]([零一二三四五六七八九]+))?$/.exec(
      text
    )
  if (!match) return null
  const [, sign, whole, fraction] = match
  const integer =
    field === "ordinary"
      ? readInteger(whole!)
      : /[十百千万亿兆]/.test(whole!)
        ? null
        : readDigits(whole!)
  if (integer === null) return null
  return (
    (sign ? "-" : "") + integer + (fraction ? "." + readDigits(fraction) : "")
  )
}
