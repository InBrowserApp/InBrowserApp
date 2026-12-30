import { it, expect } from "vitest"
import { calculate, initial, example } from "./budget"
it("combines per-person, per-day, per-night and group costs", () => {
  const result = calculate(example, "en").result!
  expect(result.breakdown.map((v) => v.value)).toEqual([
    "300.00",
    "300.00",
    "200.00",
    "80.00",
    "80.00",
    "40.00",
    "1,000.00",
    "100.00",
  ])
  expect(result).toMatchObject({
    total: "1,100.00",
    person: "550.00",
    average: "137.50",
    balance: { key: "left", value: "100.00" },
  })
})
it("rounds a half-cent allowance once and takes each average from the total", () => {
  const plan = {
    ...initial,
    people: "๓",
    days: "2",
    nights: "0",
    other: "０，０５",
    buffer: "10",
    limit: "0",
  }
  expect(calculate(plan, "de").result).toMatchObject({
    total: "0,06",
    person: "0,02",
    average: "0,01",
    balance: { key: "over", value: "0,06" },
  })
  const r = calculate(
    { ...initial, people: "3", days: "2", nights: "0", other: "0.02" },
    "en"
  ).result!
  expect(r.person).toBe("0.01")
  expect(r.average).toBe("0.00")
  expect(r.balance).toBeNull()
})
it("distinguishes free trips from blank forms and checks contradictory lodging", () => {
  expect(calculate(initial, "en").result).toBeNull()
  expect(
    calculate({ ...initial, food: "0", limit: "0" }, "en").result?.balance
  ).toEqual({ key: "left", value: "0.00" })
  expect(calculate({ ...example, nights: "0" }, "en").errors.stay).toBe(
    "noNights"
  )
  expect(calculate({ ...example, nights: "5" }, "en").errors.nights).toBe(
    "nightError"
  )
  expect(calculate({ ...example, buffer: "100.01" }, "en").errors.buffer).toBe(
    "percent"
  )
})
it("rejects invalid counts, rates and prices without stale estimates", () => {
  for (const v of ["10000", "0", "1.2", "", "-1"]) {
    expect(
      calculate({ ...example, people: v, days: v }, "en").errors
    ).toMatchObject({ people: "positive", days: "positive" })
  }
  for (const nights of ["", "-1", "1.5"])
    expect(calculate({ ...example, nights }, "en").errors.nights).toBe(
      "nightError"
    )
  expect(
    calculate(
      {
        ...example,
        local: "-1",
        buffer: "abc",
        other: "0.001",
        limit: "9".repeat(40),
      },
      "en"
    )
  ).toEqual({
    errors: {
      local: "invalid",
      buffer: "percent",
      other: "invalid",
      limit: "invalid",
    },
    result: null,
  })
})
