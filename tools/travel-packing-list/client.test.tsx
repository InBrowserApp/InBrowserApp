import { it, expect, vi, afterEach } from "vitest"
import { render, screen, fireEvent, cleanup } from "@testing-library/react"
import Client from "./client"
import m from "./messages/en.json"
afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
  localStorage.clear()
})
const press = (name: string) =>
  fireEvent.click(screen.getByRole("button", { name }))
const edit = (label: string, value: string) =>
  fireEvent.change(screen.getByLabelText(label), { target: { value } })
const tick = (name: string) =>
  fireEvent.click(screen.getByRole("checkbox", { name }))
const show = () => render(<Client lang="en" messages={m} />)
it("keeps packed essentials while updating counts and removes only the selected entry", () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  const print = vi.fn()
  vi.stubGlobal("print", print)
  show()
  tick(m.beach)
  tick(m.swim)
  tick("Tops × 7")
  edit(m.days, "")
  screen.getByRole("alert")
  edit(m.days, "7")
  edit(m.wash, "3")
  expect(screen.getByRole("checkbox", { name: "Tops × 3" })).toHaveProperty(
    "checked",
    false
  )
  press(m.copy)
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("- [x] Swimwear")
  )
  press(m.print)
  expect(print).toHaveBeenCalledOnce()
  press("Remove Tops × 3")
  expect(screen.queryByRole("checkbox", { name: "Tops × 3" })).toBeNull()
  press(m.undo)
  edit(m.newItem, "Goggles")
  press(m.add)
  tick("Goggles")
  cleanup()
  show()
  expect(screen.getByRole("checkbox", { name: "Goggles" })).toHaveProperty(
    "checked",
    true
  )
  press("Remove Goggles")
  press(m.reset)
  expect(localStorage.length).toBe(0)
  press(m.undo)
  tick(m.beach)
})
it("works without storage", () => {
  const blocked = () => {
    throw new Error("denied")
  }
  vi.stubGlobal("localStorage", { getItem: blocked, setItem: blocked })
  show()
  tick(m.wallet)
  screen.getByText(m.storage)
})
