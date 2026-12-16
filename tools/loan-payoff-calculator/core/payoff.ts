/// <reference lib="es2023.intl" />
import { parseDecimalText } from "@workspace/localized-number"

export const fields = ["balance", "rate", "payment", "extra"] as const
export type Field = (typeof fields)[number]
type ErrorKey = "invalid" | "amountError" | "rateError" | "positive"

// Work in cents. Rate is an annual percentage with four decimal places.
function monthlyInterest(balance: bigint, rate: bigint) {
  return (balance * rate + 6_000_000n) / 12_000_000n
}

function simulate(balance: bigint, rate: bigint, payment: bigint) {
  let interest = 0n
  for (let months = 1; months <= 1200; months++) {
    const charge = monthlyInterest(balance, rate)
    if (payment <= charge) return "tooSmall" as const
    interest += charge
    balance += charge
    if (balance <= payment) return { months, interest, final: balance }
    balance -= payment
  }
  return "tooLong" as const
}

export function calculate(input: Record<Field, string>, lang: string) {
  const errors: Partial<Record<Field, ErrorKey>> = {}
  function read(key: Field) {
    const raw = input[key].trim().replaceAll("−", "-")
    if (!raw) return key === "extra" ? 0n : undefined
    const parsed =
      raw.length > 32 || /[eE]/.test(raw)
        ? null
        : parseDecimalText(raw, lang, { allowGrouping: false })
    if (parsed?.kind !== "valid") {
      errors[key] = "invalid"
      return
    }
    const [whole, fraction = ""] = parsed.value.split(".")
    const places = key === "rate" ? 4 : 2
    const n = Number(parsed.value)
    if (
      n < 0 ||
      fraction.length > places ||
      (key === "rate" ? n > 100 : n >= 1e12)
    ) {
      errors[key] = key === "rate" ? "rateError" : "amountError"
      return
    }
    if (n === 0 && (key === "balance" || key === "payment")) {
      errors[key] = "positive"
      return
    }
    return BigInt(whole + fraction.padEnd(places, "0"))
  }
  const balance = read("balance")
  const rate = read("rate")
  const payment = read("payment")
  const extra = read("extra")
  if (!balance || rate === undefined || !payment || extra === undefined)
    return { errors, result: null }
  const currency = new Intl.NumberFormat(lang, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
  const money = (n: bigint) => currency.format(`${n}e-2` as `${number}`)
  const number = new Intl.NumberFormat(lang)
  const regular = simulate(balance, rate, payment)
  const faster = extra ? simulate(balance, rate, payment + extra) : null
  const column = (plan: typeof regular, monthly: bigint) => {
    if (typeof plan === "string") return null
    return {
      monthly: money(monthly),
      months: number.format(plan.months),
      final: money(plan.final),
      interest: money(plan.interest),
      total: money(balance + plan.interest),
    }
  }
  return {
    errors,
    result: {
      regular: column(regular, payment),
      faster: faster ? column(faster, payment + extra) : null,
      problem: typeof regular === "string" ? regular : null,
      extraProblem: typeof faster === "string" ? faster : null,
      firstInterest: money(monthlyInterest(balance, rate)),
      savings:
        faster && typeof faster !== "string" && typeof regular !== "string"
          ? {
              sooner: number.format(regular.months - faster.months),
              saved: money(regular.interest - faster.interest),
            }
          : null,
    },
  }
}
