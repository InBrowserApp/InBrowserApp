import { cleanup, render, fireEvent, screen } from "@testing-library/react"
import { afterEach, test, expect, vi } from "vitest"
import { blank, calculate, example, sliderDepth } from "./core/tank"
import Tool from "./client"
import m from "./messages/en.json"
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
  vi.useRealTimers()
})
const run = (patch: Partial<typeof example> = {}, lang = "en") =>
  calculate({ ...example, ...patch }, lang)
test("uses circular segment area rather than the depth fraction", () => {
  expect(run().result).toEqual({
    liquid: "1,842.55455",
    space: "7,582.22341",
    capacity: "9,424.77796",
    percent: "19.55%",
  })
  expect(run({ depth: "150" }).result?.space).toBe(run().result?.liquid)
  expect(run({ depth: "100", output: "m³" }).result).toMatchObject({
    liquid: "4.71238898",
    percent: "50%",
  })
  expect(run({ output: "us" }).result?.liquid).toBe("486.751417")
  expect(run({ output: "imperial" }).result?.liquid).toBe("405.305339")
})
test("handles both endpoints and preserves tiny complementary volumes", () => {
  expect(run({ depth: "0" }).result).toMatchObject({
    liquid: "0",
    percent: "0%",
  })
  expect(run({ depth: "200" }).result).toMatchObject({
    space: "0",
    percent: "100%",
  })
  const low = run({ depth: "0.000001" }).result
  expect(low?.liquid).toBe("0.00000000565685424")
  expect(low?.percent).toBe("< 0.01%")
  expect(run({ depth: "199.999999" }).result).toMatchObject({
    space: low?.liquid,
    percent: "> 99.99%",
  })
})
test("uses height for upright and rectangular tanks and cubes the unit scale", () => {
  expect(run({ shape: "vertical", length: "" }).result).toMatchObject({
    liquid: "1,570.79633",
    percent: "25%",
  })
  expect(run({ shape: "box", diameter: "" }).result).toMatchObject({
    liquid: "1,500",
    capacity: "6,000",
  })
  expect(
    run({
      shape: "box",
      unit: "in",
      output: "us",
      length: "11",
      width: "7",
      height: "3",
      depth: "3",
    }).result?.liquid
  ).toBe("1")
})
test("validates dimensions independently of the fill control", () => {
  expect(run(blank).result).toBeUndefined()
  expect(run({ length: "0", depth: "-1" }).errors).toEqual({
    length: "invalid",
    depth: "depthError",
  })
  expect(run({ depth: "201", length: "1e3" }).errors).toEqual({
    length: "invalid",
    depth: "over",
  })
  const state = run({ length: "", diameter: "2,5", depth: "1,25" }, "de")
  expect(state.level).toBe(0.5)
  expect(sliderDepth(state.max!, 50, "de")).toBe("1,25")
})
test("changes the level, tank and units and copies a labeled result", () => {
  vi.useFakeTimers()
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Tool lang="en" messages={m} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const change = (el: HTMLElement, value: string) =>
    fireEvent.change(el, { target: { value } })
  const selects = screen.getAllByRole("combobox")
  change(screen.getByRole("slider"), "50")
  expect(screen.getByText("50%")).toBeTruthy()
  const length = screen.getByLabelText("Length (cm)")
  change(length, "")
  expect(screen.getByRole("slider").getAttribute("aria-valuetext")).toBe(
    "100 cm"
  )
  change(length, "300")
  change(selects[0]!, "vertical")
  expect(
    screen.getByText("3,141.59265 L", { selector: "output bdi" })
  ).toBeTruthy()
  change(selects[0]!, "box")
  change(selects[1]!, "mm")
  change(selects[2]!, "us")
  click(m.copy)
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("Liquid volume · 0.792516157 US gallons")
  )
  change(selects[2]!, "imperial")
  expect(
    screen.getByText(/Imperial gallons/, { selector: "output bdi" })
  ).toBeTruthy()
  change(screen.getByLabelText("Liquid depth (mm)"), "201")
  expect(screen.getByRole("alert").textContent).toBe(m.over)
  click(m.clear)
  vi.advanceTimersToNextFrame()
  expect(document.activeElement).toBe(screen.getByLabelText("Length (mm)"))
  expect(screen.getByText(m.empty)).toBeTruthy()
  click(m.example)
  vi.advanceTimersToNextFrame()
  expect(document.activeElement).toBe(screen.getByLabelText("Diameter (cm)"))
  expect(screen.getByText("19.55%")).toBeTruthy()
})
test("retains small segment precision at the input length limits", () => {
  const volume = run({
    diameter: "100000000000000000000000",
    depth: "0.00000000000000000000000001",
  }).result!.liquid
  expect(Number(volume)).toBe(1.26491106e-28)
})
test("keeps RTL clipboard measurements and inequalities together", () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Tool lang="he" messages={m} />)
  fireEvent.change(screen.getByLabelText("Liquid depth (cm)"), {
    target: { value: "0.000001" },
  })
  fireEvent.click(screen.getByText(m.copy))
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("\u20660.000001 cm\u2069")
  )
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("\u2066< 0.01%\u2069")
  )
})
