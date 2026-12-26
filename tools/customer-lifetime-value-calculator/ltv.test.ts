import { expect, test } from "vitest"
import { calculate, example, type Inputs } from "./core/ltv"

function estimate(fields: Partial<Inputs> = {}, lang = "en") {
  return calculate({ ...example, ...fields }, lang).result!
}
test("distinguishes lifetime revenue and gross profit before acquisition", () => {
  const r = estimate()
  expect(r.months.toNumber()).toBe(20)
  expect(r.revenue.toNumber()).toBe(1000)
  expect(r.ltv.toNumber()).toBe(800)
  expect(r.ratio?.toNumber()).toBe(4)
})
test("allows one paid month and a zero margin", () => {
  const r = estimate({ churn: "100", margin: "0" })
  expect(r.months.toNumber()).toBe(1)
  expect(r.ltv.toNumber()).toBe(0)
  expect(r.ratio?.toNumber()).toBe(0)
})
test("uses localized decimals and unrounded intermediate values", () => {
  const r = estimate(
    { monthly: "４２，５", churn: "7,5", margin: "60", cac: " " },
    "de"
  )
  expect(r.ltv.toNumber()).toBe(340)
  expect(r.ratio).toBeUndefined()
  expect(
    estimate({
      monthly: "0.1",
      churn: "3",
      margin: "30",
      cac: "0.2",
    }).ratio?.toNumber()
  ).toBe(5)
})
test("rejects invalid values and waits for required data", () => {
  for (const key of ["monthly", "margin", "churn"] as const)
    expect(estimate({ [key]: "" })).toBeUndefined()
  for (const key of Object.keys(example) as (keyof Inputs)[]) {
    for (const value of [
      "x",
      "1e7",
      "1".repeat(21),
      "-1",
      ...(key === "margin" ? [] : ["0"]),
    ]) {
      const r = calculate({ ...example, [key]: value }, "en")
      expect(r.invalid[key]).toBe(true)
      expect(r.result).toBeUndefined()
    }
  }
  expect(estimate({ churn: "101" })).toBeUndefined()
  expect(estimate({ margin: "100.1" })).toBeUndefined()
})
