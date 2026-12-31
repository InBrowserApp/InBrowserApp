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

const key = "tools:table-tennis-scoreboard"
const mount = () => render(<Board messages={m} />)
const summary = () => screen.getAllByRole("status")[0]!.textContent
const button = (name: string) => screen.getAllByRole("button", { name })[0]!
const click = (name: string) => fireEvent.click(button(name))
const split = "0".repeat(11) + "1".repeat(11)
const sweep = "0".repeat(11)
const deuce = "01".repeat(10)
const seed = (history: string) =>
  sessionStorage.setItem(key, JSON.stringify({ ...initial, history }))
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
  sessionStorage.clear()
})

test("changes serve every two, then every point from deuce, and alternates the game opener", () => {
  const run = (history: string) => score({ ...initial, history, first: 1 })
  expect(
    [0, 1, 2, 3, 4, 19, 20, 21, 22].map(
      (n) => run((deuce + "01").slice(0, n)).server
    )
  ).toEqual([1, 1, 0, 0, 1, 0, 1, 0, 1])
  expect(run(deuce + "01")).toMatchObject({ deuce: true, points: [11, 11] })
  expect(run(deuce + "00")).toMatchObject({
    games: [[12, 10]],
    server: 0,
    swapped: true,
    changeEnds: true,
  })
  expect(run(sweep.repeat(3))).toMatchObject({
    won: [3, 0],
    winner: 0,
    swapped: false,
  })
})
test("switches ends once at five in the decider and undoes match point", () => {
  mount()
  click(m.best3)
  expect(button(m.best3).getAttribute("aria-pressed")).toBe("true")
  function seedMatch(history: string) {
    sessionStorage.setItem(
      key,
      JSON.stringify({ ...initial, history, best: 3 })
    )
    fireEvent(window, Object.assign(new Event("pageshow"), { persisted: true }))
  }
  seedMatch(split + "000001111")
  expect(summary()).not.toContain(m.ends)
  seedMatch(split + "010101010")
  expect(summary()).toContain(m.ends)
  expect(screen.getAllByRole("textbox")[0]?.getAttribute("aria-label")).toBe(
    m.second
  )
  click(m.undo)
  expect(screen.getAllByRole("textbox")[0]?.getAttribute("aria-label")).toBe(
    m.first
  )
  seedMatch(split + deuce + "11")
  expect(summary()).toContain("Winner · Player 2\nGames won · 1–2")
  expect(button("Games won · Player 2 · 2")).toHaveProperty("disabled", true)
  click(m.undo)
  expect(summary()).toContain("10–11")
  click("Add point · Player 2 · 11")
  expect(summary()).toContain("Winner · Player 2")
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
  expect(screen.getAllByRole("textbox")[0]).toHaveProperty("value", "Sam")
  expect(summary()).toContain("1–0")
  click(m.reset)
  click("Add point · Player 2 · 0")
  expect(screen.queryByText(m.restore)).toBeNull()
})

test("shares deuce and service between the board and fullscreen", () => {
  seed(deuce)
  mount()
  expect(summary()).toContain(m.deuce)
  click(m.open)
  const dialog = screen.getByRole("dialog")
  fireEvent.click(
    within(dialog).getByRole("button", { name: "Add point · Player 2 · 10" })
  )
  click(m.close)
  expect(summary()).toContain("10–11\nServing · Player 2")
})

test("ignores damaged sessions and reloads the latest saved match on return", () => {
  for (const raw of [
    "{",
    "null",
    JSON.stringify({ ...initial, best: 4 }),
    JSON.stringify({ ...initial, history: "0a" }),
  ])
    expect(restore(raw)).toEqual(initial)
  mount()
  seed(sweep)
  fireEvent(window, new Event("pageshow"))
  expect(summary()).toContain("Game 1 · 0–0")
  fireEvent(window, Object.assign(new Event("pageshow"), { persisted: true }))
  expect(summary()).toContain("Game 2 · Change ends")
  expect(summary()).not.toContain("Game 1")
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
    expect(summary()).toContain("1–0")
  }
)

test("keeps names and scores in matching order in RTL summaries", () => {
  const { summary: copy } = scoreDisplay(
    { ...initial, names: ["Alex", "سامي"], history: split + "1" },
    m
  )
  expect(copy).toContain("\u2066\u2068Alex\u2069 – \u2068سامي\u2069\u2069")
  expect(copy).toContain("\u206611–0\u2069")
  expect(copy).toContain("\u20660–1\u2069")
})

test("uses visible labels and includes the format and past games only in the copied result", () => {
  const result = scoreDisplay(
    { ...initial, names: ["\u200b", "👩‍🔧"], history: sweep },
    m
  )
  expect(result.summary).toContain("Best of 5\nPlayer 1 – 👩‍🔧")
  expect(result.summary).toContain("Game 1 · 11–0")
  expect(result.announcement).not.toContain("Game 1")
})
