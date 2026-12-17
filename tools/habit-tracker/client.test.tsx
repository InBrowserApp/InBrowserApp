// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import HabitTracker from "./client"
import { historyText, localDay, parseHabits, streak } from "./core/history"
import m from "./messages/en.json"
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(() => {
  cleanup()
  vi.useRealTimers()
  vi.restoreAllMocks()
  localStorage.clear()
})
const key = "tools:habit-tracker:habits"
const setup = () => render(<HabitTracker lang="en" messages={m} />)
const button = (name: string | RegExp) => screen.getByRole("button", { name })
const click = (name: string | RegExp) => fireEvent.click(button(name))
const type = (value: string) =>
  fireEvent.change(screen.getByRole("textbox"), { target: { value } })
const add = (name: string) => {
  type(name)
  click(m.add)
}
const check = () => fireEvent.click(screen.getByRole("checkbox"))
test("counts consecutive dates across a leap day and changes the viewed month", () => {
  vi.useFakeTimers()
  vi.setSystemTime(new Date(2024, 2, 1, 23, 59, 59))
  setup()
  add("Read")
  click(m.previous)
  click(/February 28,/)
  click(/February 29,/)
  expect(screen.getAllByRole("definition").map((d) => d.textContent)).toEqual([
    "2",
    "2",
  ])
  click(m.next)
  expect(button(/March 2,/)).toHaveProperty("disabled", true)
  check()
  expect(screen.getAllByRole("definition").map((d) => d.textContent)).toEqual([
    "1",
    "3",
  ])
  act(() => vi.advanceTimersByTime(1000))
  expect(screen.getByRole("checkbox").getAttribute("aria-checked")).toBe(
    "false"
  )
  click(/March 2,/)
  expect(screen.getByText("4", { selector: "dd" })).toBeTruthy()
  click(m.previous)
  click(m.today)
  check()
  expect(screen.getByText("3", { selector: "dd" })).toBeTruthy()
  expect(historyText(parseHabits(localStorage.getItem(key)!))).toBe(
    "Read\n2024-02-28\n2024-02-29\n2024-03-01"
  )
})
test("persists marks and renames, rejects duplicate names and restores deleted dates", () => {
  setup()
  add("Walk")
  check()
  cleanup()
  setup()
  expect(screen.getByRole("checkbox").getAttribute("aria-checked")).toBe("true")
  add("Walk")
  expect(screen.getByRole("alert").textContent).toBe(m.duplicate)
  type("a".repeat(101))
  expect(screen.getByText(m.limit)).toBeTruthy()
  type("")
  click(m.rename)
  click(m.cancel)
  click(m.rename)
  type("Outside")
  click(m.save)
  expect(screen.getByRole("checkbox", { name: "Outside" })).toBeTruthy()
  click(m.remove)
  expect(localStorage.getItem(key)).toBeNull()
  click(m.undo)
  click(m.download)
  expect(downloadBlob).toHaveBeenCalledWith(expect.any(Blob), "habits.txt")
  expect(parseHabits(localStorage.getItem(key)!)).toEqual([
    { name: "Outside", days: [localDay()] },
  ])
})
test("preserves other tabs' changes even before storage events arrive", () => {
  setup()
  add("Run")
  localStorage.setItem(key, "[]")
  check()
  expect(screen.getByRole("alert").textContent).toBe(m.conflict)
  check()
  expect(localStorage.getItem(key)).toBe("[]")
  cleanup()
  setup()
  localStorage.removeItem(key)
  fireEvent(window, new StorageEvent("storage", { key }))
  expect(screen.getByRole("alert").textContent).toBe(m.conflict)
})
test("keeps a working copy on storage failure and protects unreadable history", () => {
  localStorage.setItem(key, '[{"name":"A","days":[null]}]')
  setup()
  expect(screen.getByText(m.storage)).toBeTruthy()
  add("New")
  expect(localStorage.getItem(key)).toContain("null")
  cleanup()
  localStorage.clear()
  setup()
  vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
    throw Error("full")
  })
  add("Walk")
  expect(screen.getByText(m.storage)).toBeTruthy()
  expect(button(m.download)).toBeTruthy()
  expect(streak(new Set([1, 2, 4, 5]), 6)).toBe(2)
  expect(streak(new Set([1, 2, 4, 5]), 7)).toBe(0)
})
test("ignores repeated deletion and preserves undo after saving an unchanged name", () => {
  setup()
  add("Walk")
  add("Run")
  add("Read")
  expect(
    fireEvent.keyDown(button(m.remove), { key: "Enter", repeat: true })
  ).toBe(false)
  click(m.remove)
  fireEvent.click(button(m.remove), { detail: 2 })
  expect(screen.getAllByRole("checkbox")).toHaveLength(2)
  click(m.rename)
  expect(button(m.download)).toHaveProperty("disabled", true)
  click(m.save)
  click(m.undo)
  expect(screen.getAllByRole("checkbox")).toHaveLength(3)
})
test("reaching the habit limit leaves a blank field valid", () => {
  localStorage.setItem(
    key,
    JSON.stringify(
      Array.from({ length: 49 }, (_, i) => ({ name: String(i), days: [] }))
    )
  )
  setup()
  add("Walk")
  expect(screen.queryByRole("alert")).toBeNull()
  type("Read")
  expect(screen.getByRole("alert").id).toBe(
    screen.getByRole("textbox").getAttribute("aria-describedby")
  )
})
