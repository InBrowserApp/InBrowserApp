import { parseDecimalText } from "@workspace/localized-number"

const small =
  "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split(
    " "
  )
const tens = [
  "",
  "",
  "twenty",
  "thirty",
  "forty",
  "fifty",
  "sixty",
  "seventy",
  "eighty",
  "ninety",
]
const scales = [
  "",
  "thousand",
  "million",
  "billion",
  "trillion",
  "quadrillion",
  "quintillion",
]

const maxIntegerDigits = scales.length * 3
const maxFractionDigits = 20

function group(n: number, british: boolean): string {
  if (n < 20) return small[n]!
  if (n < 100)
    return tens[Math.floor(n / 10)]! + (n % 10 ? "-" + small[n % 10] : "")
  const hundreds = small[Math.floor(n / 100)] + " hundred"
  return n % 100
    ? hundreds + (british ? " and " : " ") + group(n % 100, british)
    : hundreds
}

// Only convert three digits at a time so large inputs stay exact.
function cardinal(digits: string, british: boolean) {
  const words: string[] = []
  for (let end = digits.length, scale = 0; end > 0; end -= 3, scale++) {
    const n = Number(digits.slice(Math.max(0, end - 3), end))
    if (!n) continue
    const and = british && !scale && n < 100 && end > 3
    words.unshift(
      (and ? "and " : "") +
        group(n, british) +
        (scale ? " " + scales[scale] : "")
    )
  }
  return words.join(" ") || "zero"
}

export function convert(input: string, lang: string) {
  const text = input.trim()
  if (!text) return { error: "empty" } as const
  // Allow room for direction marks around localized signs before parsing.
  if (text.length > 64) return { error: "limit" } as const
  const parsed = parseDecimalText(
    text
      .replace("−", "-")
      .replace(/[０-９．，＋－]/g, (c) => c.normalize("NFKC")),
    lang,
    { allowGrouping: false }
  )
  if (parsed.kind !== "valid" || /[eE]/.test(parsed.value))
    return { error: "invalid" } as const
  const [whole, fraction = ""] = parsed.value.replace(/^[+-]/, "").split(".")
  if (whole!.length > maxIntegerDigits || fraction.length > maxFractionDigits)
    return { error: "limit" } as const
  const digits = whole!.replace(/^0+(?=\d)/, "")
  const negative = parsed.value.startsWith("-") && /[1-9]/.test(parsed.value)
  const sign = negative ? "minus " : ""
  const decimal = fraction
    ? " point " + Array.from(fraction, (d) => small[Number(d)]).join(" ")
    : ""
  const integer = cardinal(digits, false)
  const us = sign + integer + decimal
  const uk = sign + cardinal(digits, true) + decimal
  if (negative || /[1-9]/.test(fraction.slice(2))) return { us, uk }
  const cents = fraction.slice(0, 2).padEnd(2, "0")
  const usd =
    integer +
    (digits === "1" ? " dollar" : " dollars") +
    " and " +
    group(Number(cents), false) +
    (cents === "01" ? " cent" : " cents")
  const check =
    integer[0]!.toUpperCase() + integer.slice(1) + " and " + cents + "/100"
  return { us, uk, usd, check }
}
