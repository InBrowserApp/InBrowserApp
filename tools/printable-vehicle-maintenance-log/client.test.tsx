import {
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react"
import { afterEach, expect, it, vi } from "vitest"
import VehicleMaintenanceLog from "./client"
import m from "./messages/en.json"
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
it("keeps the preview and the one-page print form in sync", () => {
  const print = vi.fn()
  vi.stubGlobal("print", print)
  const view = render(<VehicleMaintenanceLog messages={m} />)
  const preview = within(view.container).getByRole("region")
  const output = document.querySelector(".service-log-print")!
  expect(output.getAttribute("data-size")).toBe("A4")
  expect(preview.textContent).toContain("(km)")
  fireEvent.change(screen.getByLabelText(m.unit), { target: { value: "mi" } })
  fireEvent.change(screen.getByLabelText(m.paper), {
    target: { value: "Letter" },
  })
  expect(output.getAttribute("data-size")).toBe("Letter")
  for (const sheet of [preview, output]) {
    expect(sheet.querySelectorAll("tbody tr")).toHaveLength(10)
    expect(sheet.querySelectorAll("tbody td")).toHaveLength(60)
    expect(sheet.textContent).toContain("(mi)")
    expect(sheet.textContent).not.toContain("(km)")
  }
  fireEvent.click(screen.getByRole("button", { name: m.print }))
  expect(print).toHaveBeenCalledOnce()
  view.unmount()
  expect(document.querySelector(".service-log-print")).toBeNull()
})

it("keeps the next service separate from the current reading and prevents a stale printout", () => {
  render(<VehicleMaintenanceLog messages={m} />)
  const edit = (value: string) =>
    fireEvent.change(screen.getByLabelText(m.name), { target: { value } })
  const output = document.querySelector(".service-log-print")!
  const fields = output.querySelectorAll("th")
  expect(fields[1]?.textContent).toContain(m.odometer)
  expect(fields[5]?.textContent).toContain(m.due)
  expect(fields[5]?.textContent).toContain(m.when)
  const label = "🚙".repeat(32)
  edit("  " + label + " ")
  expect(output.querySelector("bdi")?.textContent).toBe(label)
  edit(label + "x")
  expect(screen.getByRole("alert").textContent).toBe(m.long)
  expect(output.textContent).toBe(m.long)
  const button = screen.getByRole<HTMLButtonElement>("button", {
    name: m.print,
  })
  expect(button.disabled).toBe(true)
  edit("")
  expect(button.disabled).toBe(false)
  expect(output.querySelector("bdi")?.textContent).toBe("")
  expect(output.querySelector("tbody")?.textContent).toBe("")
})
