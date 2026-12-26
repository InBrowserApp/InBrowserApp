import {
  cleanup,
  render,
  fireEvent,
  screen,
  within,
} from "@testing-library/react"
import { afterEach, test, expect, vi } from "vitest"
import Board from "./client"
import { initial, restore, score } from "./core/tennis"
import m from "./messages/en.json"
import ar from "./messages/ar.json"
import { scoreDisplay } from "./score-display"

const key = "tools:tennis-scoreboard"
const mount = () => render(<Board messages={m} />)
const summary = () => screen.getAllByRole("status")[0]!.textContent
const button = (name: string) => screen.getAllByRole("button", { name })[0]!
const click = (name: string) => fireEvent.click(button(name))
const split = "00001111".repeat(6)
const breaker = "01".repeat(6) + "00"
const sweep = "0".repeat(24)
const seed = (history: string) =>
  sessionStorage.setItem(key, JSON.stringify({ ...initial, history }))
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
  sessionStorage.clear()
})

test("advantage can change hands repeatedly before a game ends", () => {
  const deuce = "01".repeat(3)
  expect(score(deuce, 1).deuce).toBe(true)
  expect(score(deuce + "1", 1).advantage).toBe(1)
  expect(score(deuce + "10", 1).deuce).toBe(true)
  expect(score(deuce + "100", 1).advantage).toBe(0)
  expect(score(deuce + "1000", 1)).toMatchObject({
    points: [0, 0],
    server: 0,
    sets: [{ games: [1, 0] }],
  })
  expect(score(split.slice(0, -8) + "00000000", 1).sets[0]?.games).toEqual([
    7, 5,
  ])
})

test("rotates after one, then every two tiebreak points and starts the next set with the receiver", () => {
  expect(
    [0, 1, 2, 3, 4, 5].map((n) => score(split + breaker.slice(0, n), 0).server)
  ).toEqual([0, 1, 1, 0, 0, 1])
  expect(score(split + breaker.slice(0, -1), 0)).toMatchObject({
    points: [7, 6],
    tiebreak: true,
    advantage: null,
  })
  expect(score(split + breaker, 0)).toMatchObject({
    sets: [{ games: [7, 6], breaker: [8, 6] }, { games: [0, 0] }],
    server: 1,
  })
})

test("can undo the final tiebreak point of a deciding set", () => {
  seed(sweep + "1".repeat(24) + split + breaker)
  mount()
  expect(summary()).toContain("Set 3: 7–6 (8–6)\nWinner · Player 1")
  expect(button("Sets won · Player 1 · 2")).toHaveProperty("disabled", true)
  click(m.undo)
  expect(summary()).toContain("7–6 · Tiebreak")
  click("Add point · Player 1 · 7")
  expect(summary()).toContain("Winner · Player 1")
})

test("keeps player identities, serve and points through a swap, reset, undo and reload", () => {
  const view = mount()
  fireEvent.change(screen.getByRole("textbox", { name: m.first }), {
    target: { value: " Sam" },
  })
  click(m.switchServer)
  const add = button("Add point · Sam · 0")
  for (const k of ["Enter", " "])
    expect(fireEvent.keyDown(add, { key: k, repeat: true })).toBe(false)
  expect(fireEvent.keyDown(add, { key: "Tab", repeat: true })).toBe(true)
  fireEvent.click(add)
  click(m.reset)
  fireEvent.change(screen.getByRole("textbox", { name: m.first }), {
    target: { value: "Pat" },
  })
  click(m.swap)
  click(m.switchServer)
  click(m.restore)
  expect(summary()).toContain("Serving · Player 2")
  view.unmount()
  mount()
  expect(screen.getAllByRole("textbox")[1]).toHaveProperty("value", "Sam")
  expect(summary()).toContain("15–0")
  click(m.reset)
  click("Add point · Player 2 · 0")
  expect(screen.queryByText(m.restore)).toBeNull()
})

test("shares deuce and advantage between the board and fullscreen", () => {
  seed("010101")
  mount()
  expect(summary()).toContain(m.deuce)
  click(m.open)
  const dialog = screen.getByRole("dialog")
  fireEvent.click(
    within(dialog).getByRole("button", { name: "Add point · Player 2 · 40" })
  )
  click(m.close)
  expect(summary()).toContain("40–AD · Advantage · Player 2")
})

test("ignores damaged sessions and reloads the latest saved match on return", () => {
  for (const raw of [
    "{",
    "null",
    JSON.stringify({ ...initial, history: "0a" }),
  ])
    expect(restore(raw)).toEqual(initial)
  mount()
  seed(sweep)
  fireEvent(window, new Event("pageshow"))
  expect(summary()).toContain("Set 1: 0–0")
  fireEvent(window, Object.assign(new Event("pageshow"), { persisted: true }))
  expect(summary()).toContain("Set 1: 6–0")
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
    click("Add point · Player 1 · 0")
    expect(summary()).toContain("15–0")
  }
)

test("keeps names, sets and points in matching order in RTL summaries", () => {
  const { summary: copy } = scoreDisplay(
    { ...initial, names: ["Alex", "سامي"], history: split + breaker + "1" },
    ar
  )
  expect(copy).toContain("\u2066\u2068Alex\u2069 – \u2068سامي\u2069\u2069")
  expect(copy).toContain("\u20667–6 (8–6)\u2069")
  expect(copy).toContain("\u20660–15\u2069")
})
