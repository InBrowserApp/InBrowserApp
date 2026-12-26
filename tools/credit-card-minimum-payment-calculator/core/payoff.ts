/// <reference lib="es2023.intl" />
import { parseDecimalText } from "@workspace/localized-number"

export const fields = ["balance", "rate", "percent", "floor"] as const
type Field = (typeof fields)[number]
export type Rule = "statement" | "plus"
type Terms = Record<Field, bigint>
type Problem = "amountError" | "rateError"

function parse(raw: string, key: Field, lang: string) {
  const percentage = key === "rate" || key === "percent"
  const error = percentage ? "rateError" : "amountError"
  const parsed =
    raw.length <= 32 &&
    !/[eE]/.test(raw) &&
    parseDecimalText(raw, lang, { allowGrouping: false })
  if (!parsed || parsed.kind !== "valid" || parsed.value.startsWith("-"))
    return error
  const [whole, fraction = ""] = parsed.value.split(".")
  const places = percentage ? 4 : 2
  if (fraction.length > places) return error
  const value = BigInt(whole! + fraction.padEnd(places, "0"))
  if (
    percentage
      ? value > 1_000_000n
      : value === 0n || value >= 100_000_000_000_000n
  )
    return error
  return value
}

// Amounts in cents, percentages in ten-thousandths. Round each charge half up.
function charge(balance: bigint, rate: bigint) {
  return (balance * rate + 6_000_000n) / 12_000_000n
}
function payment(
  balance: bigint,
  interest: bigint,
  { percent, floor }: Terms,
  rule: Rule
) {
  const due = balance + interest
  const base = rule === "plus" ? balance : due
  const share = (base * percent + 500_000n) / 1_000_000n
  const formula = rule === "plus" ? interest + share : share
  const amount = formula < floor ? floor : formula
  return amount > due ? due : amount
}

function simulate(terms: Terms, rule: Rule, fixed?: bigint) {
  let balance = terms.balance
  let interest = 0n
  for (let months = 1; months <= 1200; months++) {
    const fee = charge(balance, terms.rate)
    const amount = fixed ?? payment(balance, fee, terms, rule)
    if (amount <= fee) return "tooSmall" as const
    interest += fee
    balance += fee - amount
    if (balance <= 0n) return { months, interest }
  }
  return "tooLong" as const
}

export function calculate(
  input: Record<Field, string>,
  rule: Rule,
  lang: string
) {
  const errors: Partial<Record<Field, Problem>> = {}
  const terms: Partial<Terms> = {}
  for (const key of fields) {
    const raw = input[key].trim()
    if (!raw) continue
    const value = parse(raw, key, lang)
    if (typeof value === "string") errors[key] = value
    else terms[key] = value
  }
  const { balance, rate, percent, floor } = terms
  if (!balance || rate === undefined || percent === undefined || !floor)
    return { errors, result: null }
  const card = { balance, rate, percent, floor }
  const firstInterest = charge(balance, rate)
  const first = payment(balance, firstInterest, card, rule)
  const minimum = simulate(card, rule)
  const fixed = simulate(card, rule, first)
  const currency = new Intl.NumberFormat(lang, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
  const money = (n: bigint) => currency.format(`${n}e-2` as `${number}`)
  const number = new Intl.NumberFormat(lang)
  const plan = (value: typeof minimum) =>
    typeof value === "string"
      ? value
      : {
          months: number.format(value.months),
          interest: money(value.interest),
          total: money(card.balance + value.interest),
        }
  return {
    errors,
    result: {
      first: money(first),
      firstInterest: money(firstInterest),
      minimum: plan(minimum),
      fixed: plan(fixed),
      savings:
        typeof minimum === "string" || typeof fixed === "string"
          ? null
          : {
              sooner: number.format(minimum.months - fixed.months),
              saved: money(minimum.interest - fixed.interest),
            },
    },
  }
}
