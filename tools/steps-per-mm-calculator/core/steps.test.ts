import { expect, it } from "vitest"
import { calculate, format, sample } from "./steps"

it("uses full motor steps and the driver subdivision", () => {
  expect(calculate(sample, "belt", "en")).toEqual({
    steps: 80,
    travel: 40,
    pulses: 3200,
    resolution: 12.5,
  })
  expect(
    calculate({ ...sample, full: "400", micro: "1" }, "belt", "en")
  ).toMatchObject({ steps: 10, travel: 40 })
})

it("agrees for a known lead and a four-start screw", () => {
  const known = calculate({ ...sample, thread: "" }, "known", "en")
  expect(known).toEqual(calculate({ ...sample, lead: "" }, "derive", "en"))
  expect(known).toMatchObject({ steps: 400, travel: 8, resolution: 2.5 })
})

it("accepts localized decimal pitch and copies a plain number", () => {
  const result = calculate(
    { ...sample, pitch: "２，５４", teeth: "16" },
    "belt",
    "de"
  )
  expect(result.travel).toBeCloseTo(40.64)
  expect(result.steps).toBeCloseTo(78.7401574803)
  expect(format(result.travel!, "de")).toBe("40,64")
  expect(format(result.travel!, "en")).toBe("40.64")
  expect(format(3200, "en")).toBe("3200")
})

it("rejects incomplete input and invalid counts and lengths", () => {
  expect(calculate({ ...sample, micro: "" }, "belt", "en").error).toBe("empty")
  for (const teeth of ["0", "1.5", "1.0000000000000001", "bad"]) {
    expect(calculate({ ...sample, teeth }, "belt", "en")).toEqual({
      error: "integer",
      field: "teeth",
    })
  }
  for (const lead of ["-1", "0", "bad"]) {
    expect(calculate({ ...sample, lead }, "known", "en")).toEqual({
      error: "positive",
      field: "lead",
    })
  }
  expect(
    calculate({ ...sample, full: "9007199254740991" }, "belt", "en").error
  ).toBe("range")
  expect(calculate({ ...sample, lead: "1e-310" }, "known", "en").error).toBe(
    "range"
  )
})

it("checks active fields before prompting for missing measurements", () => {
  const input = { ...sample, full: "", pitch: "２".repeat(129), lead: "-1" }
  expect(calculate(input, "belt", "en")).toEqual({
    error: "range",
    field: "pitch",
  })
  expect(calculate(input, "known", "en")).toEqual({
    error: "positive",
    field: "lead",
  })
  expect(calculate(input, "derive", "en")).toEqual({ error: "empty" })
})
