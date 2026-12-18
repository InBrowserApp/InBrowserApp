import {
  cleanup,
  fireEvent,
  render,
  screen,
  within,
  waitFor,
} from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import SudokuGenerator from "./client"
import { generate, puzzle, worksheet } from "./core/sudoku"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

test("every grid can be completed without guessing, even if the preferred removals run out", () => {
  const sheet = worksheet()
  expect(new Set(sheet.map((item) => item.answer)).size).toBe(4)
  for (const item of [...sheet, generate(3, [0, 1, 2])]) {
    for (const count of [32, 40, 48]) {
      const board = puzzle(item, count).split("")
      expect(board.filter((d) => d !== "0")).toHaveLength(count)
      const indices = board.map((_, j) => j)
      const groups = Array.from({ length: 9 }, (_, i) => [
        indices.filter((j) => Math.floor(j / 9) === i),
        indices.filter((j) => j % 9 === i),
        indices.filter(
          (j) => Math.floor(j / 27) * 3 + Math.floor((j % 9) / 3) === i
        ),
      ]).flat()
      while (board.includes("0")) {
        const before = board.join("")
        board.forEach((v, i) => {
          if (v !== "0") return
          const used = new Set(
            groups
              .filter((g) => g.includes(i))
              .flat()
              .map((j) => board[j])
          )
          const options = [..."123456789"].filter((d) => !used.has(d))
          if (options.length === 1) board[i] = options[0]!
        })
        expect(board.join("")).not.toBe(before)
      }
      expect(board.join("")).toBe(item.answer)
      for (const g of groups)
        expect(
          g
            .map((i) => board[i])
            .sort()
            .join("")
        ).toBe("123456789")
    }
  }
})

test("keeps the original puzzle for copying and printing while answers are visible", async () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { ...navigator, clipboard: { writeText } })
  const print = vi.fn()
  vi.stubGlobal("print", print)
  const { container } = render(<SudokuGenerator messages={m} />)
  const change = (label: string, value: string) =>
    fireEvent.change(screen.getByLabelText(label), { target: { value } })
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const grid = () =>
    Array.from(
      container.querySelector("table")!.querySelectorAll("td"),
      (cell) => cell.textContent || "0"
    ).join("")
  const first = grid()
  change(m.count, "4")
  expect(within(container).getAllByRole("table")).toHaveLength(4)
  expect(grid()).toBe(first)
  click(m.answers)
  expect(grid()).not.toContain("0")
  const cells = container.querySelector("table")!.querySelectorAll("td")
  const blank = first.indexOf("0")
  expect(cells[blank]!.getAttribute("aria-label")).toBe(
    m.answerDigit.replace("{digit}", grid()[blank]!)
  )
  expect(
    cells[Array.from(first).findIndex((d) => d !== "0")]!.hasAttribute(
      "aria-label"
    )
  ).toBe(false)
  click(m.copy + " · Sudoku 1")
  await waitFor(() => expect(writeText).toHaveBeenCalledWith(first))
  change(m.paper, "Letter")
  const pages = document.querySelector(".sudoku-print")!
  expect(pages.getAttribute("data-size")).toBe("Letter")
  expect(pages.querySelectorAll("section")).toHaveLength(2)
  fireEvent.click(screen.getByLabelText(m.include))
  expect(pages.querySelectorAll("section")).toHaveLength(1)
  expect(pages.querySelector("tbody")!.textContent).toHaveLength(40)
  click(m.print)
  expect(print).toHaveBeenCalledOnce()
  change(m.clues, "32")
  expect(grid().replaceAll("0", "")).toHaveLength(32)
  click(m.answers)
  click(m.new)
  expect(grid()).toContain("0")
  expect(screen.getByRole("status").textContent).toContain("2")
})
