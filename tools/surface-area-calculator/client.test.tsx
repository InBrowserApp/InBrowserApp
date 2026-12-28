import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import type { Dimensions, Shape, Round } from "@workspace/solid-dimensions"
import Calculator from "./client"
import { calculate, measurements } from "./core/area"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
const input: Dimensions = {
  length: { text: "1", unit: "yd" },
  width: { text: "12", unit: "in" },
  height: { text: "120", unit: "mm" },
  side: { text: "0.1", unit: "m" },
  radius: { text: "5", unit: "cm" },
  diameter: { text: "100", unit: "mm" },
}
function areas(shape: Shape, round: Round = "diameter") {
  return calculate(shape, round, input, "en").areas!
}
test("separates the wall, base, open and closed areas of a can", () => {
  const can = areas("cylinder")
  for (const [key, multiple] of [
    ["lateral", 120],
    ["base", 25],
    ["open", 145],
    ["total", 170],
  ] as const) {
    expect(can[key]!.toNumber()).toBeCloseTo(Math.PI * multiple, 10)
  }
  expect(areas("sphere", "radius").total.toNumber()).toBeCloseTo(
    Math.PI * 100,
    10
  )
  expect(measurements(areas("sphere"), "m", "en")).toHaveLength(1)
})
test("uses the face altitude for pyramids, not the corner edge", () => {
  const pyramid = areas("pyramid")
  expect(measurements(pyramid, "m", "de").map((row) => row.text)).toEqual([
    "0,036 m²",
    "0,026 m²",
    "0,01 m²",
    "0,13 m",
  ])
  const cone = areas("cone", "radius")
  expect(cone.slant?.toNumber()).toBe(13)
  expect(cone.total.toNumber()).toBeCloseTo(90 * Math.PI, 10)
})
test("mixes length units before converting square units", () => {
  const box = calculate(
    "box",
    "radius",
    { ...input, height: { text: "1", unit: "ft" } },
    "en"
  )
  expect(measurements(box.areas!, "ft", "en").map((row) => row.text)).toEqual([
    "14 ft²",
    "8 ft²",
    "3 ft²",
    "11 ft²",
  ])
  expect(areas("cube").open?.toNumber()).toBe(500)
  const tiny = calculate(
    "cube",
    "radius",
    { ...input, side: { text: "0.00001", unit: "cm" } },
    "en"
  )
  expect(measurements(tiny.areas!, "cm", "en")[0]?.text).toBe("6E-10 cm²")
})
test("switches measurements and area units, clears invalid results and restores examples", () => {
  render(<Calculator lang="en" messages={m} />)
  const change = (name: string, value: string) =>
    fireEvent.change(screen.getByLabelText(name), { target: { value } })
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  click(m.radius)
  expect(screen.getAllByRole("textbox")[0]).toHaveProperty("value", "5")
  change(m.shape, "cone")
  change(m.areaUnit, "mm")
  expect(screen.getByText("130 mm")).toBeTruthy()
  change(m.height + " · " + m.unit, "mm")
  expect(screen.queryByText("130 mm")).toBeNull()
  fireEvent.change(screen.getAllByRole("textbox")[0]!, {
    target: { value: "0" },
  })
  expect(screen.getByRole("alert").textContent).toBe(m.invalid)
  expect(screen.queryAllByRole("definition")).toHaveLength(0)
  expect(screen.getByRole("button", { name: m.copy })).toHaveProperty(
    "disabled",
    true
  )
  click(m.clear)
  expect(screen.getByText(m.empty)).toBeTruthy()
  click(m.example)
  expect(screen.getByText("130 mm")).toBeTruthy()
})
test("isolates a pyramid's linear and square units in RTL clipboard text", async () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Calculator lang="ar" messages={m} />)
  fireEvent.change(screen.getByLabelText(m.shape), {
    target: { value: "pyramid" },
  })
  fireEvent.change(screen.getAllByRole("textbox")[0]!, {
    target: { value: "１０" },
  })
  expect(screen.getByText("s = √((a/2)² + h²)")).toBeTruthy()
  fireEvent.click(screen.getByRole("button", { name: m.copy }))
  expect(await screen.findByText(m.copied)).toBeTruthy()
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("\u2066" + (13).toLocaleString("ar") + " cm\u2069")
  )
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining(
      "\u2066" + (360).toLocaleString("ar") + " cm²\u2069"
    )
  )
})
test("keeps unrelated dimensions when clearing a sphere and describes the height", () => {
  render(<Calculator lang="en" messages={m} />)
  const choose = (value: string) =>
    fireEvent.change(screen.getByLabelText(m.shape), { target: { value } })
  const first = () => screen.getAllByRole("textbox")[0]!
  choose("box")
  fireEvent.change(first(), { target: { value: "37" } })
  choose("sphere")
  fireEvent.click(screen.getByRole("button", { name: m.clear }))
  expect(first()).toBe(document.activeElement)
  expect(first()).toHaveProperty("value", "")
  fireEvent.click(screen.getByRole("button", { name: m.example }))
  choose("box")
  expect(first()).toHaveProperty("value", "37")
  choose("pyramid")
  const height = screen.getAllByRole("textbox")[1]!
  fireEvent.change(height, { target: { value: "0" } })
  const description = height
    .getAttribute("aria-describedby")!
    .split(" ")
    .map((id) => document.getElementById(id)?.textContent)
  expect(description).toEqual(["cm", m.invalid, m.hint])
})
