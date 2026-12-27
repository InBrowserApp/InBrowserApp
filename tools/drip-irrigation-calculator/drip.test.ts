import { expect, test } from "vitest"
import { calculate } from "./core/drip"
const inputs = {
  rate: "2",
  emitters: "2",
  plants: "12",
  water: "3",
  minutes: "30",
}

test("time depends on per-plant flow while zone demand scales with plant count", () => {
  expect(calculate(inputs, "minutes", "en").result).toEqual({
    minutes: 45,
    water: 3,
    perPlant: 4,
    total: 36,
    flow: 48,
    count: 24,
  })
  expect(
    calculate({ ...inputs, plants: "24" }, "minutes", "en").result
  ).toMatchObject({ minutes: 45, total: 72, flow: 96 })
})
test("checks timer settings and ignores the hidden field", () => {
  expect(
    calculate({ ...inputs, water: "" }, "water", "en").result
  ).toMatchObject({ minutes: 30, water: 2, total: 24 })
  expect(
    calculate({ ...inputs, rate: "0,5", minutes: "15,5" }, "water", "de").result
      ?.total
  ).toBeCloseTo(3.1)
  expect(
    calculate({ ...inputs, water: "１", rate: "０．５" }, "minutes", "ja")
      .result?.minutes
  ).toBe(60)
})
test("rejects nonpositive or malformed amounts and fractional or excessive counts", () => {
  for (const key of ["rate", "water", "emitters", "plants"] as const)
    for (const raw of [
      "x",
      "0",
      "-1",
      "1000001",
      "1e3",
      "1²",
      "00000000000000002",
      ...(key === "emitters" || key === "plants" ? ["1.2"] : []),
    ]) {
      const { invalid, result } = calculate(
        { ...inputs, [key]: raw },
        "minutes",
        "en"
      )
      expect(invalid[key]).toBe(true)
      expect(result).toBeUndefined()
    }
})

test("retains local grouping and waits for an empty field", () => {
  for (const lang of ["fr", "ru"]) {
    const plants = (10000).toLocaleString(lang)
    expect(
      calculate({ ...inputs, plants }, "minutes", lang).result?.total
    ).toBe(30000)
  }
  expect(calculate({ ...inputs, plants: "" }, "minutes", "en")).toEqual({
    invalid: {},
  })
})
