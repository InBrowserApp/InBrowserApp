import {
  cleanup,
  render,
  fireEvent,
  screen,
  within,
} from "@testing-library/react"
import { afterEach, test, expect, vi } from "vitest"
import Board from "./client"
import { initial, restore, score } from "./core/match"
import m from "./messages/en.json"
import { scoreDisplay } from "./score-display"

const key = "tools:pickleball-scoreboard"
const mount = () => render(<Board messages={m} />)
const summary = () => screen.getAllByRole("status")[0]!.textContent
const button = (name: string) => screen.getAllByRole("button", { name })[0]!
const click = (name: string) => fireEvent.click(button(name))
const sweep = "0".repeat(11)
const deuce = "0".repeat(10) + "1".repeat(11)
const seed = (history: string) =>
  sessionStorage.setItem(key, JSON.stringify({ ...initial, history }))
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
  sessionStorage.clear()
})

test("rotates doubles servers, including the one-server opening and a second server on the right", () => {
  const run = (history: string) => score({ ...initial, history })
  expect(run("")).toMatchObject({ call: "0-0-2", server: 0, right: true })
  expect(run("0")).toMatchObject({ call: "1-0-2", server: 0, right: false })
  expect(run("01")).toMatchObject({ call: "0-1-1", server: 1, right: true })
  expect(run("010")).toMatchObject({ call: "0-1-2", server: 1, right: false })
  expect(run("0110")).toMatchObject({ call: "1-1-2", server: 1, right: true })
  expect(run("01100")).toMatchObject({ call: "1-1-1", server: 0, right: true })
})
test("uses singles parity on side-out and requires a two-point lead", () => {
  expect(score({ ...initial, history: "010", doubles: false })).toMatchObject({
    call: "1-0",
    right: false,
    server: 0,
  })
  expect(score({ ...initial, history: deuce + "1" }).winner).toBeNull()
  expect(score({ ...initial, history: deuce + "11" })).toMatchObject({
    winner: 1,
    points: [10, 12],
  })
  expect(score({ ...initial, target: 15, history: sweep }).winner).toBeNull()
})
test("announces an edited name once focus leaves the input", () => {
  mount()
  const input = screen.getByRole("textbox", { name: m.teamA })
  fireEvent.focus(input)
  fireEvent.change(input, { target: { value: "Nova" } })
  expect(summary()).toBe("")
  fireEvent.blur(input)
  expect(summary()).toContain("Nova")
})
test("changes format and target before play", () => {
  mount()
  click(m.singles)
  expect(summary()).toContain(m.singles)
  fireEvent.change(screen.getByRole("combobox"), { target: { value: "21" } })
  expect(summary()).toContain("21")
  click(m.doubles)
  expect(summary()).toContain("0-0-2")
})
test("keeps player identities, serve and points through a swap, reset, undo and reload", () => {
  const view = mount()
  fireEvent.change(screen.getByRole("textbox", { name: m.teamA }), {
    target: { value: " Sam" },
  })
  click(m.switchServer)
  const add = button("Won rally · Sam · 0")
  for (const k of ["Enter", " "])
    expect(fireEvent.keyDown(add, { key: k, repeat: true })).toBe(false)
  expect(fireEvent.keyDown(add, { key: "Tab", repeat: true })).toBe(true)
  fireEvent.click(add)
  click(m.reset)
  fireEvent.change(screen.getByRole("textbox", { name: m.teamA }), {
    target: { value: "Pat" },
  })
  click(m.swap)
  click(m.switchServer)
  click(m.restore)
  expect(summary()).toContain("Serving · Sam")
  view.unmount()
  mount()
  expect(screen.getAllByRole("textbox")[0]).toHaveProperty("value", "Sam")
  expect(summary()).toContain("0–0")
  click(m.reset)
  click("Won rally · Team B · 0")
  expect(screen.queryByText(m.restore)).toBeNull()
})

test("shares deuce and service between the board and fullscreen", () => {
  seed(deuce)
  mount()
  expect(summary()).toContain("10-10-1")
  click(m.open)
  const dialog = screen.getByRole("dialog")
  fireEvent.click(
    within(dialog).getByRole("button", { name: "Won rally · Team B · 10" })
  )
  click(m.close)
  expect(summary()).toContain("10–11\nServing · Team B")
})

test("ignores damaged sessions and reloads the latest saved match on return", () => {
  for (const raw of [
    "{",
    "null",
    JSON.stringify({ ...initial, target: 4 }),
    JSON.stringify({ ...initial, history: "0a" }),
  ])
    expect(restore(raw)).toEqual(initial)
  mount()
  seed(sweep)
  fireEvent(window, new Event("pageshow"))
  expect(summary()).toContain("0-0-2")
  fireEvent(window, Object.assign(new Event("pageshow"), { persisted: true }))
  expect(summary()).toContain("Winner · Team A")
  click(m.undo)
  expect(summary()).toContain("10-0-2")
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
    click("Won rally · Team A · 0")
    expect(summary()).toContain("1–0")
  }
)

test("isolates RTL scores and ignores invisible names", () => {
  const result = scoreDisplay({ ...initial, names: ["\u200b", "سامي"] }, m)
  expect(result.summary).toContain(
    "\u2066\u2068Team A\u2069 – \u2068سامي\u2069\u2069"
  )
  expect(result.summary).toContain("\u20660-0-2\u2069")
})
