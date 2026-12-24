import { cleanup, render, screen, fireEvent } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { calculate, example, switchFormat } from "./core/edpi"
import Tool from "./client"
import m from "./messages/en.json"
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
const run = (patch: Partial<typeof example> = {}, lang = "en") =>
  calculate({ ...example, ...patch }, lang)
test("keeps effective sensitivity constant when DPI doubles", () => {
  expect(run()).toMatchObject({ edpi: "320", match: "0.2" })
  expect(run({ sensitivity: "8", percent: true })).toMatchObject({
    edpi: "64",
    match: "4",
  })
  expect(run({ target: "300" }).match).toBe("1.066666667")
})
test("keeps current eDPI when the new DPI is missing or invalid", () => {
  expect(run({ target: "" })).toEqual({
    errors: {},
    edpi: "320",
    match: undefined,
    unavailable: false,
  })
  expect(run({ target: "0" })).toMatchObject({
    errors: { target: "positive" },
    edpi: "320",
  })
  expect(run({ dpi: "-1", sensitivity: "1e10" }).errors).toEqual({
    dpi: "positive",
    sensitivity: "positive",
  })
  expect(run({ sensitivity: "" }).edpi).toBeUndefined()
})
test("checks the unrounded percentage including the 100% boundary", () => {
  expect(run({ percent: true, sensitivity: "101" }).errors.sensitivity).toBe(
    "limit"
  )
  expect(run({ percent: true, sensitivity: "50", target: "400" }).match).toBe(
    "100"
  )
  expect(
    run({ percent: true, sensitivity: "50.0000000001", target: "400" })
  ).toMatchObject({ unavailable: true, match: undefined })
})
test("accepts game decimals and localized settings without grouping sensitivity", () => {
  for (const sensitivity of ["0,125", "0.125"])
    expect(
      run({ dpi: "1.600", sensitivity, target: "800" }, "de")
    ).toMatchObject({ edpi: "200", match: "0,25" })
  expect(run({ dpi: "٨٠٠", sensitivity: "٠٫٤" }, "ar").edpi).toBe(
    (320).toLocaleString("ar")
  )
})
test("copies individual values, clears and restores the example", () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Tool lang="en" messages={m} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const change = (label: string, value: string) =>
    fireEvent.change(screen.getByLabelText(label), { target: { value } })
  click(m.copyEdpi)
  expect(writeText).toHaveBeenCalledWith("320")
  change(m.format, "percent")
  expect(screen.getByText("20%")).toBeTruthy()
  expect(screen.getByText("320")).toBeTruthy()
  change(m.sensitivity + " (%)", "8")
  expect(screen.getByText("4%")).toBeTruthy()
  click(m.copyMatch)
  expect(writeText).toHaveBeenCalledWith("4")
  change(m.target, "50")
  expect(screen.getByRole("alert").textContent).toBe(m.unavailable)
  change(m.target, "-2")
  expect(screen.getByRole("alert").textContent).toBe(m.positive)
  click(m.clear)
  expect(screen.getByText(m.missing)).toBeTruthy()
  expect(document.activeElement).toBe(screen.getByLabelText(m.dpi))
  click(m.example)
  expect(screen.getByText("0.2")).toBeTruthy()
})

test("preserves sensitivity across format changes, even above 100%", () => {
  for (const sensitivity of ["", "bad", "1,5", "0,00000000000000125"]) {
    const start = { ...example, sensitivity }
    const percent = switchFormat(start, "de")
    if (sensitivity === "1,5") expect(percent.sensitivity).toBe("150")
    expect(switchFormat(percent, "de")).toEqual(start)
  }
  expect(
    run({ dpi: "८००", sensitivity: "०.४", target: "१६००" }, "hi")
  ).toMatchObject({ edpi: "320", match: "0.2" })
})
test("distinguishes invalid values from missing input", () => {
  render(<Tool lang="en" messages={m} />)
  for (const key of ["dpi", "sensitivity"] as const) {
    const input = screen.getByLabelText(m[key])
    fireEvent.change(input, { target: { value: "0" } })
    expect(screen.queryByText(m.missing)).toBeNull()
    fireEvent.change(input, { target: { value: example[key] } })
  }
})
