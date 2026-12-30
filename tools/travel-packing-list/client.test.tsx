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
it("retains Undo on a second reset and rejects invisible items", () => {
  show()
  edit(m.newItem, "\u200b")
  expect(screen.getByRole("button", { name: m.add })).toHaveProperty(
    "disabled",
    true
  )
  edit(m.newItem, "Spare shoes")
  press(m.add)
  press(m.reset)
  press(m.reset)
  press(m.undo)
  screen.getByRole("checkbox", { name: "Spare shoes" })
})
it("syncs resets and protects against stale writes before storage events arrive", () => {
  show()
  tick(m.id)
  localStorage.clear()
  tick(m.wallet)
  expect(localStorage.length).toBe(0)
  expect(screen.getByRole("checkbox", { name: m.id })).toHaveProperty(
    "checked",
    false
  )
  tick(m.phone)
  localStorage.clear()
  fireEvent(window, new StorageEvent("storage", { key: "other" }))
  expect(screen.getByRole("checkbox", { name: m.phone })).toHaveProperty(
    "checked",
    true
  )
  fireEvent(window, new StorageEvent("storage"))
  expect(screen.getByRole("checkbox", { name: m.phone })).toHaveProperty(
    "checked",
    false
  )
  fireEvent(window, new StorageEvent("storage"))
})
it("retains an unsent name when the saved list changed", () => {
  show()
  edit(m.newItem, "Hat")
  press(m.reset)
  edit(m.newItem, "Hat")
  tick(m.id)
  localStorage.clear()
  press(m.add)
  expect(screen.getByLabelText(m.newItem)).toHaveProperty("value", "Hat")
})
