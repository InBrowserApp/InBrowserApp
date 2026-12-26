import { it, expect } from "vitest"
import { compare, type InputValues } from "./compare"
const example = {
  balance: "3000",
  payment: "200",
  rate: "20",
  fee: "3",
  intro: "0",
  months: "12",
  after: "24",
}
const plan = (patch: Partial<InputValues> = {}, lang = "en") =>
  compare({ ...example, ...patch }, lang).result
it("charges only the remaining balance after the offer", () => {
  expect(plan()).toMatchObject({
    keep: { duration: 18, interest: 48126n, total: 348126n },
    move: { duration: 16, interest: 3256n, total: 312256n },
    savings: 35870n,
    remaining: 69000n,
    feeAmount: 9000n,
    target: 25750n,
  })
  expect(plan({ payment: "257.50" })?.move).toEqual({
    duration: 12,
    total: 309000n,
    interest: 0n,
  })
  expect(plan({ payment: "257.49" })?.remaining).toBe(12n)
})
it("rounds the fee and monthly interest half up", () => {
  expect(
    plan({ balance: "0.5", fee: "1", rate: "12", intro: "12", months: "1" })
  ).toMatchObject({
    feeAmount: 1n,
    target: 52n,
    move: { duration: 1, interest: 1n },
    savings: -1n,
  })
  expect(plan({ payment: "3000", rate: "0", fee: "0" })).toMatchObject({
    remaining: 0n,
    savings: 0n,
  })
})
it("does not report savings when a card cannot be paid off", () => {
  expect(plan({ payment: "50" })).toMatchObject({
    keep: "small",
    savings: null,
  })
  expect(plan({ payment: "55", after: "100" })).toMatchObject({
    move: "small",
    remaining: 243000n,
    savings: null,
  })
  expect(plan({ payment: "0.01", rate: "0", after: "0" })).toMatchObject({
    keep: "long",
    move: "long",
    savings: null,
  })
})
it("supports localized inputs and a nonzero promotional rate", () => {
  expect(
    plan({ balance: "١٠٠", intro: "١٢", fee: "٠", months: "٢" }, "ar")?.target
  ).toBe(5075n)
  expect(
    plan(
      { payment: "50,74", balance: "100", intro: "12", fee: "0", months: "2" },
      "de"
    )?.remaining
  ).toBe(2n)
})
it("rejects invalid fields and waits for blank amounts", () => {
  expect(
    compare(
      {
        ...example,
        balance: "-5",
        payment: "0.009",
        rate: "101",
        intro: "1e2",
        months: "61",
        after: "abc",
        fee: "2.34567",
      },
      "en"
    ).errors
  ).toEqual({
    balance: "amountError",
    payment: "amountError",
    rate: "rateError",
    intro: "rateError",
    months: "monthsError",
    after: "rateError",
    fee: "rateError",
  })
  for (const payment of ["", "0", "1000000000"])
    expect(plan({ payment })).toBeNull()
  expect(plan({ months: "1.5" })).toBeNull()
})

it("accepts the formatted promotional payment in its own locale", () => {
  for (const lang of ["en", "de", "fr", "hi", "ar"]) {
    const format = new Intl.NumberFormat(lang, { minimumFractionDigits: 2 })
    expect(
      plan(
        { balance: format.format(12000), payment: format.format(1030) },
        lang
      )?.remaining
    ).toBe(0n)
  }
  expect(plan({ payment: "10,30.00" })).toBeNull()
})
