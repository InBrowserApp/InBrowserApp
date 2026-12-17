import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { parseDeck, studyOrder } from "./core/deck"
import Maker from "./client"
import m from "./messages/en.json"
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})
test("parses rows without losing duplicates or vertical bars in spreadsheet cells", () => {
  expect(parseDeck("  a | 1 | 2 \r\n\r a\t3\n |x|\t绝对值")).toEqual({
    kind: "valid",
    cards: [
      { question: "a", answer: "1 | 2" },
      { question: "a", answer: "3" },
      { question: "|x|", answer: "绝对值" },
    ],
  })
  for (const bad of [
    "|yes",
    "term |",
    "one side",
    "a\tb\tc",
    "question\t\tnotes",
    "a\tb\t",
    "\tx",
  ])
    expect(parseDeck("ab | cd\n\n" + bad)).toEqual({ kind: "invalid", line: 3 })
  expect(parseDeck("a|b\n".repeat(1000)).kind).toBe("valid")
  expect(parseDeck("a|b\n".repeat(1001)).kind).toBe("limit")
  expect(parseDeck("a|" + "x".repeat(99999)).kind).toBe("limit")
})
test("shuffles complete cards without modifying the original order", () => {
  const cards = ["A", "B", "C"].map((question) => ({
    question,
    answer: question.toLowerCase(),
  }))
  vi.spyOn(Math, "random").mockReturnValue(0)
  expect(studyOrder(cards, true)).toEqual([cards[1], cards[2], cards[0]])
  expect(cards.map((card) => card.question)).toEqual(["A", "B", "C"])
})
const click = (name: string | RegExp) =>
  fireEvent.click(screen.getByRole("button", { name }))
const edit = (value: string) =>
  fireEvent.change(screen.getByLabelText(m.deck), { target: { value } })
test("retries just missed cards and can restart the full deck", () => {
  render(<Maker lang="en" messages={m} />)
  edit("a|b\nc|d")
  click(m.start)
  expect(document.activeElement?.textContent).toBe("a")
  expect(screen.queryByText("b")).toBeNull()
  click(m.reveal)
  expect(document.activeElement?.textContent).toBe("b")
  click(m.again)
  click(m.reveal)
  click(m.known)
  expect(screen.getByText("1 / 2")).toBeTruthy()
  click(/Study missed/)
  expect(screen.getByText("Card 1 of 1")).toBeTruthy()
  expect(document.activeElement?.textContent).toBe("a")
  click(m.reveal)
  click(m.known)
  expect(screen.queryByText(/Study missed/)).toBeNull()
  click(m.restart)
  expect(screen.getByText("Card 1 of 2")).toBeTruthy()
  click(m.edit)
  expect(document.activeElement).toBe(screen.getByLabelText(m.deck))
  expect(screen.getByDisplayValue("a|b c|d")).toBeTruthy()
})
test("reports bad rows, supports undo and saves editable text", async () => {
  render(<Maker lang="en" messages={m} />)
  edit("a|b\nbad")
  click(m.start)
  expect(screen.getByRole("alert").textContent).toBe(
    m.invalid.replace("{line}", "2")
  )
  edit("a|b\n".repeat(1001))
  expect(screen.getByRole("alert").textContent).toBe(m.limit)
  edit("")
  click(m.example)
  click(m.clear)
  click(m.undo)
  click(m.download)
  expect(await vi.mocked(downloadBlob).mock.calls[0]![0].text()).toBe(m.sample)
  fireEvent.click(screen.getByRole("checkbox"))
  click(m.start)
  expect(screen.getByText("Card 1 of 3")).toBeTruthy()
})
