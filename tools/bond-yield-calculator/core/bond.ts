/// <reference lib="es2023.intl" />
import { parseDecimalText } from "@workspace/localized-number"

export const periods = { annual: 1, semiannual: 2, quarterly: 4 }
export const fields = ["price", "face", "rate", "frequency", "years"] as const
type Field = Exclude<(typeof fields)[number], "frequency">
export type Entries = Record<Field, string> & {
  frequency: keyof typeof periods
}
const inputScale = 10_000n
const scale = 100n * inputScale // 0.0001 percentage points

// Search for the annual yield in half-steps. The present value strictly
// decreases as the discount rate increases, even for a zero-coupon bond.
function solve(
  price: bigint,
  face: bigint,
  coupon: bigint,
  count: bigint,
  frequency: bigint
) {
  const base = frequency * scale
  const denominator = base * 2n
  const power = denominator ** count
  const total = face + coupon * count
  function balance(rate: bigint) {
    if (rate === 0n) return total - price
    const q = (denominator + rate) ** count
    // Multiply the PV equation by q. Sum equal coupons as a geometric series.
    return (
      face * power + coupon * denominator * ((q - power) / rate) - price * q
    )
  }
  // Discounting the entire payout by only one period bounds positive yields.
  let low = -base,
    high = (base * total) / price + 1n
  while (high - low > 1n) {
    const mid = low + (high - low) / 2n
    if (balance(mid * 2n) >= 0n) low = mid
    else high = mid
  }
  const half = balance(2n * low + 1n)
  return half > 0n || (half === 0n && low >= 0n) ? high : low
}

export function calculate(input: Entries, lang: string) {
  const frequency = BigInt(periods[input.frequency])
  const errors: Partial<
    Record<Field, "amountError" | "rateError" | "yearsError">
  > = {}
  function read(key: Field) {
    const raw = input[key].trim()
    if (!raw) return null
    const text = raw
      .replace(/[０-９．，]/g, (c) => c.normalize("NFKC"))
      .replace(/[๐-๙]/g, (c) => String(c.charCodeAt(0) - 0xe50))
    const parsed = parseDecimalText(text, lang, { allowGrouping: false })
    if (
      parsed.kind === "valid" &&
      /^\+?\d{1,12}(?:\.\d{0,4})?$/.test(parsed.value)
    ) {
      const [whole, fraction = ""] = parsed.value.split(".")
      const n = BigInt(whole + fraction.padEnd(4, "0"))
      if (key === "rate") {
        if (n <= scale) return n
      } else if (key === "years") {
        if (
          n > 0n &&
          n <= 100n * inputScale &&
          (n * frequency) % inputScale === 0n
        )
          return n
      } else if (n > 0n) return n
    }
    errors[key] =
      key === "years"
        ? "yearsError"
        : key === "rate"
          ? "rateError"
          : "amountError"
    return null
  }
  const cost = read("price"),
    par = read("face"),
    rate = read("rate"),
    years = read("years")
  if (!cost || !par || rate === null || !years) return { errors, result: null }

  // Four input decimal places plus six for the rate and two for quarterly division.
  const price = cost * scale * 100n,
    face = par * scale * 100n
  const income = par * rate * 100n,
    payment = income / frequency
  const count = (years * frequency) / inputScale
  const ytm = solve(price, face, payment, count, frequency)
  const current = (income * scale + price / 2n) / price
  const money = new Intl.NumberFormat(lang, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 12,
  })
  const amount = (value: bigint) => money.format(`${value}e-12` as `${number}`)
  const percent = new Intl.NumberFormat(lang, {
    style: "percent",
    minimumFractionDigits: 2,
    maximumFractionDigits: 4,
  })
  const pct = (value: bigint) => percent.format(`${value}e-6` as `${number}`)
  const net = face + count * payment - price
  let annualYield = pct(ytm)
  if (ytm === -frequency * scale) annualYield = "> " + annualYield
  if (ytm === 0n && net !== 0n) {
    const lower = net > 0n ? 0n : -1n
    annualYield = pct(lower) + " < YTM < " + pct(lower + 1n)
  }
  return {
    errors,
    result: {
      yield: annualYield,
      current: current === 0n && income > 0n ? "< " + pct(1n) : pct(current),
      payment: amount(payment),
      income: amount(income),
      count: count.toLocaleString(lang),
      final: amount(face + payment),
    },
  }
}
