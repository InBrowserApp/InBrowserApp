import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import Calculator from "./client"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
test("clears stale results and copies the current measurements", async () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Calculator messages={m} lang="en" />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const edit = (name: string, value: string) =>
    fireEvent.change(screen.getByLabelText(name), { target: { value } })
  expect(screen.getAllByRole("img")).toHaveLength(2)
  click(m.copy)
  expect(await screen.findByText(m.copied)).toBeTruthy()
  expect(writeText).toHaveBeenCalledWith(expect.stringContaining("Solution 2"))
  edit(m.a, "0")
  expect(screen.getByLabelText(m.a).getAttribute("aria-invalid")).toBe("true")
  edit(m.a, "4")
  expect(screen.getByRole("alert").textContent).toBe(m.impossible)
  expect(screen.queryByRole("img")).toBeNull()
  edit(m.a, "5")
  expect(screen.getByText("90°")).toBeTruthy()
  click(m.clear)
  expect(document.activeElement).toBe(screen.getByLabelText(m.a))
  click(m.example)
  edit(m.a, "9999999999999999")
  edit(m.A + " (°)", "179.999999999999")
  expect(screen.getByText("< 180°")).toBeTruthy()
  expect(screen.getAllByText("1E16").length).toBeGreaterThan(0)
})
