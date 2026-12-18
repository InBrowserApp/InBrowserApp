import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import Chart from "./client"
import { readNames, shuffle } from "./core/desk"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})
test("keeps duplicate names, removes direction controls and shuffles only free desks", () => {
  expect(readNames("  Mina \r\n\n\u202eMina\rSam ")).toEqual([
    "Mina",
    "Mina",
    "Sam",
  ])
  const seats = ["Kim", "Alex", "", "Bo"]
  vi.spyOn(Math, "random").mockReturnValue(0)
  expect(shuffle(seats, new Set([0, 2]))).toEqual(["Kim", "Bo", "", "Alex"])
  expect(seats).toEqual(["Kim", "Alex", "", "Bo"])
})
const change = (label: string, value: string) =>
  fireEvent.change(screen.getByLabelText(label), { target: { value } })
const btn = (name: string | RegExp) => screen.getByRole("button", { name })
const click = (name: string | RegExp) => fireEvent.click(btn(name))
test("swaps, cancels, locks, unlocks and resets the grid", () => {
  render(<Chart lang="en" messages={m} />)
  click(m.example)
  click(/^Seat 1 · Alex/)
  click(/^Seat 1 · Alex/)
  click(/^Seat 20 · Empty/)
  click(/^Seat 1 · Alex/)
  click(/^Seat 20 · Alex/)
  click(/^Lock seat/)
  click(/^Seat 1 · Empty/)
  click(/^Seat 20 · Alex · Locked/)
  click(/^Seat 1 · Empty/)
  click(/^Lock seat/)
  click(m.shuffle)
  btn(/^Seat 1 · Empty · Locked/)
  click(/^Seat 20 · Alex · Locked/)
  click(/^Unlock seat/)
  btn("Seat 20 · Alex")
  change(m.rows, "5")
  btn("Seat 1 · Alex")
  change(m.columns, "3")
  screen.getByText(m.overflow)
  expect(btn(m.shuffle)).toHaveProperty("disabled", true)
  click(m.clear)
  change(m.names, "a".repeat(17))
  screen.getByText(m.long)
  change(m.names, "Mina\nJin")
  change(m.paper, "Letter")
  const print = vi.fn()
  vi.stubGlobal("print", print)
  click(m.print)
  expect(print).toHaveBeenCalledOnce()
  expect(
    document.querySelector(".desks-print")?.getAttribute("data-size")
  ).toBe("Letter")
})
