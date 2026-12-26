import { it, expect } from "vitest"
import { projection, type Plan } from "./accrual"

const example: Plan = {
  balance: "24",
  rate: "4",
  day: "8",
  leave: "40",
  next: "2028-03-01",
  target: "2028-04-26",
  period: "fortnight",
}
const estimate = (changes: Partial<Plan> = {}, lang = "en") =>
  projection({ ...example, ...changes }, lang).result
it("includes a credit on the target and handles targets before the next one", () => {
  expect(estimate()).toMatchObject({
    count: 5,
    available: 44,
    days: 5.5,
    earned: 20,
    remaining: 4,
    last: new Date("2028-04-26"),
    enough: null,
  })
  expect(estimate({ target: "2028-02-29" })).toMatchObject({
    count: 0,
    available: 24,
    remaining: -16,
    last: null,
    enough: new Date("2028-04-12"),
  })
  expect(estimate({ period: "weekly" })).toMatchObject({ count: 9, earned: 36 })
})
it.each([
  ["2024-02-28", 1, "2024-01-31"],
  ["2024-02-29", 2, "2024-02-29"],
  ["2024-03-30", 2, "2024-02-29"],
  ["2024-03-31", 3, "2024-03-31"],
  ["2025-02-28", 14, "2025-02-28"],
])(
  "anchors monthly credits across leap years through %s",
  (target, count, last) => {
    expect(
      estimate({ next: "2024-01-31", period: "monthly", target })
    ).toMatchObject({ count, last: new Date(last as string) })
  }
)
it("accepts the minus sign shown in balance validation messages", () => {
  expect(estimate({ balance: "−12.5" })?.available).toBe(7.5)
  expect(estimate({ balance: "−12,5" }, "de")?.available).toBe(7.5)
})
it("keeps small credits and negative starting balances exact", () => {
  const terms = {
    next: "2024-01-31",
    target: "2024-02-29",
    period: "monthly",
    balance: "-0,1",
    rate: "0,15",
    leave: "0,2",
  } as const
  expect(estimate(terms, "de")).toMatchObject({ remaining: 0, enough: null })
  expect(estimate({ ...terms, leave: "0,2001" }, "de")).toMatchObject({
    remaining: -0.0001,
    enough: new Date("2024-03-31"),
  })
  expect(estimate({ balance: "٢٤", rate: "٤" }, "ar")?.available).toBe(44)
})
it("does not promise a date without credits or beyond the calendar", () => {
  expect(estimate({ rate: "0" })).toMatchObject({
    count: 0,
    last: null,
    enough: null,
  })
  for (const period of ["weekly", "monthly"] as const) {
    expect(
      estimate({ period, next: "9999-12-31", target: "9999-12-31" })
    ).toMatchObject({ count: 1, enough: null })
  }
})
it("reports all incorrect fields together", () => {
  const bad = {
    ...example,
    balance: "-1000000",
    rate: "-1",
    day: "0",
    leave: "1.00001",
    next: "2023-02-29",
    target: "",
  }
  expect(projection(bad, "en")).toEqual({
    errors: {
      balance: "balanceError",
      day: "dayError",
      rate: "hoursError",
      leave: "hoursError",
      next: "dateError",
      target: "dateError",
    },
  })
  for (const day of ["25", "1e1", "not hours"])
    expect(estimate({ day })).toBeUndefined()
})
