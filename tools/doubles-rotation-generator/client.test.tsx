import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import DoublesRotationGenerator from "./client"
import { readPlayers, rotation } from "./core/rotation"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

test("covers every partner including a full bye cycle", () => {
  for (let courts = 1; courts <= 8; courts++) {
    for (const count of [4 * courts, 4 * courts + 1]) {
      const { schedule, games, partners } = rotation(
        count,
        courts,
        count - 1 + (count % 2)
      )
      const pairs = schedule.flatMap((round) =>
        round.matches.flat().map((pair) => pair.sort((a, b) => a - b).join(","))
      )
      expect(new Set(pairs).size).toBe((count * (count - 1)) / 2)
      expect(games).toEqual(Array(count).fill(count - 1))
      expect(partners).toEqual(games)
    }
  }
})

test("fills available courts and keeps all prefixes balanced for uneven groups", () => {
  for (const [count, courts] of [
    [6, 1],
    [11, 2],
    [16, 2],
    [17, 2],
    [22, 5],
    [32, 1],
  ] as const) {
    const { schedule } = rotation(count, courts, 32)
    const games: number[] = Array(count).fill(0)
    for (const { matches, rest } of schedule) {
      const active = matches.flat(2)
      expect(active.length).toBe(courts * 4)
      expect(new Set([...active, ...rest]).size).toBe(count)
      for (const player of active) games[player]!++
      expect(Math.max(...games) - Math.min(...games)).toBeLessThanOrEqual(1)
    }
  }
})

test("normalizes pasted whitespace, composition and directional controls", () => {
  expect(readPlayers("Ana\r\n\tJose\u0301\n\n\u202eJo   A\u2028Ali")).toEqual([
    "Ana",
    "José",
    "Jo A",
    "Ali",
  ])
})

test("copies the draw, prints every round and clears stale output when editing", async () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  const print = vi.fn()
  vi.stubGlobal("print", print)
  render(<DoublesRotationGenerator lang="en" messages={m} />)
  const players = screen.getByRole("textbox")
  const courts = screen.getByRole("combobox")
  const rounds = screen.getByRole("spinbutton")
  const change = (el: HTMLElement, value: string) =>
    fireEvent.change(el, { target: { value } })
  fireEvent.click(screen.getByText(m.example))
  expect(screen.getByText("Round 9")).toBeDefined()
  expect(courts).toHaveProperty("value", "2")
  fireEvent.click(screen.getByText(m.print))
  expect(print).toHaveBeenCalled()
  expect(document.querySelectorAll(".tool-print-report section")).toHaveLength(
    9
  )
  fireEvent(window, new Event("afterprint"))
  fireEvent.click(screen.getByText(m.clear))
  change(players, "A\nB\nC\nA")
  expect(screen.getByText(m.duplicate)).toBeDefined()
  change(players, "A\nB\nC")
  expect(screen.queryByText(m.schedule)).toBeNull()
  change(players, "A\nB\nC\nD")
  expect(screen.getAllByRole("option")).toHaveLength(1)
  change(rounds, "0")
  expect(screen.getByText(m.roundError)).toBeDefined()
  change(rounds, "1")
  fireEvent.click(screen.getByText(m.copy))
  await waitFor(() =>
    expect(writeText).toHaveBeenCalledWith("Round 1\nCourt 1 · A + B vs D + C")
  )
  change(players, "A\nB\nC\nD\nE\nF\nG\nH")
  change(courts, "1")
  expect(screen.getByText(m.balance)).toBeDefined()
  change(players, "")
  expect(screen.queryByText(m.print)).toBeNull()
})

test("mixes partners across batches instead of repeating the same quartets", () => {
  const plan = rotation(16, 1, 32)
  expect(plan.games).toEqual(Array(16).fill(8))
  expect(plan.partners).toEqual(plan.games)
})
test("ignores invisible rows and stray zero-width spaces", () => {
  expect(readPlayers("Ana\n\u200b\nAna\u200b\n\u200d")).toEqual(["Ana", "Ana"])
})
