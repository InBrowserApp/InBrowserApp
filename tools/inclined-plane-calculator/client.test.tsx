import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { blank, calculate } from "./core/incline"
import Client from "./client"
import m from "./messages/en.json"
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
const example = { mass: "10", angle: "30", static: "0.4", kinetic: "0.3" }
const solve = (patch: Partial<typeof blank> = {}, lang = "en") =>
  calculate({ ...example, ...patch }, lang)
test("distinguishes static friction from its upper bound", () => {
  const rest = solve({ static: "0.6" }).result!
  expect(rest.slides).toBe(false)
  expect(rest.maximum.toNumber()).toBeCloseTo(50.96, 2)
  expect(rest.friction.toNumber()).toBeCloseTo(49.03325, 7)
  expect(rest.net.isZero()).toBe(true)
  const slide = solve().result!
  expect(slide.slides).toBe(true)
  expect(slide.friction.toNumber()).toBeCloseTo(
    (0.3 * 98.0665 * Math.sqrt(3)) / 2,
    9
  )
  expect(slide.acceleration.toNumber()).toBeCloseTo(
    9.80665 * (0.5 - (0.3 * Math.sqrt(3)) / 2),
    9
  )
  expect(solve({ mass: "25" }).result!.acceleration.toNumber()).toBe(
    slide.acceleration.toNumber()
  )
})
test("resolves equality, horizontal and vertical limits", () => {
  expect(solve({ angle: "45", static: "1" }).result?.slides).toBe(false)
  expect(solve({ angle: "45.00000000001", static: "1" }).result?.slides).toBe(
    true
  )
  expect(
    solve({ angle: "0", static: "0", kinetic: "0" }).result!.friction.isZero()
  ).toBe(true)
  const free = solve({ angle: "90" }).result!
  expect(free.normal.isZero()).toBe(true)
  expect(free.acceleration.toNumber()).toBe(9.80665)
  expect(
    solve({ static: "0", kinetic: "0" }).result!.acceleration.toNumber()
  ).toBe(4.903325)
})
test("handles localized digits and invalid or incomplete values", () => {
  expect(
    solve({ mass: "１０", angle: "๓๐", static: "0,4", kinetic: "0,3" }, "de")
      .result?.slides
  ).toBe(true)
  expect(
    solve({ mass: "0", angle: "91", static: "−1", kinetic: "x" }).errors
  ).toEqual({
    mass: "massError",
    angle: "angleError",
    static: "coefficientError",
    kinetic: "invalid",
  })
  expect(solve({ angle: "-1", static: "0" }).errors).toEqual({
    angle: "angleError",
    kinetic: "orderError",
  })
  expect(solve({ mass: "1e200" }).errors.mass).toBe("invalid")
  for (const field of Object.keys(blank))
    expect(solve({ [field]: "" }).result).toBeNull()
})
test("moves the diagram, copies forces, clears and restores the example", async () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Client lang="en" messages={m} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const move = (value: string) =>
    fireEvent.change(screen.getByRole("slider"), { target: { value } })
  screen.getByText(m.slide)
  move("10")
  screen.getByText(m.rest)
  click(m.copy)
  await waitFor(() =>
    expect(writeText).toHaveBeenCalledWith(
      expect.stringContaining("Acceleration downhill — 0 m/s²")
    )
  )
  move("90")
  screen.getByText("9.80665 m/s²")
  fireEvent.change(screen.getByLabelText(m.mass), { target: { value: "0" } })
  screen.getByRole("alert")
  click(m.clear)
  screen.getByText(m.empty)
  click(m.example)
  for (const value of ["100000000", "0.000001"])
    fireEvent.change(screen.getByLabelText(m.mass), { target: { value } })
  screen.getByText(m.slide)
})

test("keeps the unrounded threshold visible and preserves typed angles", async () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Client lang="en" messages={m} />)
  const fields = screen.getAllByRole("textbox")
  fireEvent.change(fields[2]!, { target: { value: "1" } })
  screen.getByText("mg sin θ < μₛ N")
  fireEvent.change(fields[1]!, { target: { value: "45" } })
  screen.getByText("mg sin θ = μₛ N")
  fireEvent.change(fields[1]!, { target: { value: "45.00000000001" } })
  screen.getByText("mg sin θ > μₛ N")
  expect(screen.getByRole("slider").getAttribute("aria-valuetext")).toBe(
    "45.00000000001°"
  )
  fireEvent.click(screen.getByRole("button", { name: m.copy }))
  await waitFor(() =>
    expect(writeText).toHaveBeenCalledWith(
      expect.stringContaining("mg sin θ > μₛ N")
    )
  )
})
test("isolates copied formulas and units in right-to-left results", async () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Client lang="ar" messages={m} />)
  fireEvent.click(screen.getByRole("button", { name: m.copy }))
  await waitFor(() =>
    expect(writeText).toHaveBeenCalledWith(
      expect.stringContaining("\u2066mg sin θ > μₛ N\u2069")
    )
  )
  expect(writeText).toHaveBeenCalledWith(expect.stringContaining("m/s²\u2069"))
})
