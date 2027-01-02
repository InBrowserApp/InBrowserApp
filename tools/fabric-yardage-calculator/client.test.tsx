import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { test, afterEach, expect, vi } from "vitest"
import Calculator from "./client"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})
const click = (name: string) =>
  fireEvent.click(screen.getByRole("button", { name }))
const edit = (index: number, value: string) =>
  fireEvent.change(screen.getAllByRole("textbox")[index]!, {
    target: { value },
  })
test("preserves separate unit inputs, compares and copies a rotated layout", async () => {
  const write = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue()
  render(<Calculator lang="en" messages={m} />)
  expect(screen.getByText("1.125 yd")).toBeTruthy()
  fireEvent.click(screen.getByRole("checkbox"))
  expect(screen.getByText("1 yd")).toBeTruthy()
  edit(0, "10")
  expect(screen.getByText(m.narrow)).toBeTruthy()
  edit(4, "")
  click(m.copy)
  expect(await screen.findByText(m.copied)).toBeTruthy()
  expect(write.mock.calls[0]![0]).toContain(m.narrow)
  const select = screen.getByRole("combobox")
  fireEvent.change(select, { target: { value: "cm" } })
  expect(screen.getByText("1 m")).toBeTruthy()
  fireEvent.change(select, { target: { value: "in" } })
  expect(screen.getAllByRole("textbox")[0]).toHaveProperty("value", "10")
  click(m.clear)
  expect(screen.getByText(m.empty)).toBeTruthy()
  expect(document.activeElement).toBe(screen.getAllByRole("textbox")[0])
  edit(1, "-1")
  expect(screen.getByRole("alert").textContent).toBe(m.dimension)
  click(m.example)
  expect(screen.getByText("1 yd")).toBeTruthy()
})
test("limits diagram complexity and isolates RTL clipboard values", async () => {
  const write = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue()
  const { container } = render(<Calculator lang="he" messages={m} />)
  edit(3, "9999")
  expect(container.querySelector("[role=status] svg rect")).toBeNull()
  click(m.copy)
  expect(await screen.findByText(m.copied)).toBeTruthy()
  expect(write.mock.calls[0]![0]).toContain("\u206644 in\u2069")
})
test("copies localized decimals for Arabic mixed fractions and only one percent sign", async () => {
  const write = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue()
  render(<Calculator lang="ar" messages={m} />)
  edit(1, "١٢ ١/٢")
  edit(4, "٥ ٪")
  click(m.copy)
  expect(await screen.findByText(m.copied)).toBeTruthy()
  const text = write.mock.calls[0]![0]
  expect(text).toContain("\u2066" + (12.5).toLocaleString("ar") + " in\u2069")
  expect(text).toContain("\u2066" + (5).toLocaleString("ar") + " %\u2069")
})
