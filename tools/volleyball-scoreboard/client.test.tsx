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

const key = "tools:volleyball-scoreboard"
const mount = (history = "", decider: 0 | 1 | null = null) => {
  sessionStorage.setItem(key, JSON.stringify({ ...initial, history, decider }))
  return render(<Board messages={m} />)
}
const summary = () => screen.getAllByRole("status")[0]!.textContent
const button = (name: string) => screen.getByRole("button", { name })
const click = (name: string) => fireEvent.click(button(name))
const split = ("0".repeat(25) + "1".repeat(25)).repeat(2)
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
  sessionStorage.clear()
})

test("the rally winner serves, but the opening serve alternates independently", () => {
  const tied = "01".repeat(24)
  const play = (history: string) => score({ ...initial, history, first: 1 })
  expect(play(tied + "0")).toMatchObject({ points: [25, 24], server: 0 })
  expect(play(tied + "1")).toMatchObject({ points: [24, 25], server: 1 })
  expect(play(tied + "11")).toMatchObject({
    sets: [[24, 26]],
    points: [0, 0],
    server: 0,
    change: true,
    swapped: true,
  })
  expect(play("1".repeat(75))).toMatchObject({
    winner: 1,
    won: [0, 3],
    swapped: false,
  })
  expect(
    score({ ...initial, best: 3, history: split.slice(0, 50) })
  ).toMatchObject({ target: 15, server: null })
})

test("a new toss precedes the deciding set and undo can cross that boundary", () => {
  mount(split)
  expect(summary()).toContain(m.toss)
  expect(summary()).toContain("Set 4 · 0–25\nSets won · 2–2")
  click("Serve first · Team B · 0")
  expect(summary()).toContain("Serving · Team B")
  click(m.switchServer)
  expect(summary()).toContain("Serving · Team A")
  click("Add point · Team B · 0")
  click(m.undo)
  expect(summary()).toContain("Serving · Team A")
  click(m.undo)
  expect(summary()).toContain("0–24")
  click("Add point · Team B · 24")
  expect(summary()).toContain(m.toss)
})

test("changes courts once at eight, keeps service and allows correcting match point", async () => {
  const write = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue()
  mount(split + "01".repeat(7), 1)
  click("Add point · Team A · 7")
  expect(summary()).toContain("Serving · Team A\nChange courts")
  click(m.undo)
  expect(summary()).not.toContain(m.ends)
  click("Add point · Team B · 7")
  click("Add point · Team A · 7")
  expect(summary()).not.toContain(m.ends)
  expect(screen.getAllByRole("textbox")[0]?.getAttribute("aria-label")).toBe(
    m.first
  )
  sessionStorage.setItem(
    key,
    JSON.stringify({
      ...initial,
      history: split + "01".repeat(14) + "1",
      decider: 1,
    })
  )
  fireEvent(window, Object.assign(new Event("pageshow"), { persisted: true }))
  click("Add point · Team B · 15")
  expect(button("Sets won · Team B · 3")).toHaveProperty("disabled", true)
  expect(summary()).toContain("Set 5 · 14–16\nSets won · 2–3")
  await vi.waitFor(() => expect(document.activeElement).toBe(button(m.undo)))
  click(m.copy)
  expect(await screen.findByText(m.copied)).toBeTruthy()
  expect(write.mock.calls[0]![0]).toContain("Set 5 · 14–16\nWinner · Team B")
  click(m.undo)
  expect(summary()).toContain("14–15")
})

test("keeps names, scores and service through a manual swap, reset and full screen", () => {
  const view = mount()
  click(m.best3)
  fireEvent.change(screen.getByRole("textbox", { name: m.first }), {
    target: { value: " Alex" },
  })
  click(m.switchServer)
  const add = button("Add point · Alex · 0")
  expect(fireEvent.keyDown(add, { key: "Enter", repeat: true })).toBe(false)
  expect(fireEvent.keyDown(add, { key: " ", repeat: true })).toBe(false)
  expect(fireEvent.keyDown(add, { key: "Tab", repeat: true })).toBe(true)
  fireEvent.click(add, { detail: 1 })
  click(m.swap)
  click(m.reset)
  click(m.restore)
  expect(summary()).toContain("Serving · Alex")
  view.unmount()
  render(<Board messages={m} />)
  click(m.open)
  fireEvent.click(
    within(screen.getByRole("dialog")).getByRole("button", {
      name: "Add point · Team B · 0",
    })
  )
  click(m.close)
  expect(summary()).toContain("1–1")
  fireEvent.change(screen.getByRole("textbox", { name: m.second }), {
    target: { value: "سامي" },
  })
  expect(summary()).toContain("\u20661–1\u2069")
})

test("ignores broken sessions and remains usable when storage is blocked", () => {
  for (const raw of [
    null,
    "{",
    "null",
    JSON.stringify({ ...initial, best: 7 }),
    JSON.stringify({ ...initial, history: "2" }),
  ])
    expect(restore(raw)).toEqual(initial)
  vi.stubGlobal("sessionStorage", {
    getItem: () => {
      throw Error("blocked")
    },
  })
  render(<Board messages={m} />)
  expect(screen.getByRole("alert").textContent).toBe(m.noStorage)
  click("Add point · Team B · 0")
  expect(summary()).toContain("0–1")
})

test("returns keyboard focus to the team after undoing the only point", async () => {
  mount()
  const input = screen.getByRole("textbox", { name: m.second })
  fireEvent.change(input, { target: { value: "\u200d\u00ad\u3164" } })
  click("Add point · Team B · 0")
  click(m.undo)
  await vi.waitFor(() =>
    expect(document.activeElement).toBe(button("Add point · Team B · 0"))
  )
  fireEvent.change(input, { target: { value: "👩‍🔧" } })
  expect(summary()).toContain("👩‍🔧")
})
