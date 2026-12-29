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
