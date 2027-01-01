import {
  cleanup,
  render,
  screen,
  fireEvent,
  waitFor,
} from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { fields, angles, calculate, read } from "./core/polygon"
import Client from "./client"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

test("solves a square from each measurement and distinguishes the saw setting", () => {
  const square = {
    area: 64,
    perimeter: 32,
    side: 8,
    radius: Math.sqrt(32),
    inradius: 4,
    interior: 90,
    exterior: 90,
    miter: 45,
  }
  for (const field of fields) {
    const result = { ...calculate(4, field, square[field]), ...angles(4) }
    for (const key of [...fields, "interior", "exterior", "miter"] as const)
      expect(result[key]).toBeCloseTo(square[key], 10)
  }
  expect(calculate(3, "side", 2).area).toBeCloseTo(Math.sqrt(3), 10)
})
test("handles localized decimals and rejects invalid or out of range dimensions", () => {
  expect(read("３，７５", "de")).toBe(3.75)
  expect(read("١٠", "ar", true)).toBe(10)
  for (const raw of ["0", "-1", "0.0000001", "1000000001", "1e3", ""])
    expect(read(raw, "en")).toBeNull()
  for (const raw of ["2", "4.2", "1001"])
    expect(read(raw, "en", true)).toBeNull()
})
test("changes the known dimension, redraws and copies a unitless result", async () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Client lang="en" messages={m} />)
  const [count, value] = screen.getAllByRole("textbox")
  const [field, unit] = screen.getAllByRole("combobox")
  function change(el: HTMLElement | undefined, v: string) {
    fireEvent.change(el!, { target: { value: v } })
  }
  expect(screen.getByText("259.8076211 cm²")).toBeTruthy()
  change(field, "radius")
  change(value, "12345.678915")
  expect(screen.getAllByText("12345.67892 cm")).toHaveLength(2)
  fireEvent.click(screen.getByText(m.clear))
  expect(screen.getByText("30°")).toBeTruthy()
  expect(screen.queryByText(m.copy)).toBeNull()
  change(field, "area")
  change(count, "4")
  change(value, "64")
  expect(screen.getByText("8 cm")).toBeTruthy()
  change(unit, "")
  expect(screen.getByText("8")).toBeTruthy()
  fireEvent.click(screen.getByText(m.copy))
  await waitFor(() =>
    expect(writeText).toHaveBeenCalledWith(
      expect.stringContaining("Miter setting from square · 45°")
    )
  )
  change(count, "3")
  expect(screen.getByText("120°")).toBeTruthy()
  change(count, "1000")
  expect(
    screen
      .getByRole("img")
      .querySelector("polygon")!
      .getAttribute("points")!
      .split(" ")
  ).toHaveLength(1000)
  change(count, "2")
  expect(screen.getByRole("alert").textContent).toBe(m.invalidSides)
  expect(screen.queryByRole("img")).toBeNull()
  change(count, "")
  change(value, "-1")
  expect(screen.getByRole("alert").textContent).toBe(m.invalid)
  expect(screen.queryByText(m.copy)).toBeNull()
  fireEvent.click(screen.getByText(m.clear))
  fireEvent.click(screen.getByText(m.example))
  expect(screen.getByText("120°")).toBeTruthy()
})
test("keeps units and numbers together when copying in RTL", async () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Client lang="ar" messages={m} />)
  fireEvent.click(screen.getByText(m.copy))
  await waitFor(() =>
    expect(writeText).toHaveBeenCalledWith(
      expect.stringContaining(
        "\u2066" + new Intl.NumberFormat("ar").format(10) + " cm\u2069"
      )
    )
  )
})
