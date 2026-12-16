import { parseDecimalText } from "@workspace/localized-number"

const raised = "⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺"
const plain = "0123456789-+"

function normalizePower(text: string) {
  const normalized = text.replaceAll("−", "-")
  const [base = "", power, extra] = normalized.split(/[×xX*·]/, 3)
  if (extra !== undefined) return null
  const match =
    /^([+-]?)(?:10|١٠|१०)(?:\s*\^\s*([+-]?\p{Nd}+)|([⁺⁻]?[⁰¹²³⁴⁵⁶⁷⁸⁹]+))$/u.exec(
      (power ?? base).trim()
    )
  if (!match) return power === undefined ? base : null
  if (power !== undefined && (match[1] || /[eE]/.test(base))) return null
  const coefficient = power === undefined ? match[1] + "1" : base.trim()
  const exponent =
    match[2] ?? Array.from(match[3]!, (c) => plain[raised.indexOf(c)]).join("")
  return coefficient + "e" + exponent
}

export function decimalMark(lang: string) {
  return new Intl.NumberFormat(lang)
    .formatToParts(1.1)
    .find((part) => part.type === "decimal")!.value
}

export function convert(input: string, lang: string) {
  const raw = input.trim()
  if (!raw) return null
  if (raw.length > 12000) return "limit"
  const normalized = normalizePower(raw)
  if (!normalized) return "invalid"
  const options = { allowGrouping: false, allowOutOfRange: true }
  const local = parseDecimalText(normalized, lang, options)
  const parsed =
    local.kind === "valid" ? local : parseDecimalText(normalized, "en", options)
  if (parsed.kind !== "valid") return "invalid"

  const [mantissa, power = "0"] = parsed.value
    .replace(/^[+-]/, "")
    .split(/[eE]/)
  const [whole, fraction = ""] = mantissa!.split(".")
  const unpadded = (whole + fraction).replace(/^0+/, "")
  // Locate the point before discarding insignificant trailing zeros.
  const exponent = unpadded
    ? Number(power) + unpadded.length - fraction.length - 1
    : 0
  if (Math.abs(exponent) > 10000) return "limit"
  let end = unpadded.length
  while (unpadded[end - 1] === "0") end--
  const digits = unpadded.slice(0, end) || "0"
  const sign = unpadded && parsed.value.startsWith("-") ? "-" : ""
  const mark = decimalMark(lang)
  function place(point: number, separator = mark) {
    if (point <= 0) return sign + "0" + separator + "0".repeat(-point) + digits
    if (point >= digits.length) return sign + digits.padEnd(point, "0")
    return sign + digits.slice(0, point) + separator + digits.slice(point)
  }
  function scientific(power: number) {
    const sup = Array.from(String(power), (c) => raised[plain.indexOf(c)]).join(
      ""
    )
    return place(exponent - power + 1) + " × 10" + sup
  }
  return {
    decimal: place(exponent + 1),
    scientific: scientific(exponent),
    e: place(1, ".") + "E" + exponent,
    engineering: scientific(Math.floor(exponent / 3) * 3),
  }
}
