import { expect, test } from "vitest"
import { readSalary, monthDays, compare } from "./core/pay"
const normal = [0, 1, 2, 3, 4]
const april = monthDays("2026-04")
test("reads localized amounts in integer cents", () => {
  expect(readSalary("1.234,50", "de")).toBe(123450)
  expect(readSalary("３，３００．５０", "en")).toBe(330050)
  expect(readSalary(".05", "en")).toBe(5)
  expect(readSalary("", "en")).toBeNull()
  for (const raw of [
    "x",
    "1.111",
    "-1",
    "0",
    "1e3",
    "1000000000",
    "1".repeat(33),
  ])
    expect(readSalary(raw, "en")).toBeNaN()
})
test("maps Gregorian dates to Monday-based columns", () => {
  expect(monthDays("2023-02")).toHaveLength(28)
  expect(monthDays("2024-02")).toHaveLength(29)
  expect(monthDays("2024-13")).toHaveLength(0)
  expect(monthDays("9999-12").at(-1)?.date.toISOString().slice(0, 10)).toBe(
    "9999-12-31"
  )
  expect(april[19]?.weekday).toBe(0)
})
test("deducts leave only from the paid count", () => {
  const full = compare(april, 330000, 16, 30, normal, [])!
  expect(full.work.pay).toBe(1650)
  expect(full.calendar.pay).toBe(1650)
  expect(compare(april, 330000, 16, 30, normal, [20])).toEqual({
    work: { paid: 10, total: 22, pay: 1500 },
    calendar: { paid: 14, total: 30, pay: 1540 },
  })
  expect(compare(april, 330000, 16, 30, normal, [18])?.work.pay).toBe(1650)
})
test("handles whole months, nonstandard schedules and cent ties", () => {
  expect(compare(april, 113, 1, 30, normal, [])?.work.pay).toBe(1.13)
  expect(compare(april, 113, 1, 15, normal, [])?.calendar.pay).toBe(0.57)
  expect(compare(april, 80000, 4, 5, normal, [])?.work.pay).toBe(0)
  expect(compare(april, 80000, 4, 5, [5, 6], [])?.work.pay).toBe(200)
  expect(compare(april, 100, 2, 1, normal, [])).toBeNull()
  expect(compare(april, 100, 1, 30, [], [])).toBeNull()
  expect(compare(april, 0, 1, 30, normal, [])).toBeNull()
})
