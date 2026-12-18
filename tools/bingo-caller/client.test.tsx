import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { drawOrder, formatCall } from "./core/caller"
import Caller from "./client"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
  vi.useRealTimers()
})
const mount = () => render(<Caller lang="en" messages={m} />)
const button = (name: string) => screen.getByRole("button", { name })
const click = (name: string) => fireEvent.click(button(name))
const current = () => document.querySelector(".bingo-call")!.textContent
const marked = () =>
  document.querySelector(".bingo-board")!.querySelectorAll("[data-called=true]")
    .length
const clock = (ms: number) =>
  act(() => {
    vi.advanceTimersByTime(ms)
  })

test("rejects a partial byte range and produces complete shuffled games", () => {
  const random = vi
    .fn((bytes: Uint8Array) => bytes.fill(0))
    .mockImplementationOnce((bytes: Uint8Array) => bytes.fill(255))
  vi.stubGlobal("crypto", { getRandomValues: random })
  for (const game of [75, 90] as const) {
    const balls = drawOrder(game)
    expect(balls).toEqual([
      ...Array.from({ length: game - 1 }, (_, i) => i + 2),
      1,
    ])
  }
  expect(random).toHaveBeenCalledTimes(3)
  expect(
    [1, 15, 16, 30, 31, 45, 46, 60, 61, 75].map((n) => formatCall(n, 75))
  ).toEqual([
    "B 1",
    "B 15",
    "I 16",
    "I 30",
    "N 31",
    "N 45",
    "G 46",
    "G 60",
    "O 61",
    "O 75",
  ])
  expect(formatCall(90, 90)).toBe("90")
})
test("locks the format, restores an accidental reset, and retires the backup on a format change", () => {
  mount()
  const game = screen.getByRole("combobox", { name: m.game })
  expect(
    fireEvent.keyDown(button(m.next), { key: "Enter", repeat: true })
  ).toBe(false)
  click(m.next)
  const first = current()
  expect(game).toHaveProperty("disabled", true)
  click(m.newGame)
  expect(current()).toBe("—")
  click(m.undo)
  expect(current()).toBe(first)
  click(m.newGame)
  fireEvent.change(game, { target: { value: "90" } })
  expect(screen.queryByRole("button", { name: m.undo })).toBeNull()
  click(m.next)
  expect(current()).toMatch(/^\d+$/)
  click(m.open)
  const dialog = screen.getByRole("dialog")
  fireEvent.click(within(dialog).getByRole("button", { name: m.next }))
  fireEvent.click(within(dialog).getByRole("button", { name: m.close }))
  expect(dialog).toHaveProperty("open", false)
  expect(
    document.querySelector("details p")!.textContent?.split(" · ")
  ).toHaveLength(2)
})
test("auto starts immediately, resumes after the chosen interval and pauses on hide", () => {
  vi.useFakeTimers()
  mount()
  fireEvent.change(screen.getByRole("combobox", { name: m.interval }), {
    target: { value: "5" },
  })
  click(m.auto)
  expect(marked()).toBe(1)
  expect(button(m.next)).toHaveProperty("disabled", true)
  clock(5000)
  expect(marked()).toBe(2)
  click(m.pause)
  clock(5000)
  click(m.auto)
  clock(4999)
  expect(marked()).toBe(2)
  vi.spyOn(document, "hidden", "get").mockReturnValue(true)
  fireEvent(document, new Event("visibilitychange"))
  clock(5001)
  expect(button(m.auto)).toHaveProperty("disabled", false)
  expect(marked()).toBe(2)
})
test("stops automatically on the final ball and exposes the complete draw order", () => {
  vi.useFakeTimers()
  mount()
  click(m.auto)
  for (let i = 1; i < 75; i++) clock(10000)
  clock(20000)
  expect(button(m.auto)).toHaveProperty("disabled", true)
  expect(button(m.next)).toHaveProperty("disabled", true)
  expect(marked()).toBe(75)
  const history = document.querySelector("details p")!.textContent!.split(" · ")
  expect(new Set(history).size).toBe(75)
  expect(history.at(-1)).toBe(current())
})
test("allows recovery if secure randomness fails", () => {
  mount()
  vi.stubGlobal("crypto", {})
  click(m.auto)
  expect(screen.getByRole("alert").textContent).toBe(m.failed)
  vi.unstubAllGlobals()
  click(m.next)
  expect(screen.queryByRole("alert")).toBeNull()
})
