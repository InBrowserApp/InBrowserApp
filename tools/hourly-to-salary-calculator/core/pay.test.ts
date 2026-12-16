import { expect, test } from "vitest"
import { calculate, periods } from "./pay"

const example = { amount: "25", hours: "40", weeks: "52" }
const source = ["30", "1200", "2400", "2600", "5200", "62400"]
test.each(periods)("converts %s pay in both directions", (period) => {
  const { result } = calculate(
    { ...example, amount: source[periods.indexOf(period)]! },
    period,
    "en"
  )
  expect(periods.map(result!.pay)).toEqual([
    "30.00",
    "1,200.00",
    "2,400.00",
    "2,600.00",
    "5,200.00",
    "62,400.00",
  ])
  expect(result!.annualHours).toBe("2,080")
})

test("accounts for unpaid weeks without rounding intermediate amounts", () => {
  const { result } = calculate({ ...example, weeks: "50" }, "hourly", "en")
  expect(result!.pay("annual")).toBe("50,000.00")
  expect(result!.pay("biweekly")).toBe("2,000.00")
  expect(result!.pay("semimonthly")).toBe("2,083.33")
  expect(result!.pay("monthly")).toBe("4,166.67")
  expect(
    calculate({ ...example, amount: "0.01" }, "monthly", "en").result!.pay(
      "semimonthly"
    )
  ).toBe("0.01")
})
test("supports fractional schedules and localized pay", () => {
  const { result } = calculate(
    { amount: "62.400,00", hours: "37,5", weeks: "50.25" },
    "annual",
    "de"
  )
  expect(result!.annualHours).toBe("1.884,375")
  expect(result!.pay("hourly")).toBe("33,11")
  expect(
    calculate({ ...example, amount: "٠" }, "weekly", "ar").result
  ).toBeTruthy()
})
test("preserves cents beyond the safe integer range", () => {
  const { result } = calculate(
    { amount: "999999999999.99", hours: "168", weeks: "52" },
    "hourly",
    "en"
  )
  expect(result!.pay("annual")).toBe("8,735,999,999,999,912.64")
})
test.each([
  ["amount", "-1"],
  ["amount", "1e3"],
  ["amount", "1.001"],
  ["amount", "1000000000000"],
  ["hours", "0"],
  ["hours", "168.01"],
  ["weeks", "52.01"],
  ["weeks", "0"],
  ["hours", "abc"],
] as const)("rejects invalid %s %s", (field, value) => {
  const { errors, result } = calculate(
    { ...example, [field]: value },
    "hourly",
    "en"
  )
  expect(errors[field]).toBe(field + "Error")
  expect(result).toBeNull()
})
test.each(["fr", "no", "sv", "pl", "ru"])(
  "accepts a pasted space group in %s",
  (lang) => {
    const { result } = calculate(
      { ...example, amount: "62 400" },
      "annual",
      lang
    )
    expect(result!.pay("hourly")).toBe("30,00")
  }
)
test.each([
  ["en", "0,125"],
  ["de", "0.125"],
  ["ar", "٠٬١٢٥"],
  ["hi", "०,१२५"],
  ["en", "62 400"],
  ["fr", "6 24 00"],
])("rejects ambiguous or misplaced groups in %s: %s", (lang, amount) => {
  expect(calculate({ ...example, amount }, "hourly", lang).errors.amount).toBe(
    "amountError"
  )
})
