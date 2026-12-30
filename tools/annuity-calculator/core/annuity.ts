import { fixed, rounded, moneyFormatter } from "@workspace/cash-flows"
export const frequencies = { monthly: 12, quarterly: 4, annual: 1 }
export const amounts = ["payment", "present", "future"] as const
type Amount = (typeof amounts)[number]
export type Inputs = {
  known: Amount
  amount: string
  rate: string
  count: string
  frequency: keyof typeof frequencies
  timing: "begin" | "end"
}
export const blank: Inputs = {
  known: "payment",
  amount: "",
  rate: "",
  count: "",
  frequency: "monthly",
  timing: "end",
}
export const example: Inputs = {
  ...blank,
  amount: "100",
  rate: "10",
  count: "3",
  frequency: "annual",
}

export function calculate(input: Inputs, lang: string) {
  const errors: Partial<Record<"amount" | "rate" | "count", true>> = {}
  const frequency = frequencies[input.frequency]
  const amount = fixed(input.amount, lang, 2)
  const rate = fixed(input.rate, lang, 4)
  const count = fixed(input.count, lang, 0)
  if (input.amount.trim() && (amount === null || amount <= 0n))
    errors.amount = true
  if (input.rate.trim() && (rate === null || rate < 0n || rate > 1000000n))
    errors.rate = true
  if (
    input.count.trim() &&
    (count === null || count < 1n || count > BigInt(100 * frequency))
  )
    errors.count = true
  if (
    amount === null ||
    rate === null ||
    count === null ||
    Object.keys(errors).length
  )
    return { errors, result: null }

  // With periodic growth a/b, the annuity factors are sum/a^n and sum/b^n.
  // The power difference is exactly divisible by a-b, even for tiny rates.
  const b = 1000000n * BigInt(frequency)
  const a = b + rate
  const growth = rate ? a ** count : 1n
  const scale = rate ? b ** count : 1n
  const sum = rate
    ? ((growth - scale) / rate) * (input.timing === "begin" ? a : b)
    : count
  const money = moneyFormatter(lang)
  function format(n: bigint, d: bigint) {
    const cents = rounded(n, d)
    return cents ? money(cents) : "< " + money(1n)
  }
  // Each equivalent amount times its denominator gives the same numerator.
  const value =
    amount * { payment: sum, present: growth, future: scale }[input.known]
  return {
    errors,
    result: {
      payment: format(value, sum),
      present: format(value, growth),
      future: format(value, scale),
      total: format(value * count, sum),
    },
  }
}
