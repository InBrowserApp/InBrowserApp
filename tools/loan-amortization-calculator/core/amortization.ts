import { Decimal } from "decimal.js"

const Money = Decimal.clone({ precision: 40, rounding: Decimal.ROUND_HALF_UP })
const cent = new Money("0.01")
const annualPercentDivisor = 12 * 100

export const MIN_AMOUNT = 0.01
export const MAX_AMOUNT = 1_000_000_000_000
export const MAX_ANNUAL_RATE = 1_000
export const MAX_MONTHS = 1_200

export const repaymentMethods = ["fixedPayment", "equalPrincipal"] as const
export type LoanMethod = (typeof repaymentMethods)[number]

type Loan = {
  amount: number
  annualRate: number
  months: number
  method: LoanMethod
}

export type Payment = {
  month: number
  payment: Decimal
  principal: Decimal
  interest: Decimal
  balance: Decimal
}

function roundMoney(value: Decimal) {
  return value.toDecimalPlaces(2)
}

function roundedAnnuity(amount: Decimal, months: number, annualRate: Decimal) {
  const [whole = "0", fraction = ""] = annualRate.toFixed().split(".")
  const rateNumerator = BigInt(whole + fraction)
  const rateDenominator =
    BigInt(annualPercentDivisor) * 10n ** BigInt(fraction.length)
  const periods = BigInt(months)
  const growth = (rateDenominator + rateNumerator) ** periods
  const principalCents = BigInt(amount.times(100).toFixed(0))

  // Express the fixed payment in cents as a fraction before rounding half up.
  const numerator = principalCents * rateNumerator * growth
  const denominator = rateDenominator * (growth - rateDenominator ** periods)
  const cents = (2n * numerator + denominator) / (2n * denominator)
  return new Money(cents.toString()).div(100)
}

function fixedPayment(
  amount: Decimal,
  months: number,
  annualRate: Decimal,
  firstInterest: Decimal
) {
  // Once the first month's interest rounds to zero, every later month does too.
  const payment = firstInterest.isZero()
    ? roundMoney(amount.div(months))
    : roundedAnnuity(amount, months, annualRate)

  // Ensure a rounded payment always reduces the balance.
  return Money.max(payment, firstInterest.plus(cent))
}

export function amortizeLoan({ amount, annualRate, months, method }: Loan) {
  const borrowed = roundMoney(new Money(amount))
  const nominalRate = new Money(annualRate)
  const monthlyInterest = (balance: Decimal) =>
    roundMoney(balance.times(nominalRate).div(annualPercentDivisor))
  const basePrincipal = borrowed
    .div(months)
    .toDecimalPlaces(2, Decimal.ROUND_DOWN)
  const extraPrincipalMonths = borrowed
    .minus(basePrincipal.times(months))
    .times(100)
    .toNumber()
  const paymentAmount =
    method === "fixedPayment"
      ? fixedPayment(borrowed, months, nominalRate, monthlyInterest(borrowed))
      : null
  const payments: Payment[] = []
  let balance = borrowed
  let totalInterest = new Money(0)

  for (let month = 1; month <= months && !balance.isZero(); month++) {
    const interest = monthlyInterest(balance)
    const regularPrincipal = paymentAmount
      ? paymentAmount.minus(interest)
      : basePrincipal.plus(month <= extraPrincipalMonths ? cent : 0)
    const principal =
      month === months ? balance : Money.min(balance, regularPrincipal)
    balance = balance.minus(principal)
    totalInterest = totalInterest.plus(interest)
    payments.push({
      month,
      payment: principal.plus(interest),
      principal,
      interest,
      balance,
    })
  }

  return {
    borrowed,
    payments,
    totalInterest,
    totalPaid: borrowed.plus(totalInterest),
  }
}
