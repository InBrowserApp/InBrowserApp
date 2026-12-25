import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, it, vi } from "vitest"
import Calculator from "./client"
import { components, calculate } from "./core/wind"
import m from "./messages/en.json"
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
it("projects the wind source onto the heading and right side", () => {
  const { cross, along } = components(180, 210, 20)
  expect(cross).toBeCloseTo(10)
  expect(along).toBeCloseTo(17.320508)
  expect(components(350, 20, 20).cross).toBeCloseTo(10)
  expect(components(10, 340, 20).cross).toBeCloseTo(-10)
})
it("eliminates stray components at right angles", () => {
  expect(components(0, 360, 10)).toMatchObject({ cross: 0, along: 10 })
  expect(components(20.001, 200.001, 10)).toMatchObject({
    cross: 0,
    along: -10,
  })
  expect(components(340, 70, 10)).toMatchObject({ cross: 10, along: 0 })
  expect(components(180, 90, 10)).toMatchObject({ cross: -10, along: 0 })
})
it("reads localized inputs and distinguishes invalid from incomplete", () => {
  expect(
    calculate({ heading: "１９９,５", from: "๑๒๐", speed: "5,25" }, "de")
      .opposite
  ).toBe("19,5")
  expect(
    calculate({ heading: "١٨٠", from: "٢١٠", speed: "٢٠" }, "ar").result?.cross
  ).toBeCloseTo(10)
  for (const speed of ["10000", "-2", "1e3", "2.0001", "x"]) {
    const r = calculate({ heading: "361", from: "", speed }, "en")
    expect(r.invalid).toEqual(["heading", "speed"])
    expect(r.result).toBeUndefined()
  }
})
const click = (name: string) =>
  fireEvent.click(screen.getByRole("button", { name }))
const fill = (name: string, value: string) =>
  fireEvent.change(screen.getByLabelText(name), { target: { value } })
it("changes sides and units, clears and restores the worked example", () => {
  render(<Calculator lang="en" messages={m} />)
  screen.getByText(m.right)
  screen.getByText("17.32 kt")
  click(m.opposite)
  screen.getByText(m.left)
  screen.getByText(m.tail)
  fill(m.unit, "mph")
  screen.getByText("10 mph")
  click(m.clear)
  screen.getByText(m.empty)
  expect(document.activeElement).toBe(screen.getByLabelText(m.heading))
  click(m.example)
  screen.getByText("10 kt")
})
it("shows invalid, calm, direct and near-zero wind states", () => {
  render(<Calculator lang="en" messages={m} />)
  fill(m.from, "-10")
  screen.getByRole("alert")
  expect(
    screen.getByRole("button", { name: m.copy }).hasAttribute("disabled")
  ).toBe(true)
  fill(m.from, "90")
  screen.getByText(m.along)
  fill(m.from, "180.001")
  screen.getByText("< 0.01 kt")
  fill(m.speed, "0")
  screen.getByText(m.calm)
})

it("rounds both directions consistently and preserves decimal commas", () => {
  render(<Calculator lang="de" messages={m} />)
  fill(m.heading, "180,5")
  fill(m.from, "210,5")
  fill(m.speed, "20,01")
  screen.getByText("10,01 kt")
  screen.getByText(m.right)
  click(m.opposite)
  screen.getByDisplayValue("0,5")
  screen.getByText("10,01 kt")
  screen.getByText(m.left)
  click(m.opposite)
  screen.getByDisplayValue("180,5")
})
it("isolates the inequality and speed unit when copying into RTL text", async () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Calculator lang="he" messages={m} />)
  fill(m.from, "180.001")
  click(m.copy)
  await screen.findByText(m.copied)
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("\u2066< 0.01 kt\u2069")
  )
})
