import { expect, it } from "vitest"
import { convert, units } from "./convert"

const [mg, mmol, grams] = units

it("converts from each unit before rounding the two results", () => {
  expect(convert("90", mg, "en")).toEqual(["90", "5.0", "0.90"])
  expect(convert("5.5", mmol, "en")).toEqual(["99", "5.5", "0.99"])
  expect(convert("1.08", grams, "en")).toEqual(["108", "6.0", "1.08"])
  expect(convert("0.945", grams, "en")).toEqual(["95", "5.3", "0.945"])
  expect(convert("0.944", grams, "en")).toEqual(["94", "5.2", "0.944"])
  expect(convert("0.014", grams, "en")).toEqual(["1", "0.1", "0.014"])
  expect(convert("18", grams, "en")).toEqual(["1800", "100.0", "18"])
})

it("respects the locale without treating grouped values as readings", () => {
  expect(convert("5,5", mmol, "fr")).toEqual(["99", "5,5", "0,99"])
  expect(convert(" ５．５ ", mmol, "ja")).toEqual(["99", "５．５", "0.99"])
  expect(convert("٥٫٥", mmol, "ar")?.[0]).toBe((99).toLocaleString("ar"))
  expect(convert("", mg, "en")).toBeUndefined()
  for (const raw of ["1,000", "1e2", "90 mg/dL", "9".repeat(17)])
    expect(convert(raw, mg, "en")).toBe("format")
  for (const raw of ["-90", "0", "1801"])
    expect(convert(raw, mg, "en")).toBe("range")
  expect(convert("0.09", mmol, "en")).toBe("range")
})
