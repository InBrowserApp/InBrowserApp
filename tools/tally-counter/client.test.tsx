import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import TallyCounter from "./client"
import m from "./messages/en.json"

const key = "tools:tally-counter:count"
const button = (name: string) => screen.getByRole("button", { name })
const click = (name: string) => fireEvent.click(button(name))
const press = (key: string, repeat = false) =>
  fireEvent.keyDown(button(m.add), { key, repeat })
const total = () => screen.getByRole("status").textContent
function mount() {
  return render(<TallyCounter lang="en" messages={m} />)
}

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
  sessionStorage.clear()
})

test("restores the count, allows a correction, and undoes only the latest reset", () => {
  sessionStorage.setItem(key, "23")
  const view = mount()
  click(m.add)
  click(m.subtract)
  click(m.reset)
  expect(button(m.subtract)).toHaveProperty("disabled", true)
  press("ArrowDown")
  click(m.undo)
  expect(total()).toBe("Current count 23")
  click(m.reset)
  click(m.add)
  expect(screen.queryByRole("button", { name: m.undo })).toBeNull()
  view.unmount()
  mount()
  expect(total()).toBe("Current count 1")
})

test("keeps keyboard actions local and ignores held or modified keys", () => {
  mount()
  press("ArrowUp")
  press("ArrowUp", true)
  fireEvent.keyDown(button(m.add), { key: "ArrowDown", altKey: true })
  fireEvent.keyDown(document.body, { key: "ArrowDown" })
  expect(total()).toBe("Current count 1")
  expect(press("Enter", true)).toBe(false)
  expect(press(" ", true)).toBe(false)
  expect(press("Tab")).toBe(true)
  expect(
    fireEvent.keyDown(button(m.subtract), { key: "Enter", repeat: true })
  ).toBe(false)
  expect(fireEvent.keyDown(button(m.subtract), { key: "Tab" })).toBe(true)
  press("ArrowDown")
  expect(total()).toBe("Current count 0")
})

test("restores changes made while in the back-forward cache", () => {
  sessionStorage.setItem(key, "-3")
  mount()
  expect(total()).toBe("Current count 0")
  sessionStorage.setItem(key, "1234")
  fireEvent(window, new Event("pageshow"))
  expect(total()).toBe("Current count 0")
  fireEvent(window, Object.assign(new Event("pageshow"), { persisted: true }))
  expect(total()).toBe("Current count 1,234")
})

test.each(["getItem", "setItem"])(
  "continues counting if storage %s fails",
  (method) => {
    vi.stubGlobal("sessionStorage", {
      getItem: () => null,
      [method]: () => {
        throw Error("blocked")
      },
    })
    mount()
    expect(screen.getByRole("alert").textContent).toBe(m.noStorage)
    click(m.add)
    expect(total()).toBe("Current count 1")
  }
)

test("protects a live tally from stale storage after a failed write", () => {
  sessionStorage.setItem(key, "1")
  mount()
  vi.stubGlobal("sessionStorage", {
    getItem: () => "1",
    setItem: () => {
      throw Error("blocked")
    },
  })
  click(m.add)
  click(m.add)
  expect(screen.getByRole("alert").textContent).toBe(m.noStorage)
  fireEvent(window, Object.assign(new Event("pageshow"), { persisted: true }))
  expect(total()).toBe("Current count 3")
  expect(
    fireEvent.keyDown(button(m.reset), { key: "Enter", repeat: true })
  ).toBe(false)
  expect(
    fireEvent.keyDown(button(m.add), {
      key: "Enter",
      shiftKey: true,
      repeat: true,
    })
  ).toBe(false)
})
