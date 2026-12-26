import { expect, test } from "vitest"
import { calculate, type Rule } from "./payoff"
const example = { balance: "3000", rate: "18", percent: "3", floor: "25" }
const compare = (
  input: Partial<typeof example> = {},
  rule: Rule = "statement",
  lang = "en"
) => calculate({ ...example, ...input }, rule, lang)

test("a declining statement minimum costs more than holding the initial payment", () => {
  expect(compare().result).toEqual({
    first: "91.35",
    firstInterest: "45.00",
    minimum: { months: "129", interest: "2,433.85", total: "5,433.85" },
    fixed: { months: "46", interest: "1,162.99", total: "4,162.99" },
    savings: { sooner: "83", saved: "1,270.86" },
  })
})
test("rounds half cents up for both charges and principal shares", () => {
  expect(
    compare({ balance: "6", rate: "1", percent: "0.25", floor: "0.01" }, "plus")
      .result
  ).toMatchObject({ first: "0.03", firstInterest: "0.01" })
  expect(compare({ percent: "1" }, "plus").result?.first).toBe("75.00")
})
test("applies the floor, caps a small payoff and allows zero interest", () => {
  expect(compare({ balance: "18", rate: "0" }).result).toMatchObject({
    first: "18.00",
    minimum: { months: "1", total: "18.00" },
    savings: { sooner: "0", saved: "0.00" },
  })
  expect(
    compare({ balance: "61", rate: "0", percent: "0" }).result
  ).toMatchObject({ first: "25.00", fixed: { months: "3", interest: "0.00" } })
})
test("keeps the first payment visible for non-amortizing or long plans", () => {
  expect(compare({ percent: "1" }).result).toMatchObject({
    first: "30.45",
    minimum: "tooSmall",
    fixed: "tooSmall",
    savings: null,
  })
  expect(
    compare({ rate: "0", percent: "0", floor: "0.01" }).result?.minimum
  ).toBe("tooLong")
  expect(
    compare({ balance: "1200", rate: "0", percent: "0", floor: "1" }).result
      ?.minimum
  ).toMatchObject({ months: "1,200" })
})
test("accepts localized decimals and rejects grouped, malformed or imprecise values", () => {
  expect(
    compare({ balance: "100,50", rate: "12,5" }, "statement", "de").result
      ?.firstInterest
  ).toBe("1,05")
  expect(
    compare({ balance: "1,000", rate: "101", percent: "1.00001", floor: "0" })
      .errors
  ).toEqual({
    balance: "amountError",
    floor: "amountError",
    rate: "rateError",
    percent: "rateError",
  })
  for (const balance of [
    "1e4",
    "-1",
    "1.999",
    "1000000000000",
    "a".repeat(33),
    "",
  ])
    expect(compare({ balance }).result).toBeNull()
})

test("keeps the fixed alternative when the minimum exceeds the projection window", () => {
  expect(compare({ percent: "1.5" }).result).toMatchObject({
    first: "45.68",
    minimum: "tooLong",
    fixed: { months: "283", interest: "9,907.48", total: "12,907.48" },
    savings: null,
  })
})
