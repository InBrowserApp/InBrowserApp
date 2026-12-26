import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import Calculator from "./client"
import { calculate, type Inputs } from "./optics"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})
function run(overrides: Partial<Inputs> = {}, lang = "en") {
  return calculate(
    {
      scope: "1200",
      eyepiece: "10",
      aperture: "200",
      apparent: "60",
      factor: "",
      ...overrides,
    },
    lang
  )
}
test("applies the accessory factor exactly once before deriving exit pupil and true field", () => {
  expect(run().result).toEqual({ power: 120, pupil: 200 / 120, field: 0.5 })
  expect(run({ factor: "2" }).result).toEqual({
    power: 240,
    pupil: 200 / 240,
    field: 0.25,
  })
  expect(
    run({ factor: "0,63", scope: "1.200", eyepiece: "12,5" }, "de").result
      ?.power
  ).toBeCloseTo(60.48)
  expect(run({ factor: "٠٫٥", scope: "١٢٠٠" }, "ar").result?.power).toBe(60)
  expect(run({ scope: "๑๒๐๐" }, "th").result?.power).toBe(120)
})
test("requires both focal lengths and distinguishes missing and invalid accessories", () => {
  expect(run({ eyepiece: "" })).toEqual({ errors: {} })
  for (const factor of ["0", "-2", "1e200", "2x", "9".repeat(70)]) {
    expect(run({ factor })).toEqual({ errors: { factor: "invalid" } })
  }
  for (const apparent of ["180", "0", "-3", "200"])
    expect(run({ apparent }).errors.apparent).toBe("angle")
  expect(run({ aperture: "", apparent: "" }).result).toEqual({ power: 120 })
})
test("copies visible values and removes stale output when editing and clearing", async () => {
  const copy = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue()
  render(<Calculator lang="en" messages={m} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const edit = (label: string, value: string) =>
    fireEvent.change(screen.getByLabelText(label), { target: { value } })
  click(m.example)
  screen.getByText("120×")
  click(m.copy)
  await screen.findByRole("button", { name: m.copied })
  expect(copy).toHaveBeenCalledWith(
    "Magnification: 120×\nExit pupil: 1.67 mm\nApprox. true field of view: ≈ 0.5°"
  )
  edit(m.apparent, "180")
  screen.getByText(m.angle)
  expect(screen.queryByText(m.field)).toBeNull()
  expect(screen.queryByRole("button", { name: m.copy })).toBeNull()
  expect(screen.queryByRole("button", { name: m.copied })).toBeNull()
  edit(m.apparent, "2")
  screen.getByText("≈ 0.0167°")
  edit(m.factor, "0")
  screen.getByText(m.invalid)
  expect(screen.queryByText("120×")).toBeNull()
  click(m.clear)
  screen.getByText(m.prompt)
})
