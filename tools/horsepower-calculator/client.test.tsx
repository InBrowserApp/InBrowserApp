import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import Client from "./client"
import { calculate, defaults, type Values, type Field } from "./core/power"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
const values = { power: "100", torque: "250", speed: "3000" }
const solve = (target: Field, patch: Partial<Values> = {}, lang = "en") =>
  calculate(target, { ...values, ...patch }, defaults, lang)
test("distinguishes mechanical and metric horsepower at the same operating point", () => {
  expect(solve("power")).toMatchObject({
    result: "105.323629",
    metric: "106.784432 PS",
    kw: "78.5398163 kW",
  })
  expect(
    calculate(
      "power",
      { ...values, torque: "550", speed: "1" },
      { ...defaults, torque: "lbf·ft", speed: "rad/s" },
      "en"
    ).result
  ).toBe("1")
  expect(Number(solve("torque").result)).toBeCloseTo(
    74569.987158 / (100 * Math.PI),
    5
  )
  expect(Number(solve("speed").result)).toBeCloseTo(
    (74569.987158 * 30) / Math.PI / 250,
    2
  )
})
test("distinguishes zero output from an unknown torque or speed", () => {
  expect(solve("power", { speed: "-0" }).result).toBe("0")
  expect(solve("torque", { power: "0" }).result).toBe("0")
  expect(solve("speed", { torque: "0" }).error).toBe("zero")
  expect(solve("torque", { speed: "0", power: "0" }).invalid).toEqual(["speed"])
})
test("handles missing values, syntax, extreme scales and local digits", () => {
  for (const torque of ["-1", "1.000", "1e4", "x", "2".repeat(21)])
    expect(solve("power", { torque }, "de").invalid).toEqual(["torque"])
  expect(solve("power", { torque: "" }).result).toBeUndefined()
  expect(solve("power", { torque: "0.000001" }).result).toContain("E-")
  expect(solve("power", { speed: "100000000000000" }).nextInput).toBe("")
  for (const [lang, torque] of [
    ["fr", "2,5"],
    ["ar", "٢٫٥"],
    ["th", "๒.๕"],
    ["ja", "２．５"],
    ["hi", "२.५"],
  ] as const)
    expect(solve("power", { torque }, lang).result).toBe(
      (1.05323629).toLocaleString(lang, { maximumSignificantDigits: 9 })
    )
})
const fill = (name: string, value: string) =>
  fireEvent.change(screen.getByLabelText(name), { target: { value } })
const click = (name: string) =>
  fireEvent.click(screen.getByRole("button", { name }))
test("carries forward the current result and unit across inverse calculations", () => {
  render(<Client lang="de" messages={m} />)
  fill("Unit for Shaft power", "kW")
  fill(m.solve, "torque")
  screen.getByDisplayValue("78,5398163397")
  screen.getByText("250")
  fill(m.solve, "speed")
  screen.getByText("3000")
  fill("Torque T", "0")
  screen.getByRole("alert")
  fill("Unit for Rotational speed", "rad/s")
  fill(m.solve, "power")
  screen.getByDisplayValue("3000")
  screen.getByDisplayValue("rpm")
  screen.getByText("0")
  fill("Unit for Rotational speed", "rad/s")
  fill("Rotational speed ω", "1")
  click(m.clear)
  expect(document.activeElement).toBe(screen.getByLabelText("Torque T"))
  click(m.example)
  screen.getByText("105,323629")
  fill(m.solve, "torque")
  click(m.clear)
  click(m.example)
  screen.getByText("250")
})
test("isolates clipboard units in RTL text", () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Client lang="he" messages={m} />)
  click(m.copy)
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("\u2066105.323629 hp\u2069")
  )
})

test("keeps the original torque and unit when standstill makes the inverse undefined", () => {
  render(<Client lang="en" messages={m} />)
  fill("Rotational speed n", "0")
  fill(m.solve, "torque")
  screen.getByRole("alert")
  fill("Unit for Torque", "lbf·ft")
  fill(m.solve, "power")
  screen.getByDisplayValue("250")
  screen.getByDisplayValue("N·m")
  screen.getByText("0")
})
test("does not carry scientific notation into decimal fields after rounding", () => {
  const result = calculate(
    "power",
    { ...values, torque: "999999999999.9", speed: "1" },
    { ...defaults, power: "W", speed: "rad/s" },
    "en"
  )
  expect(result.result).toBe("1E12")
  expect(result.nextInput).toBe("")
})
