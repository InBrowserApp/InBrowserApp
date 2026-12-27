import { expect, test } from "vitest"
import { calculate } from "./core/dots"

const fields = {
  body: "83",
  total: "600",
  squat: "210",
  bench: "140",
  deadlift: "250",
  target: "400",
}

test("scores a meet total or all three best lifts", () => {
  const a = calculate(fields, "total", "men", "kg", "en").result!
  expect(a.score).toBeCloseTo(405.05242539, 7)
  expect(a.bound).toBeNull()
  expect(
    calculate({ ...fields, total: "" }, "lifts", "men", "kg", "en").result
  ).toEqual(a)
  expect(
    calculate(
      { ...fields, body: "６３", total: "375,00" },
      "total",
      "women",
      "kg",
      "fr"
    ).result?.score
  ).toBeCloseTo(403.32)
})
test("converts pounds before applying the polynomial and rounds target totals upwards", () => {
  const input = { ...fields, body: "180", total: "1,300" }
  expect(
    calculate(input, "total", "women", "lb", "en").result?.score
  ).toBeCloseTo(550.06)
  expect(calculate(input, "target", "men", "lb", "en").result?.total).toBe(
    1294.14
  )
  expect(calculate(fields, "target", "men", "kg", "en").result?.total).toBe(
    592.52
  )
})
test("only the coefficient uses the nearest endpoint", () => {
  for (const formula of ["men", "women"] as const) {
    for (const bound of [40, formula === "men" ? 210 : 150]) {
      const run = (body: number) =>
        calculate(
          { ...fields, body: String(body) },
          "total",
          formula,
          "kg",
          "en"
        ).result!
      const result = run(bound === 40 ? 39 : 250)
      expect(result.bound).toBe(bound)
      expect(result.score).toBe(run(bound).score)
      expect(run(bound).bound).toBeNull()
    }
  }
})
test("requires every lift and rejects invalid weights without stale scores", () => {
  expect(
    calculate({ ...fields, bench: "" }, "lifts", "men", "kg", "en")
  ).toEqual({ invalid: {} })
  for (const body of [
    "x",
    "-1",
    "0",
    "1e3",
    "0.001",
    "10001",
    "2".repeat(21),
  ]) {
    expect(calculate({ ...fields, body }, "total", "men", "kg", "en")).toEqual({
      invalid: { body: true },
    })
  }
})
