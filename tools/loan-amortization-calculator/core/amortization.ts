import { Decimal } from "decimal.js"

const Money = Decimal.clone({ precision: 40, rounding: Decimal.ROUND_HALF_UP })
const cent = new Money("0.01")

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

function fixedPayment(amount: Decimal, months: number, rate: Decimal) {
  const divisor = new Money(1).minus(new Money(1).plus(rate).pow(-months))
  const payment = divisor.isZero()
    ? amount.div(months)
    : amount.times(rate).div(divisor)

  return roundMoney(payment)
}

export function amortizeLoan({ amount, annualRate, months, method }: Loan) {
  const borrowed = roundMoney(new Money(amount))
  const nominalRate = new Money(annualRate)
  const monthlyRate = nominalRate.div(1_200)
  const monthlyInterest = (balance: Decimal) =>
    roundMoney(balance.times(nominalRate).div(1_200))
  const basePrincipal = borrowed
    .div(months)
    .toDecimalPlaces(2, Decimal.ROUND_DOWN)
  const extraPrincipalMonths = borrowed
    .minus(basePrincipal.times(months))
    .times(100)
    .toNumber()
  // Ensure that even a small payment rounded to cents reduces the balance.
  const paymentAmount = Money.max(
    fixedPayment(borrowed, months, monthlyRate),
    monthlyInterest(borrowed).plus(cent)
  )
  const payments: Payment[] = []
  let balance = borrowed
  let totalInterest = new Money(0)

  for (let month = 1; month <= months && !balance.isZero(); month++) {
    const interest = monthlyInterest(balance)
    const regularPrincipal =
      method === "equalPrincipal"
        ? basePrincipal.plus(month <= extraPrincipalMonths ? cent : 0)
        : paymentAmount.minus(interest)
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
