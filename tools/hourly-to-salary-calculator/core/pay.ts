/// <reference lib="es2023.intl" />
import { parseDecimalText } from "@workspace/localized-number"

export const periods = [
  "hourly",
  "weekly",
  "biweekly",
  "semimonthly",
  "monthly",
  "annual",
] as const
export type Period = (typeof periods)[number]
export type Schedule = { amount: string; hours: string; weeks: string }
type Field = keyof Schedule

export function calculate(input: Schedule, period: Period, lang: string) {
  const errors: Partial<Record<Field, `${Field}Error`>> = {}
  function read(key: Field, max: bigint) {
    let text = input[key].replace(/\p{Bidi_Control}/gu, "").trim()
    if (!text) return null
    // Accept pasted space separators only where the locale groups with spaces.
    if (key === "amount" && /\s/.test(text)) {
      const group = new Intl.NumberFormat(lang)
        .formatToParts(12345)
        .find((p) => p.type === "group")!.value
      if (!group.trim()) text = text.replace(/[ \u00a0\u202f]/g, group)
    }
    // A fractional amount such as 0,125 must never turn into 125.
    const options = {
      allowGrouping: key === "amount" && !/^\+?[0٠०]/u.test(text),
    }
    const local = parseDecimalText(text, lang, options)
    const parsed =
      local.kind === "valid"
        ? local
        : parseDecimalText(text, "en", { allowGrouping: false })
    if (
      parsed.kind === "valid" &&
      /^\+?\d{1,12}(?:\.\d{0,2})?$/.test(parsed.value)
    ) {
      const [whole, part = ""] = parsed.value.split(".")
      const n = BigInt(whole + part.padEnd(2, "0"))
      if (n <= max && (key === "amount" || n > 0n)) return n
    }
    errors[key] = `${key}Error`
    return null
  }
  const amount = read("amount", 99999999999999n)
  const hours = read("hours", 16800n)
  const weeks = read("weeks", 5200n)
  if (amount === null || hours === null || weeks === null)
    return { errors, result: null }

  // Periods per year, scaled by 10,000 because both schedule inputs have two decimal places.
  const counts = {
    hourly: hours * weeks,
    weekly: weeks * 100n,
    biweekly: weeks * 50n,
    semimonthly: 240000n,
    monthly: 120000n,
    annual: 10000n,
  }
  const annual = amount * counts[period]
  const money = new Intl.NumberFormat(lang, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
  const annualHours = new Intl.NumberFormat(lang, {
    maximumFractionDigits: 4,
  }).format(Number(counts.hourly) / 10000)
  function pay(key: Period) {
    const divisor = counts[key]
    const cents = (annual + divisor / 2n) / divisor
    return money.format(`${cents}e-2` as `${number}`)
  }
  return { errors, result: { annualHours, pay } }
}
