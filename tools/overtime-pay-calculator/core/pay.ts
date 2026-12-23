import { parseDecimalText } from "@workspace/localized-number"

export const fields = ["rate", "hours", "threshold", "multiplier"] as const
type Field = (typeof fields)[number]
export type Entries = Record<Field, string>
type Issue = "rateError" | "timeError" | "multiplierError"

export const isTime = (key: Field) => key === "hours" || key === "threshold"

// 300 ticks per hour represent both minutes and hundredths of an hour exactly.
function parse(text: string, lang: string, time: boolean) {
  const decimal = (part: string) =>
    parseDecimalText(part, lang, { allowGrouping: false })
  if (time && text.includes(":")) {
    const parts = text.split(":")
    if (parts.length !== 2) return null
    const h = decimal(parts[0]!),
      m = decimal(parts[1]!)
    if (
      h.kind !== "valid" ||
      m.kind !== "valid" ||
      !/^\d{1,3}$/.test(h.value) ||
      !/^[0-5]\d$/.test(m.value)
    )
      return null
    return Number(h.value) * 300 + Number(m.value) * 5
  }
  const n = decimal(text)
  if (n.kind !== "valid" || !/^\+?\d{1,7}(?:\.\d{0,2})?$/.test(n.value))
    return null
  const hundredths = Math.round(Number(n.value) * 100)
  return time ? hundredths * 3 : hundredths
}
export function calculate(input: Entries, lang: string) {
  const errors: Partial<Record<Field, Issue>> = {}
  function read(key: Field, min: number, max: number, issue: Issue) {
    const text = input[key].trim()
    if (!text) return null
    const n = text.length > 24 ? null : parse(text, lang, isTime(key))
    if (n === null || n < min || n > max) {
      errors[key] = issue
      return null
    }
    return n
  }
  const rate = read("rate", 1, 100000000, "rateError")
  const hours = read("hours", 0, 168 * 300, "timeError")
  const threshold = read("threshold", 0, 168 * 300, "timeError")
  const multiplier = read("multiplier", 100, 1000, "multiplierError")
  if (
    rate === null ||
    hours === null ||
    threshold === null ||
    multiplier === null
  )
    return { errors, result: null }
  const regular = Math.min(hours, threshold)
  const overtime = hours - regular
  // Both the rate and multiplier are in hundredths. Round each pay line once.
  const pay = (ticks: number, factor: number) =>
    Number((BigInt(ticks) * BigInt(rate) * BigInt(factor) + 15000n) / 30000n)
  const regularPay = pay(regular, 100)
  const overtimePay = pay(overtime, multiplier)
  const money = new Intl.NumberFormat(lang, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
  const duration = (ticks: number) =>
    (ticks / 300).toLocaleString(lang, { maximumFractionDigits: 5 })
  return {
    errors,
    result: {
      gross: money.format((regularPay + overtimePay) / 100),
      regular: duration(regular),
      regularPay: money.format(regularPay / 100),
      overtime: duration(overtime),
      overtimeRate: ((rate * multiplier) / 10000).toLocaleString(lang, {
        minimumFractionDigits: 2,
        maximumFractionDigits: 4,
      }),
      overtimePay: money.format(overtimePay / 100),
      premium: money.format(pay(overtime, multiplier - 100) / 100),
    },
  }
}
