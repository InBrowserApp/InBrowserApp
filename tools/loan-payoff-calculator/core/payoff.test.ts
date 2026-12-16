import { expect, test } from "vitest"
import { calculate, type Field } from "./payoff"

const plan = (values: Partial<Record<Field, string>> = {}, lang = "en") =>
  calculate(
    { balance: "10000", rate: "6", payment: "300", extra: "100", ...values },
    lang
  )

test("matches monthly schedules with partial final payments", () => {
  expect(plan().result).toMatchObject({
    regular: {
      monthly: "300.00",
      months: "37",
      interest: "966.79",
      final: "166.79",
      total: "10,966.79",
    },
    faster: {
      monthly: "400.00",
      months: "27",
      interest: "709.35",
      final: "309.35",
      total: "10,709.35",
    },
    savings: { saved: "257.44", sooner: "10" },
  })
})
test("rounds half cents up and caps the last payment even in month one", () => {
  expect(plan({ balance: "6", rate: "1" }).result).toMatchObject({
    regular: { months: "1", interest: "0.01", final: "6.01" },
    savings: { sooner: "0", saved: "0.00" },
  })
  expect(plan({ rate: "0", payment: "250", extra: "" }).result).toMatchObject({
    regular: { months: "40", final: "250.00", interest: "0.00" },
    faster: null,
  })
})
test("keeps a feasible alternative when the original plan cannot pay off", () => {
  expect(plan({ payment: "50" }).result).toMatchObject({
    regular: null,
    problem: "tooSmall",
    firstInterest: "50.00",
    savings: null,
    faster: { monthly: "150.00" },
  })
  expect(plan({ payment: "1", extra: "1" }).result?.extraProblem).toBe(
    "tooSmall"
  )
  expect(
    plan({ rate: "0", balance: "1200.01", payment: "1", extra: "0" }).result
      ?.problem
  ).toBe("tooLong")
  expect(
    plan({ rate: "0", balance: "1200", payment: "1" }).result?.regular?.months
  ).toBe("1,200")
})
test("handles localized decimal and native digits", () => {
  expect(
    plan({ rate: "6,0000", extra: "100,00" }, "de").result?.savings?.saved
  ).toBe("257,44")
  expect(
    plan({ balance: "١٠٠٠٠", payment: "٣٠٠", rate: "٦", extra: "١٠٠" }, "ar")
      .result?.regular
  ).toBeTruthy()
})
test("requires complete valid inputs and rejects excess precision and grouping", () => {
  for (const k of ["balance", "rate", "payment"])
    expect(plan({ [k]: "" }).result).toBeNull()
  expect(
    plan({ balance: "0", rate: "101", payment: "−1", extra: "0.001" }).errors
  ).toEqual({
    balance: "positive",
    rate: "rateError",
    payment: "amountError",
    extra: "amountError",
  })
  expect(
    plan({ balance: "10,000", rate: "1e1", payment: "0", extra: "-1" }).errors
  ).toEqual({
    balance: "invalid",
    rate: "invalid",
    payment: "positive",
    extra: "amountError",
  })
  expect(
    plan({ balance: "1000000000000", rate: "0.12345", payment: "1".repeat(33) })
      .errors
  ).toEqual({ balance: "amountError", rate: "rateError", payment: "invalid" })
  expect(plan({ extra: "1,000" }).result).toBeNull()
})
