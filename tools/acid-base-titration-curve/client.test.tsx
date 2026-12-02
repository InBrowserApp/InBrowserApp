import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"

import { downloadBlob } from "@workspace/ui/lib/download-blob"

import Client from "./client"
import m from "./messages/en.json"

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))

afterEach(() => {
  cleanup()
  vi.clearAllMocks()
})

function button(name: string) {
  return screen.getByRole<HTMLButtonElement>("button", { name })
}

function field(name: string) {
  return screen.getByRole<HTMLInputElement>("textbox", {
    name: new RegExp(name),
  })
}

function slider() {
  return screen.getByRole("slider", { name: m.addedVolume })
}

test("scrubs with keys or chart taps, jumps to equivalence and exports the curve", () => {
  const { container } = render(<Client messages={m} lang="en" />)
  expect(slider().getAttribute("aria-valuetext")).toBe("0 mL, pH 2.88")
  fireEvent.click(button(m.equivalence))
  expect(slider().getAttribute("aria-valuetext")).toBe("25 mL, pH 8.72")
  fireEvent.keyDown(slider(), { key: "End" })
  expect(slider().getAttribute("aria-valuetext")).toMatch(/^50 mL/)
  const plot = container.querySelector("[data-titration-plot]")!
  vi.spyOn(plot, "getBoundingClientRect").mockReturnValue(
    new DOMRect(10, 0, 240, 100)
  )
  fireEvent.pointerUp(plot, { button: 2, clientX: 70 })
  expect(slider().getAttribute("aria-valuetext")).toMatch(/^50 mL/)
  fireEvent.pointerUp(plot, { button: 0, clientX: 70 })
  expect(slider().getAttribute("aria-valuetext")).toBe("12.5 mL, pH 4.75")
  expect(button(m.halfEquivalence).getAttribute("aria-pressed")).toBe("true")
  fireEvent.click(button(m.download))
  expect(downloadBlob).toHaveBeenCalledWith(
    expect.any(Blob),
    "titration-curve.csv"
  )
})

test("keeps custom concentrations on switching models and resets the fields on request", () => {
  render(<Client messages={m} lang="en" />)
  fireEvent.change(field(m.sampleVolume), { target: { value: "50" } })
  fireEvent.change(field(m.titrantConcentration), { target: { value: "0.5" } })
  fireEvent.click(button(m.equivalence))
  const pair = screen.getByRole("combobox", { name: m.mode })
  fireEvent.change(pair, { target: { value: "strongAcid" } })
  expect(screen.queryByLabelText(m.acidPKa)).toBeNull()
  expect(screen.queryByRole("button", { name: m.halfEquivalence })).toBeNull()
  expect(slider().getAttribute("aria-valuetext")).toBe("10 mL, pH 7.00")
  fireEvent.change(pair, { target: { value: "weakBase" } })
  expect(field(m.basePKb).value).toBe("4.75")
  expect(slider().getAttribute("aria-valuetext")).toMatch(/^10 mL, pH 5\./)
  fireEvent.click(button(m.reset))
  expect(field(m.sampleVolume).value).toBe("25")
  expect(slider().getAttribute("aria-valuetext")).toBe("0 mL, pH 11.12")
})

test("accepts local decimal commas and keeps the plot in place during an invalid edit", () => {
  const { container } = render(<Client messages={m} lang="de" />)
  const concentration = field(m.sampleConcentration)
  const graph = screen.getByRole("img", { name: m.chart })
  expect(concentration.value).toBe("0,100")
  fireEvent.change(concentration, { target: { value: "0,25" } })
  fireEvent.click(button(m.equivalence))
  expect(slider().getAttribute("aria-valuetext")).toMatch(/^62,5 mL/)
  fireEvent.change(concentration, { target: { value: "" } })
  expect(concentration.getAttribute("aria-invalid")).toBe("true")
  expect(button(m.download).disabled).toBe(true)
  expect(screen.getByRole("img", { name: m.chart })).toBe(graph)
  fireEvent.pointerUp(container.querySelector("[data-titration-plot]")!, {
    button: 0,
    clientX: 35,
  })
  fireEvent.change(concentration, { target: { value: "0,001" } })
  expect(concentration.getAttribute("aria-invalid")).toBeNull()
  expect(slider().getAttribute("aria-valuetext")).toMatch(/^0,25 mL/)
})

test("accepts Arabic digits and keeps huge-volume tick labels compact", () => {
  render(<Client messages={m} lang="ar" />)
  fireEvent.change(field(m.sampleVolume), { target: { value: "٢٥٠" } })
  fireEvent.change(field(m.sampleConcentration), { target: { value: "١" } })
  fireEvent.change(field(m.titrantConcentration), {
    target: { value: "٠٫٠٠١" },
  })
  fireEvent.click(button(m.equivalence))
  const eq = new Intl.NumberFormat("ar").format(250_000)
  expect(slider().getAttribute("aria-valuetext")).toContain(`${eq} mL`)
})
