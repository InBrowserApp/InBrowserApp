import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import Maker from "./client"
import { generate, readWords } from "./core/seek"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})

test("counts normalized graphemes after uppercasing and flags the input line", () => {
  expect(readWords("  Sea star \r\n\nCafe\u0301\r海洋", "en").words).toEqual([
    Array.from("SEASTAR"),
    Array.from("CAFÉ"),
    ["海", "洋"],
  ])
  expect(readWords("iz", "tr").words).toEqual([["İ", "Z"]])
  expect(readWords("a b\n\nAB", "en")).toEqual({ error: "duplicate", line: 3 })
  for (const bad of [
    "A",
    "123",
    "a!".repeat(3),
    "x".repeat(13),
    "a" + "\u0300".repeat(10) + "b",
  ]) {
    expect(readWords(bad, "en").error).toBe("invalid")
  }
  expect(readWords("ab\n".repeat(1000), "en").error).toBe("long")
  expect(
    readWords(Array.from("abcdefghijklm", (c) => c + c).join("\n"), "en").error
  ).toBe("many")
})

test("places all full-length words even when every random direction collides", () => {
  vi.spyOn(Math, "random").mockReturnValue(0)
  const words = Array.from("ABCDEFGHIJKL", (c) => Array<string>(12).fill(c))
  const result = generate(words, true)
  expect(result.cells).toEqual(words.flat())
  expect(result.paths.flat()).toEqual(Array.from({ length: 144 }, (_, i) => i))
  const down = generate([["Ａ", "Ｂ"]], false)
  expect(down.paths).toEqual([[0, 12]])
})
test("keeps right-to-left words in reading order and supports reverse diagonals", () => {
  vi.spyOn(Math, "random").mockReturnValue(0.99)
  const words = [Array.from("بحر")]
  const easy = generate(words, false)
  expect(easy.paths[0]).toEqual([143, 142, 141])
  const hard = generate(words, true)
  expect(hard.paths[0]).toEqual([143, 130, 117])
  expect(hard.paths[0]!.map((i) => hard.cells[i])).toEqual(words[0])
})
test("keeps both print pages and answer paths aligned through edits", () => {
  const print = vi.fn()
  vi.stubGlobal("print", print)
  const { container } = render(<Maker lang="en" messages={m} />)
  const pages = () => document.querySelectorAll(".seek-print .seek-grid")
  const grid = () => container.querySelector(".seek-grid")!
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const change = (el: HTMLElement, value: string) =>
    fireEvent.change(el, { target: { value } })
  const before = grid().textContent
  click(m.key)
  change(screen.getByLabelText(m.title), "Sea")
  change(screen.getAllByRole("combobox")[1]!, "Letter")
  expect(grid().textContent).toBe(before)
  expect(pages()[0]!.querySelector("svg")).toBeNull()
  expect(pages()[1]!.innerHTML).toEqual(grid().innerHTML)
  expect(document.querySelector(".seek-print")?.getAttribute("data-size")).toBe(
    "Letter"
  )
  fireEvent.click(screen.getByRole("checkbox"))
  expect(pages()).toHaveLength(1)
  click(m.shuffle)
  expect(screen.getByRole("status").textContent).toBe(m.shuffled)
  expect(pages()[0]!.textContent).toBe(grid().textContent)
  click(m.print)
  expect(print).toHaveBeenCalledOnce()
  change(screen.getAllByRole("combobox")[0]!, "all")
  expect(grid().querySelector("svg")).toBeNull()
  const field = screen.getByLabelText(m.words)
  change(field, "Sea\nSEA")
  expect(screen.getByRole("status").textContent).toContain("2")
  expect(pages()).toHaveLength(0)
  change(field, "x".repeat(2001))
  expect(screen.getByText(m.long)).toBeTruthy()
  click(m.clear)
  expect(screen.getByText(m.empty)).toBeTruthy()
  click(m.example)
  expect(grid().children).toHaveLength(144)
})
test("adds filler from the same script for short lists", () => {
  vi.spyOn(Math, "random").mockReturnValue(0.99)
  for (const word of [
    "妈妈",
    "あお",
    "カニ",
    "도시",
    "بحر",
    "ים",
    "जल",
    "แมว",
    "МОРЕ",
    "ΝΕΡΟ",
    "CAFE",
  ]) {
    const words = readWords(word, "en").words!
    const puzzle = generate(words, false)
    expect(new Set(puzzle.cells).size).toBeGreaterThan(
      new Set(words.flat()).size
    )
  }
})
