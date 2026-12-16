import {
  cleanup,
  render,
  fireEvent,
  screen,
  within,
} from "@testing-library/react"
import { afterEach, test, expect, vi } from "vitest"
import Board from "./client"
import m from "./messages/en.json"

const key = "tools:online-scoreboard"
const mount = () => render(<Board lang="en" messages={m} />)
const score = () => screen.getAllByRole("status")[0]!.textContent
const button = (name: string) => screen.getAllByRole("button", { name })[0]!
const click = (name: string) => fireEvent.click(button(name))
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
  sessionStorage.clear()
})

test("keeps names and points together through swaps, reset, undo and reload", () => {
  const view = mount()
  fireEvent.change(
    screen.getByRole("textbox", { name: "Team name · Team A" }),
    { target: { value: "Owls" } }
  )
  const add = button("Add one point · Owls · 0")
  expect(fireEvent.keyDown(add, { key: "Enter", repeat: true })).toBe(false)
  expect(fireEvent.keyDown(add, { key: " ", repeat: true })).toBe(false)
  expect(fireEvent.keyDown(add, { key: "Tab", repeat: true })).toBe(true)
  fireEvent.click(add)
  fireEvent.click(add)
  click("Subtract one point · Owls")
  expect(button("Subtract one point · Team B")).toHaveProperty("disabled", true)
  click(m.reset)
  click(m.swap)
  expect(score()).toBe("Team B 0 – Owls 0")
  click(m.undo)
  expect(score()).toBe("Team B 0 – Owls 1")
  view.unmount()
  mount()
  expect(score()).toBe("Team B 0 – Owls 1")
  click(m.reset)
  click("Add one point · Team B · 0")
  expect(screen.queryByText(m.undo)).toBeNull()
})

test("shares the active score with the fullscreen dialog", () => {
  mount()
  const name = screen.getByRole("textbox", { name: "Team name · Team A" })
  fireEvent.change(name, { target: { value: "  " } })
  expect(name).toHaveProperty("value", "")
  fireEvent.change(name, { target: { value: "Blue Jays" } })
  click(m.open)
  const dialog = screen.getByRole("dialog")
  fireEvent.click(
    within(dialog).getByRole("button", { name: "Add one point · Team B · 0" })
  )
  for (const key of [m.reset, m.swap, m.undo])
    fireEvent.click(within(dialog).getByRole("button", { name: key }))
  click(m.close)
  expect(dialog).toHaveProperty("open", false)
  expect(score()).toBe("Team B 1 – Blue Jays 0")
})

test("rejects malformed snapshots and restores changes on back navigation", () => {
  sessionStorage.setItem(key, "{")
  mount()
  const resume = () =>
    fireEvent(window, Object.assign(new Event("pageshow"), { persisted: true }))
  for (const scores of [[-1, 4], [1.5, 5], [0], ["2", 5]]) {
    sessionStorage.setItem(
      key,
      JSON.stringify({ names: ["", ""], swapped: false, scores })
    )
    resume()
    expect(score()).toBe("Team A 0 – Team B 0")
  }
  sessionStorage.setItem(
    key,
    JSON.stringify({ names: ["", ""], swapped: true, scores: [5, 7] })
  )
  fireEvent(window, new Event("pageshow"))
  expect(score()).toBe("Team A 0 – Team B 0")
  resume()
  expect(score()).toBe("Team B 7 – Team A 5")
})

test.each(["getItem", "setItem"])(
  "remains usable when storage %s fails",
  (method) => {
    vi.stubGlobal("sessionStorage", {
      getItem: () => null,
      [method]: () => {
        throw Error("blocked")
      },
    })
    mount()
    expect(screen.getByRole("alert").textContent).toBe(m.noStorage)
    click("Add one point · Team A · 0")
    expect(score()).toBe("Team A 1 – Team B 0")
  }
)
