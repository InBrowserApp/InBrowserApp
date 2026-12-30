import { fixed, moneyFormatter, rounded } from "@workspace/cash-flows"

export const blank = { amount: "", rate: "", months: "", only: "" }
export const example = {
  amount: "240000",
  rate: "6",
  months: "360",
  only: "60",
}
type Inputs = typeof blank

export function calculate(input: Inputs, lang: string) {
  const errors: Partial<Record<keyof Inputs, true>> = {}
  const amount = fixed(input.amount, lang, 2)
  const rate = fixed(input.rate, lang, 4)
  const months = fixed(input.months, lang, 0)
  const only = fixed(input.only, lang, 0)
  if (input.amount.trim() && (amount === null || amount <= 0n))
    errors.amount = true
  if (input.rate.trim() && (rate === null || rate < 0n || rate > 1000000n))
    errors.rate = true
  if (input.months.trim() && (months === null || months < 2n || months > 600n))
    errors.months = true
  if (
    input.only.trim() &&
    (only === null ||
      only < 1n ||
      only >= 600n ||
      (months !== null && !errors.months && only >= months))
  )
    errors.only = true
  if (
    amount === null ||
    rate === null ||
    months === null ||
    only === null ||
    Object.keys(errors).length
  )
    return { errors, result: null }

  // The monthly rate is rate / scale. Keep payment fractions exact until display.
  const scale = 12_000_000n
  const installment = (term: bigint) => {
    if (!rate) return { numerator: amount * scale, denominator: term }
    const growth = (scale + rate) ** term
    return {
      numerator: amount * rate * growth,
      denominator: growth - scale ** term,
    }
  }
  const remaining = months - only
  const later = installment(remaining)
  const standard = installment(months)
  const first = amount * rate
  // Payments share the factor 1/scale. The principal cancels in the comparison.
  const paid = first * only * later.denominator + later.numerator * remaining
  const money = moneyFormatter(lang)
  function format(n: bigint, d = 1n) {
    const cents = rounded(n, scale * d)
    return n > 0n && !cents ? "< " + money(1n) : money(cents)
  }
  return {
    errors,
    result: {
      before: format(first),
      after: format(later.numerator, later.denominator),
      increase: format(
        later.numerator - first * later.denominator,
        later.denominator
      ),
      interest: format(
        paid - amount * scale * later.denominator,
        later.denominator
      ),
      difference: format(
        paid * standard.denominator -
          standard.numerator * months * later.denominator,
        later.denominator * standard.denominator
      ),
    },
  }
}
