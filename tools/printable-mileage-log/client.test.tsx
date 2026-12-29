import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, it, vi } from "vitest"
import MileageLog from "./client"
import m from "./messages/en.json"
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
it("keeps the preview and the one-page print form in sync", () => {
  const print = vi.fn()
  vi.stubGlobal("print", print)
  const view = render(<MileageLog messages={m} />)
  const preview = screen.getByRole("region")
  const output = document.querySelector(".mileage-print")!
  expect(output.getAttribute("data-size")).toBe("A4")
  expect(preview.textContent).toContain("Distance (km)")
  fireEvent.change(screen.getByLabelText(m.unit), { target: { value: "mi" } })
  fireEvent.change(screen.getByLabelText(m.paper), {
    target: { value: "Letter" },
  })
  expect(output.getAttribute("data-size")).toBe("Letter")
  for (const sheet of [preview, output]) {
    expect(sheet.querySelectorAll("tbody tr")).toHaveLength(12)
    expect(sheet.querySelectorAll("tbody td")).toHaveLength(72)
    expect(sheet.textContent).toContain("Total distance (mi)")
    expect(sheet.textContent).not.toContain("(km)")
  }
  fireEvent.click(screen.getByRole("button", { name: m.print }))
  expect(print).toHaveBeenCalledOnce()
  view.unmount()
  expect(document.querySelector(".mileage-print")).toBeNull()
})

it("labels both odometer readings and keeps every trip cell blank", () => {
  render(<MileageLog messages={m} />)
  const preview = screen.getByRole("region", { name: m.title })
  const readings = preview.querySelector('th[scope="colgroup"]')
  expect(readings?.textContent).toContain(m.odometer)
  expect(readings?.getAttribute("colspan")).toBe("2")
  expect(
    preview.querySelector("colgroup:nth-of-type(2)")?.getAttribute("span")
  ).toBe("2")
  expect(
    Array.from(
      preview.querySelectorAll("thead tr:last-child th"),
      (cell) => cell.textContent
    )
  ).toEqual([m.start, m.end])
  expect(preview.querySelector("tbody")?.textContent).toBe("")
  expect(preview.querySelector("tfoot td")?.textContent).toBe("")
})
