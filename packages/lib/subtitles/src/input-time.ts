import { parseDecimalText } from "@workspace/localized-number"
import { parseTime } from "./time"

const decimal = /^\d+(?:\.\d{1,3})?$/

function timePart(raw: string, language: string) {
  const text = raw.trim()
  const portable = text.replace(",", ".")
  if (decimal.test(portable)) return portable
  const localized = parseDecimalText(text, language)
  if (localized.kind === "valid" && decimal.test(localized.value))
    return localized.value

  // A pasted time can mix local digits with a portable decimal separator.
  const parts = /^(\p{Decimal_Number}+)[.,](\p{Decimal_Number}{1,3})$/u.exec(
    text
  )
  if (!parts) return undefined
  const whole = parseDecimalText(parts[1]!, language)
  const fraction = parseDecimalText(parts[2]!, language)
  if (whole.kind === "valid" && fraction.kind === "valid")
    return `${whole.value}.${fraction.value.padStart([...parts[2]!].length, "0")}`
  return undefined
}

export function parseInputTime(input: string, language: string) {
  const parts = input
    .normalize("NFKC")
    .split(":")
    .map((part) => timePart(part, language))
  const seconds = parts.at(-1)
  if (!seconds || parts.length > 3 || parts.some((part) => part === undefined))
    return undefined
  try {
    const [whole, fraction] = seconds.split(".")
    const clockSeconds = String(Number(whole)).padStart(2, "0")
    const normalized = fraction ? `${clockSeconds}.${fraction}` : clockSeconds
    const value =
      parts.length === 1
        ? Number(whole) * 1000 + Number((fraction ?? "").padEnd(3, "0"))
        : parseTime([...parts.slice(0, -1), normalized].join(":"))
    const rounded = Math.round(value)
    return Number.isSafeInteger(rounded) ? rounded : undefined
  } catch {
    return undefined
  }
}
