import { expect, test } from "vitest"
import { calculate, fields, sample, type Input } from "./backing"

const plan = (overrides: Partial<Input> = {}, lang = "en") =>
  calculate({ ...sample("in", lang), ...overrides }, "in", lang)

test("allows both seam edges and rounds the two shopping increments independently", () => {
  expect(plan().result).toMatchObject({
    targetWidth: 68000,
    targetLength: 80000,
    vertical: {
      width: 83000,
      length: 80000,
      joins: 1,
      cut: 80000,
      total: 160000,
      eighths: 36,
      tenths: 41,
    },
    horizontal: {
      width: 68000,
      length: 83000,
      joins: 1,
      cut: 68000,
      total: 136000,
      eighths: 31,
      tenths: 35,
    },
  })
  expect(calculate(sample("cm", "de"), "cm", "de").result).toMatchObject({
    vertical: { width: 209600, total: 400000, tenths: 40, eighths: 35 },
    horizontal: { length: 209600, total: 340000, tenths: 34, eighths: 30 },
  })
})
test("compares a two-panel layout with a shorter three-panel one", () => {
  const result = plan({
    width: "52",
    length: "96",
    extra: "0",
    fabric: "43",
  }).result!
  expect(result.vertical).toMatchObject({
    total: 192000,
    joins: 1,
    eighths: 43,
  })
  expect(result.horizontal).toMatchObject({
    total: 156000,
    joins: 2,
    eighths: 35,
  })
})
test("handles seamless, exact and just-over fits without rounding before the cut", () => {
  const input = { width: "42", length: "４．５", extra: "0" }
  expect(plan(input).result?.vertical).toMatchObject({
    joins: 0,
    width: 42000,
    eighths: 1,
  })
  expect(plan({ ...input, length: "4.501" }).result?.vertical.eighths).toBe(2)
  expect(plan({ ...input, width: "42.001" }).result?.vertical.joins).toBe(1)
  expect(plan({ ...input, width: "83" }).result?.vertical.joins).toBe(1)
  expect(
    plan({ ...input, width: "83,001", length: "４，５" }, "de").result?.vertical
      .joins
  ).toBe(2)
  expect(
    plan({ ...input, width: "84", seam: "0" }).result?.vertical.joins
  ).toBe(1)
  expect(plan({ width: "٦٠", seam: "٠٫٥" }, "ar").result).toEqual(plan().result)
})
test("validates input per field and retains a usable alternative for a narrow bolt", () => {
  for (const key of fields) {
    expect(plan({ [key]: " " }).errors[key]).toBe("missing")
    for (const value of [
      "0.1234",
      "10000",
      "9999.001",
      "1,000",
      "-1",
      "1e2",
      "NaN",
    ]) {
      expect(plan({ [key]: value }).errors[key]).toBe(
        ["seam", "extra"].includes(key) ? "allowance" : "invalid"
      )
    }
  }
  for (const key of ["width", "length", "fabric"])
    expect(plan({ [key]: "0" }).errors).toEqual({ [key]: "invalid" })
  const narrow = { width: "1", length: "2", extra: "0", fabric: "1" }
  expect(plan(narrow).result?.vertical).toMatchObject({ joins: 0, total: 2000 })
  expect(plan(narrow).result?.horizontal.error).toBe("narrow")
  expect(
    plan({ ...narrow, seam: "0.499", length: "2.998" }).result?.horizontal.joins
  ).toBe(999)
  expect(
    plan({ ...narrow, seam: "0.499", length: "2.999" }).result?.horizontal.error
  ).toBe("limit")
})
