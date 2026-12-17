import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import Bingo from "./client"
import { readItems, makeCards } from "./core/cards"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
})
test("deduplicates trimmed Unicode words and reports the original line", () => {
  expect(readItems(" pear \r\n\r\npear\rCafé\nCafe\u0301")).toEqual({
    items: ["pear", "Café"],
  })
  expect(readItems("🍊".repeat(16)).items).toHaveLength(1)
  expect(readItems("a\n\n" + "🍊".repeat(17))).toEqual({
    error: "tooLong",
    line: 3,
  })
  expect(readItems(" ".repeat(20001)).error).toBe("tooMany")
  expect(
    readItems(Array.from({ length: 501 }, (_, i) => i).join("\n")).error
  ).toBe("tooMany")
})
test("makes 50 distinct cards even with exactly the required entries", () => {
  const random = vi.spyOn(Math, "random")
  // The first two shuffles leave the pool in its original order.
  for (let i = 0; i < 16; i++) random.mockReturnValueOnce(0)
  for (const n of [8, 9, 24, 25]) {
    const items = Array.from({ length: n }, (_, i) => String(i))
    const free = n % 2 === 0
    const cards = makeCards(items, n, free)
    expect(new Set(cards.map((card) => JSON.stringify(card))).size).toBe(50)
    for (const card of cards) {
      if (free) expect(card[n / 2]).toBeNull()
      expect(card.filter(Boolean).sort()).toEqual([...items].sort())
    }
  }
})
const click = (name: string) =>
  fireEvent.click(screen.getByRole("button", { name }))
const change = (el: HTMLElement, value: string) =>
  fireEvent.change(el, { target: { value } })
function setup() {
  return render(<Bingo lang="en" messages={m} />).container
}
test("keeps preview and print pages in sync through title, count and paper edits", () => {
  const print = vi.fn()
  vi.stubGlobal("print", print)
  const root = setup()
  const pages = () => document.querySelectorAll(".bingo-page")
  const grid = () => root.querySelector("table")!.textContent
  expect(pages()).toHaveLength(10)
  click(m.next)
  const second = grid()
  expect(second).toBe(pages()[1]!.querySelector("table")!.textContent)
  change(screen.getByLabelText(m.title), "Fruit")
  change(screen.getByLabelText(m.paper), "Letter")
  expect(
    document.querySelector(".bingo-print")?.getAttribute("data-size")
  ).toBe("Letter")
  expect(pages()[0]!.querySelector("h2")!.textContent).toBe("Fruit")
  expect(grid()).toBe(second)
  click(m.previous)
  click(m.shuffle)
  expect(screen.getByRole("status").textContent).toBe(m.shuffled)
  change(screen.getByLabelText(m.count), "1")
  expect(pages()).toHaveLength(1)
  expect(screen.getByRole("button", { name: m.next })).toHaveProperty(
    "disabled",
    true
  )
  change(screen.getByLabelText(m.grid), "5")
  fireEvent.click(screen.getByRole("checkbox", { name: m.free }))
  expect(root.querySelectorAll("td")).toHaveLength(25)
  expect(root.querySelector("[role=img]")).toBeNull()
  click(m.print)
  expect(print).toHaveBeenCalledOnce()
})
test("removes stale print pages on an invalid list and restores the example", () => {
  const root = setup()
  click(m.clear)
  const input = screen.getByLabelText(m.items)
  expect(document.activeElement).toBe(input)
  expect(document.querySelector(".bingo-print")).toBeNull()
  change(input, "a\na\nb")
  expect(screen.getByRole("status").textContent).toBe(
    "Enter at least 8 different items. You have 2."
  )
  change(input, "x".repeat(17))
  expect(screen.getByRole("status").textContent).toContain("line 1")
  change(input, "x".repeat(20001))
  expect(screen.getByRole("status").textContent).toBe(m.tooMany)
  click(m.clear)
  click(m.example)
  expect(root.querySelectorAll("td")).toHaveLength(9)
})
