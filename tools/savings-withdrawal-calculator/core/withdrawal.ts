import { parseDecimalText } from "@workspace/localized-number"

export const fields = ["balance", "payment", "rate", "increase"] as const
export type Field = (typeof fields)[number]
type ErrorKey = "invalid" | "amountError" | "rateError"

export function calculate(input: Record<Field, string>, lang: string) {
  const errors: Partial<Record<Field, ErrorKey>> = {}
  function read(key: Field) {
    const raw = input[key].trim().replaceAll("−", "-")
    if (!raw) return key === "increase" ? 0n : undefined
    const parsed =
      raw.length > 32 || /[eE]/.test(raw)
        ? null
        : parseDecimalText(raw, lang, { allowGrouping: false })
    if (parsed?.kind !== "valid") {
      errors[key] = "invalid"
      return
    }
    const percent = key === "rate" || key === "increase"
    const places = percent ? 4 : 2
    const [whole, fraction = ""] = parsed.value.split(".")
    const n = Number(parsed.value)
    if (
      fraction.length > places ||
      (percent ? n < 0 || n > 100 : n <= 0 || n >= 1e12)
    ) {
      errors[key] = percent ? "rateError" : "amountError"
      return
    }
    return BigInt(whole + fraction.padEnd(places, "0"))
  }
  const initial = read("balance")
  const monthly = read("payment")
  const rate = read("rate")
  const increase = read("increase")
  if (!initial || !monthly || rate === undefined || increase === undefined)
    return { errors, result: null }
  // Amounts are cents. One percentage point is 10,000 rate units.
  let balance = initial,
    payment = monthly,
    interest = 0n,
    partial = 0n,
    full = 0
  const years = []
  for (let year = 1; year <= 100 && balance > 0n; year++) {
    if (year > 1) payment += (payment * increase + 500000n) / 1000000n
    const opening = balance
    let earned = 0n
    for (let month = 0; month < 12 && balance > 0n; month++) {
      const credit = (balance * rate + 6000000n) / 12000000n
      earned += credit
      balance += credit
      if (balance < payment) {
        partial = balance
        balance = 0n
      } else {
        balance -= payment
        full++
      }
    }
    interest += earned
    years.push({
      year,
      earned,
      withdrawn: opening + earned - balance,
      closing: balance,
    })
  }
  return {
    errors,
    result: {
      full,
      partial,
      final: balance || partial ? 0n : payment,
      interest,
      total: initial + interest - balance,
      remaining: balance,
      years,
    },
  }
}
