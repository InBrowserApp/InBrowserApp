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
  expect(screen.getByText("36.8698976458°")).toBeTruthy()
  click(m.clear)
  expect(document.activeElement).toBe(screen.getByLabelText(m.a))
  expect(screen.getByRole("button", { name: m.copy })).toHaveProperty(
    "disabled",
    true
  )
  click(m.example)
  edit(m.b, "")
  edit(m.c, "2")
  expect(screen.getByRole("alert").textContent).toBe(m.longest)
  expect(screen.queryByText("36.8698976458°")).toBeNull()
  edit(m.c, "6")
  click(m.copy)
  expect(await screen.findByText(m.copied)).toBeTruthy()
  expect(writeText).toHaveBeenCalledWith(expect.stringContaining("30°"))
  edit(m.a, "0.00000000000001")
  expect(screen.getByText("< 90°")).toBeTruthy()
  expect(screen.getByText("1E-14")).toBeTruthy()
  edit(m.a, "9999999999999999")
  edit(m.c, "")
  edit(m.beta + " (°)", "0.00000000000001")
  expect(screen.getAllByText("1E16").length).toBeGreaterThan(0)
})
