import { parseDecimalText } from "@workspace/localized-number"

const fields = [
  "balance",
  "rate",
  "payment",
  "fee",
  "intro",
  "months",
  "after",
] as const
type Field = (typeof fields)[number]
export type InputValues = Record<Field, string>

function parse(raw: string, key: Field, lang: string) {
  const limit =
    key === "months" ? 0 : key === "balance" || key === "payment" ? 2 : 4
  const parsed = parseDecimalText(raw, lang, { allowGrouping: limit === 2 })
  const problem =
    limit === 0 ? "monthsError" : limit === 2 ? "amountError" : "rateError"
  if (parsed.kind !== "valid" || !/^\d+(?:\.\d*)?$/.test(parsed.value))
    return problem
  const [, fraction = ""] = parsed.value.split(".")
  const value = Number(parsed.value)
  if (fraction.length > limit) return problem
  if (key === "months") return value >= 1 && value <= 60 ? value : "monthsError"
  if (limit === 2 ? value <= 0 || value >= 1e9 : value > 100) return problem
  return Math.round(value * 10 ** limit)
}

// Balances in cents, rates in ten-thousandths of a percent.
function charge(balance: bigint, rate: bigint) {
  return (balance * rate + 6000000n) / 12000000n
}
function schedule(
  balance: bigint,
  payment: bigint,
  regular: bigint,
  months = 0,
  intro = 0n
) {
  const principal = balance
  let interest = 0n
  let remaining = balance
  for (let i = 1; i <= 1200; i++) {
    const cost = charge(balance, i <= months ? intro : regular)
    if (i > months && cost >= payment)
      return { remaining, plan: "small" as const }
    interest += cost
    balance += cost - payment
    if (i <= months) remaining = balance > 0n ? balance : 0n
    if (balance <= 0n)
      return {
        remaining,
        plan: { duration: i, interest, total: principal + interest },
      }
  }
  return { remaining, plan: "long" as const }
}

// Monthly rounding can move the minimum payment a cent away from the annuity formula.
function target(balance: bigint, months: number, rate: bigint) {
  let low = 1n
  let high = balance + charge(balance, rate)
  while (low < high) {
    const payment = (low + high) / 2n
    let due = balance
    for (let i = 0; i < months && due > 0n; i++)
      due += charge(due, rate) - payment
    if (due > 0n) low = payment + 1n
    else high = payment
  }
  return low
}

export function compare(input: InputValues, lang: string) {
  const errors: Partial<
    Record<Field, "amountError" | "monthsError" | "rateError">
  > = {}
  const values: Partial<Record<Field, number>> = {}
  for (const key of fields) {
    if (!input[key].trim()) continue
    const n = parse(input[key], key, lang)
    if (typeof n === "number") values[key] = n
    else errors[key] = n
  }
  const { balance, rate, payment, fee, intro, months, after } = values
  if (
    !balance ||
    !payment ||
    !months ||
    rate === undefined ||
    fee === undefined ||
    intro === undefined ||
    after === undefined
  )
    return { errors, result: null }
  const start = BigInt(balance)
  const pay = BigInt(payment)
  const feeAmount = (start * BigInt(fee) + 500000n) / 1000000n
  const transferred = start + feeAmount
  const keep = schedule(start, pay, BigInt(rate)).plan
  const { remaining, plan: move } = schedule(
    transferred,
    pay,
    BigInt(after),
    months,
    BigInt(intro)
  )
  const savings =
    typeof keep === "string" || typeof move === "string"
      ? null
      : keep.total - move.total
  return {
    errors,
    result: {
      feeAmount,
      remaining,
      target: target(transferred, months, BigInt(intro)),
      keep,
      move,
      savings,
    },
  }
}
