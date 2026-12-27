import { cleanup, render, screen, fireEvent } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import Converter from "./client"
import { estimate, type Inputs } from "./estimate"
import m from "./messages/en.json"

const oven: Inputs = { scale: "C", temperature: "200", start: "20", end: "25" }
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
test("uses the same unrounded starting temperature for both dials", () => {
  const { original, result } = estimate(oven, "en")
  expect(original).toEqual({ C: 200, F: 392 })
  expect(result).toMatchObject({ C: 185, F: 365, start: 16, end: 20, turn: 8 })
  expect(
    estimate({ ...oven, scale: "F", temperature: "392" }, "en").result
  ).toEqual(result)
  expect(
    estimate({ ...oven, temperature: "１８０", start: "１２", end: "" }, "ja")
      .result
  ).toMatchObject({ C: 165, F: 330, start: 10, turn: 5 })
})
test("reduces Fahrenheit exactly once, including a setting halfway between dial marks", () => {
  const single = {
    ...oven,
    scale: "F" as const,
    temperature: "350",
    start: "25",
    end: "",
  }
  expect(estimate(single, "en").result).toMatchObject({
    C: 165,
    F: 325,
    start: 20,
    turn: 10,
  })
  expect(
    estimate({ ...single, temperature: "３５２，５" }, "de").result?.F
  ).toBe(330)
  expect(
    estimate({ ...oven, temperature: "٢٠٠", start: "١", end: "" }, "ar").result
  ).toMatchObject({ C: 185, start: 1, turn: undefined })
})
test("keeps valid temperature conversions when timing needs correction", () => {
  const r = estimate({ ...oven, start: "26" }, "en")
  expect(r.original?.F).toBe(392)
  expect(r.errors).toEqual({ end: "orderError" })
  expect(r.result).toBeUndefined()
  for (const end of ["-1", "1.5", "25²", "1e2", "181"]) {
    const bad = estimate({ ...oven, end }, "en")
    expect(bad.errors.end).toBe("timeError")
    expect(bad.result).toBeUndefined()
  }
  for (const temperature of ["99.9", "250.1", "182.23", "20²", "-180"]) {
    expect(estimate({ ...oven, temperature }, "en").errors.C).toBe("tempError")
  }
  expect(estimate({ ...oven, start: "" }, "en").result).toBeUndefined()
})
test("edits either temperature, copies one time, and restores the example after errors", async () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  const { container } = render(<Converter lang="en" messages={m} />)
  const input = (k: string) =>
    container.querySelector<HTMLInputElement>('input[name="' + k + '"]')!
  const fill = (k: string, value: string) =>
    fireEvent.change(input(k), { target: { value } })
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  expect(input("F").value).toBe("392")
  fill("F", "350")
  expect(input("C").value).toBe("176.7")
  fill("end", "")
  click(m.copy)
  await screen.findByText(m.copied)
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("165 °C / 325 °F\n16 min")
  )
  fill("end", "10")
  expect(screen.getByRole("alert").textContent).toBe(m.orderError)
  expect(screen.queryByText(m.copy)).toBeNull()
  fill("end", "20")
  expect(screen.getByText("16 min")).toBeDefined()
  fill("C", "300")
  expect(input("F").value).toBe("")
  expect(screen.getByRole("alert").textContent).toContain("250 °C")
  click(m.clear)
  expect(input("C").value).toBe("")
  expect(document.activeElement).toBe(input("C"))
  click(m.example)
  expect(screen.getByText("16–20 min")).toBeDefined()
})
