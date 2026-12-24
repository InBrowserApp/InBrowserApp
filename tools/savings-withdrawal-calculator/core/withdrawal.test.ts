import { expect, test } from "vitest"
import { calculate, type Field } from "./withdrawal"

function plan(values: Partial<Record<Field, string>> = {}, lang = "en") {
  return calculate(
    { balance: "10000", payment: "800", rate: "0", increase: "", ...values },
    lang
  )
}
test("keeps a partial last withdrawal out of the full month count", () => {
  expect(plan().result).toEqual({
    full: 12,
    partial: 40000n,
    final: 0n,
    interest: 0n,
    total: 1000000n,
    remaining: 0n,
    years: [
      { year: 1, earned: 0n, withdrawn: 960000n, closing: 40000n },
      { year: 2, earned: 0n, withdrawn: 40000n, closing: 0n },
    ],
  })
  expect(plan({ balance: "9600" }).result).toMatchObject({
    full: 12,
    partial: 0n,
    remaining: 0n,
  })
})
test("credits interest first and rounds half cents up on both interest and annual raises", () => {
  expect(plan({ balance: "6", rate: "1" }).result).toMatchObject({
    full: 0,
    partial: 601n,
    interest: 1n,
  })
  expect(
    plan({ balance: "6.51", payment: "0.50", increase: "1" }).result
  ).toMatchObject({ full: 13, final: 51n, partial: 0n })
  expect(
    plan({ balance: "100000", rate: "4", payment: "1000", increase: "2" })
      .result
  ).toMatchObject({
    full: 110,
    partial: 99768n,
    interest: 2044316n,
    total: 12044316n,
  })
})
test("distinguishes exact depletion from a balance at the 100 year cutoff", () => {
  const result = plan({ rate: "12", payment: "100" }).result!
  expect(result).toMatchObject({
    full: 1200,
    remaining: 1000000n,
    interest: 12000000n,
  })
  expect(result.years).toHaveLength(100)
  expect(plan({ balance: "1200", payment: "1" }).result?.remaining).toBe(0n)
  expect(plan({ balance: "1199.99", payment: "1" }).result).toMatchObject({
    full: 1199,
    partial: 99n,
  })
})
test("reads localized numbers and validates amounts and rates", () => {
  expect(plan({ rate: "0,0000", payment: "800,00" }, "de").result).toEqual(
    plan().result
  )
  expect(plan({ balance: "١٠٠٠٠" }, "ar").result).toEqual(plan().result)
  for (const k of ["balance", "payment", "rate"])
    expect(plan({ [k]: "" }).result).toBeNull()
  for (const balance of ["1e4", "1,000", "abc", "0".repeat(33)])
    expect(plan({ balance }).errors.balance).toBe("invalid")
  for (const payment of ["0", "−10", "1.001", "1000000000000"])
    expect(plan({ payment }).errors.payment).toBe("amountError")
  for (const rate of ["-1", "100.01", "0.00001"])
    expect(plan({ rate }).errors.rate).toBe("rateError")
  expect(plan({ increase: "110" }).result).toBeNull()
})
