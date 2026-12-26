import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import Tool from "./client"
import { calculate, example, type Field } from "./core/bend"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
function bend(values: Partial<Record<Field, string>>) {
  const inputs = example("en")
  for (const key of Object.keys(values) as Field[])
    inputs[key].text = values[key]!
  return calculate(inputs, "mm", "en")
}

test("a 90 degree bracket loses one deduction from its two outside dimensions", () => {
  const r = bend({}).result!
  expect(r.allowance).toBeCloseTo(1.9 * Math.PI, 12)
  expect(r.setback).toBeCloseTo(5, 12)
  expect(r.deduction).toBeCloseTo(4.030974, 6)
  expect(r.flat).toBeCloseTo(75.969026, 6)
})

test("an obtuse inside angle needs a smaller setback than an acute one", () => {
  const open = bend({ angle: "60" }).result!
  expect(open.inside).toBe(120)
  expect(open.setback).toBeCloseTo(5 / Math.sqrt(3), 12)
  const tight = bend({ angle: "120", radius: "0", factor: "0.5" }).result!
  expect(tight.inside).toBe(60)
  expect(tight.setback).toBeCloseTo(2 * Math.sqrt(3), 12)
  expect(tight.allowance).toBeCloseTo((2 * Math.PI) / 3, 12)
})

test("legs can end at the tangent, but cannot terminate inside the bend", () => {
  const exact = bend({ a: "5", b: "5" }).result!
  expect(exact.flat).toBeCloseTo(exact.allowance, 12)
  const short = bend({ a: "4.99", b: "" })
  expect(short.errors).toEqual({ a: "short", b: "positive" })
  expect(short.result?.allowance).toBe(exact.allowance)
  expect(short.result?.flat).toBeUndefined()
})

test("rejects invalid dimensions, angle extremes and nonphysical factors", () => {
  expect(
    bend({ angle: "180", factor: "0", radius: "-1", thickness: "0" }).errors
  ).toEqual({
    angle: "angleError",
    factor: "factorError",
    radius: "nonnegative",
    thickness: "positive",
  })
  expect(bend({ angle: "0", factor: "0.51", a: "1e2" }).errors).toEqual({
    angle: "angleError",
    factor: "factorError",
    a: "positive",
  })
})

test("preserves mixed source units and localized decimal text", () => {
  const inputs = example("de")
  inputs.thickness = { text: "０，１", unit: "in" }
  inputs.a = { text: "5,54", unit: "mm" }
  expect(calculate(inputs, "mm", "de").display.thickness).toBe("2,54")
  expect(calculate(inputs, "in", "de").errors).toEqual({})
  expect(calculate(inputs, "mm", "de").result!.flat).toBeCloseTo(
    calculate(inputs, "in", "de").result!.flat! * 25.4,
    10
  )
})

const edit = (name: string, value: string) =>
  fireEvent.change(screen.getByLabelText(name, { exact: false }), {
    target: { value },
  })
const click = (name: string) =>
  fireEvent.click(screen.getByRole("button", { name }))

test("the displayed setback is usable as an outside leg in both units", () => {
  render(<Tool lang="en" messages={m} />)
  for (const angle of ["60", "120"]) {
    edit(m.angle, angle)
    for (const unit of ["mm", "in"]) {
      click(unit)
      const shown = screen.getByText(m.setback).nextElementSibling!.textContent!
      edit(m.a, shown.split(" ")[0]!)
      expect(screen.queryByText(m.short)).toBeNull()
      expect(screen.queryByText("—")).toBeNull()
    }
  }
})

test("updates outputs, hides invalid geometry and resets", () => {
  render(<Tool lang="en" messages={m} />)
  screen.getByText("75.96903 mm")
  edit(m.b, "3")
  screen.getByText(m.short)
  screen.getByText("—")
  screen.getByText("4.030974 mm")
  click("in")
  edit(m.factor, "")
  screen.getByText(m.factorError)
  expect(screen.queryByRole("status")).toBeNull()
  click(m.reset)
  screen.getByText("75.96903 mm")
  screen.getByRole("img", { name: m.diagram })
})

test("copy includes the displayed minimum and omits impossible flat lengths", async () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Tool lang="en" messages={m} />)
  edit(m.angle, "60")
  edit(m.a, "1")
  screen.getByText("2.886752 mm")
  click(m.copy)
  await screen.findByText(m.copied)
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("Outside setback\t2.886752 mm")
  )
  expect(writeText).not.toHaveBeenCalledWith(expect.stringContaining(m.flat))
})
