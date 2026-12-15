import { expect, test } from "vitest"
import { calculate, type Field } from "./savings"

const plan = (values: Partial<Record<Field, string>>, lang = "en") =>
  calculate(
    {
      goal: "10000",
      start: "2000",
      rate: "4",
      years: "2",
      months: "",
      ...values,
    },
    lang
  )
test("uses the rounded deposit for the full projection", () => {
  expect(plan({}).result).toEqual({
    monthly: "314.07",
    deposits: "7,537.68",
    interest: "462.42",
    balance: "10,000.10",
    covered: false,
  })
  expect(plan({ rate: "" }).result?.monthly).toBe("333.34")
  expect(plan({ years: "", months: "24" })).toEqual(plan({}))
})
test("handles exact cents, zero contributions, and a half-cent of interest", () => {
  expect(
    plan({ start: "", years: "", months: "2", goal: "201", rate: "12" }).result
      ?.monthly
  ).toBe("100.00")
  expect(
    plan({ start: "1", years: "", months: "1", goal: "1", rate: "6" }).result
      ?.balance
  ).toBe("1.01")
  expect(plan({ start: "9999" }).result?.covered).toBe(true)
  expect(plan({ start: "12000", rate: "0" }).result?.monthly).toBe("0.00")
  expect(
    plan({ goal: "0.01", start: "", rate: "0.0001", years: "100" }).result
      ?.monthly
  ).toBe("0.01")
})
test("accepts localized amounts and gives field errors without stale results", () => {
  expect(
    plan(
      { goal: "1.234,50", start: "", years: "", months: "1", rate: "1,5" },
      "de"
    ).result?.monthly
  ).toBe("1.234,50")
  expect(plan({ goal: "", years: "" })).toEqual({ errors: {}, result: null })
  expect(
    plan({ goal: "0", start: "−1", rate: "100.1", years: "-1", months: "1.1" })
  ).toEqual({
    errors: {
      goal: "goalError",
      start: "amountError",
      rate: "rateError",
      years: "timeError",
      months: "timeError",
    },
    result: null,
  })
  expect(
    plan({
      goal: "1000000000000",
      start: "1.001",
      rate: "1.00001",
      months: "1200",
    }).errors
  ).toEqual({
    goal: "amountError",
    start: "amountError",
    rate: "rateError",
    months: "timeError",
  })
  expect(plan({ goal: "1e6", start: "abc", years: "0" }).errors).toEqual({
    goal: "invalid",
    start: "invalid",
    years: "timeError",
  })
  expect(plan({ years: "", months: "0" }).errors.months).toBe("timeError")
  expect(plan({ years: "", months: "-1" }).errors.months).toBe("timeError")
})

test("does not misread a decimal rate as a grouped integer", () => {
  expect(plan({ rate: "0,025" }).result).toBeNull()
  expect(plan({ rate: "0.025" }, "de").result).toBeNull()
  expect(plan({ rate: "0.025" }).result?.monthly).toBe("333.22")
  expect(plan({ rate: "0,025" }, "de").result?.monthly).toBe("333,22")
})
