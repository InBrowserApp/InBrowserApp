import { expect, test } from "vitest"
import { calculate, fields, type Field, type Values } from "./decay"
const units = { initial: "", remaining: "", elapsed: "h", half: "min" }
const example = { initial: "80", remaining: "10", elapsed: "6", half: "120" }
const solve = (target: Field, values: Partial<Values> = {}, lang = "en") =>
  calculate(target, { ...example, ...values }, units, lang)
test("solves every direction and keeps the decay constant in inverse half-life units", () => {
  for (const field of fields) {
    const result = solve(field, { [field]: "" }).result!
    expect(result).toMatchObject({
      value: example[field],
      percent: "12.5%",
      count: "3",
      constant: "0.005776226505 min⁻¹",
      mean: "173.1234049 min",
    })
    expect(result.steps[2]).toEqual({ time: "360 min", amount: "10" })
  }
})
test("handles zero time, impossible growth and indeterminate half-lives", () => {
  expect(solve("remaining", { elapsed: "0" }).result?.value).toBe("80")
  expect(solve("elapsed", { initial: "10" }).result?.value).toBe("0")
  expect(solve("half", { elapsed: "0" }).error).toBe("noHalf")
  expect(solve("half", { initial: "10" }).error).toBe("noHalf")
  expect(solve("elapsed", { remaining: "90" }).error).toBe("growth")
})
test("retains tiny numbers and ratios close to one", () => {
  expect(
    solve("remaining", { elapsed: "4000", initial: "1" }).result?.value
  ).toBe("8.709809816e-603")
  expect(
    solve("initial", { elapsed: "4000", remaining: "8.709809816e-603" }).result
      ?.value
  ).toBe("1")
  expect(
    solve("half", {
      initial: "1.000000000000000001",
      remaining: "1",
      elapsed: "1",
    }).result?.value
  ).toBe("4.158883083e+19")
  expect(solve("remaining", { elapsed: "21000" }).error).toBe("range")
})
test("distinguishes incomplete data from invalid quantities and localized exponents", () => {
  expect(solve("elapsed", { half: "" })).toEqual({ invalid: [] })
  for (const initial of [
    "0",
    "−1",
    "abc",
    "1,000",
    "1e-100000",
    "1".repeat(25),
  ])
    expect(solve("remaining", { initial }).error).toBe("invalid")
  expect(solve("remaining", { initial: "١e٩٩٩٩٩٩" }, "ar").error).toBe(
    "invalid"
  )
  expect(solve("remaining", { initial: "٨٠" }, "ar").result?.value).toBe("10")
  expect(solve("remaining", { initial: "8,4" }, "de").result?.value).toBe(
    "1,05"
  )
})
