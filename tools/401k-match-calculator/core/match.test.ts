import { expect, it } from "vitest"
import { calculate, example, type Entries } from "./match"

const estimate = (overrides: Partial<Entries>, lang = "en") =>
  calculate({ ...example, ...overrides }, lang)
const tiered = {
  tiered: true,
  first: "3",
  match: "100",
  next: "2",
  match2: "50",
}

it("matches the IRS examples for contributions below and above the matched band", () => {
  const plan = { pay: "30,000", first: "5" }
  expect(estimate(plan).result).toEqual({
    employee: 1200,
    employer: 600,
    maximum: 750,
    combined: 1800,
    unused: 150,
    extra: 300,
    threshold: 0.05,
  })
  expect(estimate({ ...plan, rate: "6.67" }).result).toMatchObject({
    employee: 2001,
    employer: 750,
    unused: 0,
    extra: 0,
  })
})
it("applies a second rate only to the next slice of pay", () => {
  for (const [rate, employer] of [
    ["0", 0],
    ["2", 1200],
    ["3", 1800],
    ["4", 2100],
    ["5", 2400],
    ["100", 2400],
  ] as const) {
    expect(estimate({ ...tiered, rate }).result).toMatchObject({
      employer,
      maximum: 2400,
      unused: 2400 - employer,
      threshold: 0.05,
      extra: Math.max(0, 3000 - 600 * Number(rate)),
    })
  }
})
it("rounds each deposit half up and uses the displayed cents for totals", () => {
  expect(
    estimate({ pay: "10,50", rate: "5", match: "50" }, "de").result
  ).toMatchObject({
    employee: 0.53,
    employer: 0.26,
    combined: 0.79,
    maximum: 0.32,
    extra: 0.1,
    unused: 0.06,
  })
  expect(
    estimate({ pay: "١٠٠٠", rate: "٣٫٥", match: "٢٠٠" }, "ar").result
  ).toMatchObject({ employee: 35, employer: 70 })
})
it("rejects unsupported percentages and incomplete active tiers without leaking stale results", () => {
  for (const [key, value] of [
    ["pay", "0"],
    ["pay", "1e6"],
    ["pay", "1000000000"],
    ["pay", "9".repeat(25)],
    ["rate", "-1"],
    ["rate", "100.01"],
    ["match", "0"],
    ["match", "1001"],
    ["first", "1.001"],
    ["first", "0"],
    ["match2", "-50"],
    ["next", "0"],
  ] as const) {
    const data = estimate({ ...tiered, [key]: value })
    expect(data.errors[key]).toBeTruthy()
    expect(data.result).toBeUndefined()
  }
  expect(estimate({ ...tiered, next: "97.01" }).errors.next).toBe("tooWide")
  for (const input of [
    { rate: "" },
    { pay: "" },
    { match: "" },
    { first: "" },
    { tiered: true },
    { ...tiered, next: "" },
  ])
    expect(estimate(input)).toEqual({ errors: {} })
  expect(estimate({ next: "-1", match2: "x" })).toEqual(estimate({}))
})
it("accepts pay grouped with local spaces without treating fractions as thousands", () => {
  for (const pay of ["60 000", "60\u202f000", "60\u00a0000"])
    expect(estimate({ pay }, "fr").result).toEqual(estimate({}).result)
  for (const pay of ["6 00", "60 000", "0,125"])
    expect(estimate({ pay }, "en").errors.pay).toBe("badPay")
  expect(estimate({ match: "1000" }, "de").result?.employer).toBe(24000)
})
