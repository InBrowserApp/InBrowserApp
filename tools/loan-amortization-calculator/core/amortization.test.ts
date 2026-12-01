import { expect, test } from "vitest"

import { amortizeLoan } from "./amortization"

test("rounds a fixed 12-month loan and adjusts the last payment to clear the balance", () => {
  const result = amortizeLoan({
    amount: 12_000,
    annualRate: 12,
    months: 12,
    method: "fixedPayment",
  })
  expect(result.payments).toHaveLength(12)
  const first = result.payments[0]!
  const last = result.payments.at(-1)!
  expect(first.payment.toFixed(2)).toBe("1066.19")
  expect(first.principal.toFixed(2)).toBe("946.19")
  expect(first.interest.toFixed(2)).toBe("120.00")
  expect(last.balance.toFixed(2)).toBe("0.00")
  expect(last.payment.toFixed(2)).toBe("1066.14")
  expect(result.totalInterest.toFixed(2)).toBe("794.23")
  expect(result.totalPaid.eq(result.borrowed.plus(result.totalInterest))).toBe(
    true
  )
  expect(
    result.payments
      .reduce(
        (sum, row) => sum.plus(row.payment),
        result.borrowed.minus(result.borrowed)
      )
      .eq(result.totalPaid)
  ).toBe(true)
})

test("starts higher and declines as the balance falls with equal principal", () => {
  const result = amortizeLoan({
    amount: 12_000,
    annualRate: 12,
    months: 12,
    method: "equalPrincipal",
  })
  expect(result.payments[0]!.payment.toFixed(2)).toBe("1120.00")
  expect(result.payments.at(-1)!.payment.toFixed(2)).toBe("1010.00")
  expect(result.totalInterest.toFixed(2)).toBe("780.00")
  expect(result.totalPaid.toFixed(2)).toBe("12780.00")
})

test("handles zero interest and remainders in both repayment methods", () => {
  const loan = { amount: 100, annualRate: 0, months: 3 } as const
  const fixed = amortizeLoan({ ...loan, method: "fixedPayment" })
  const equal = amortizeLoan({ ...loan, method: "equalPrincipal" })
  expect(fixed.payments.map((row) => row.payment.toFixed(2))).toEqual([
    "33.33",
    "33.33",
    "33.34",
  ])
  expect(equal.payments.map((row) => row.payment.toFixed(2))).toEqual([
    "33.34",
    "33.33",
    "33.33",
  ])
  expect(fixed.totalInterest.toFixed(2)).toBe("0.00")
  expect(equal.totalPaid.toFixed(2)).toBe("100.00")
})

test("rounds half a cent of interest up and never produces a negative balance", () => {
  const rounded = amortizeLoan({
    amount: 6,
    annualRate: 1,
    months: 2,
    method: "fixedPayment",
  })
  expect(rounded.payments[0]!.interest.toFixed(2)).toBe("0.01")
  const tiny = amortizeLoan({
    amount: 0.01,
    annualRate: 0,
    months: 360,
    method: "fixedPayment",
  })
  expect(tiny.payments).toHaveLength(1)
  expect(tiny.payments[0]!.payment.toFixed(2)).toBe("0.01")
  expect(tiny.payments[0]!.balance.toFixed(2)).toBe("0.00")
})

test("keeps payments even when a tiny annual rate rounds all interest to zero", () => {
  const result = amortizeLoan({
    amount: 12_000,
    annualRate: 1e-35,
    months: 12,
    method: "fixedPayment",
  })
  expect(result.totalInterest.toFixed(2)).toBe("0.00")
  expect(result.payments.map((row) => row.payment.toFixed(2))).toEqual(
    Array(12).fill("1000.00")
  )
})

test("rounds the exact half-cent annuity tie up", () => {
  const result = amortizeLoan({
    amount: 1_602,
    annualRate: 3,
    months: 2,
    method: "fixedPayment",
  })
  expect(result.payments.map((row) => row.payment.toFixed(2))).toEqual([
    "804.01",
    "804.01",
  ])
  expect(result.payments[0]!.principal.toFixed(2)).toBe("800.00")
  expect(result.totalInterest.toFixed(2)).toBe("6.02")
})
