import { afterEach, expect, test, vi } from "vitest"
import { render, screen, fireEvent, cleanup } from "@testing-library/react"
import Client from "./client"
import { read } from "./core/cross"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
const puzzle = (words: string[]) =>
  read(words.map((s, i) => s + "|" + i).join("\n"), "en")
test("normalizes multiword answers and numbers a shared start once", () => {
  const { grid } = read("C AT\tPet\n\nCar | Vehicle", "en")
  expect(grid?.clues).toEqual([
    { number: 1, clue: "Pet", down: false },
    { number: 1, clue: "Vehicle", down: true },
  ])
  expect(grid?.cells.map((c) => c.letter || ".").join("")).toBe(
    "C A T A . . R . .".replaceAll(" ", "")
  )
  expect(puzzle(["שלום", "שם"]).reverse).toBe(true)
  expect(puzzle(["école", "e\u0301cole"]).error).toBe("duplicate")
  expect(puzzle(["Hello", "שלום"]).error).toBe("direction")
})
test("rejects incomplete entries, long clusters and invalid sizes before layout", () => {
  expect(read("Cat|clue", "en").grid).toBeUndefined()
  for (const word of [
    "",
    "A",
    "ABCDEFGHIJKLM",
    "A1",
    "a" + "\u0308".repeat(10) + "b",
  ]) {
    expect(puzzle([word, "CAT"]).error).toBe("invalid")
  }
  for (const raw of ["cat", "cat| ", "cat|" + "a".repeat(41)])
    expect(read(raw, "en").error).toBe("invalid")
  expect(read("x".repeat(2001), "en").error).toBe("long")
  expect(
    puzzle(["AB", "BC", "CD", "DE", "EF", "FG", "GH", "HI", "IJ"]).error
  ).toBe("many")
})
test("handles dense and sparse intersections without silently dropping entries", () => {
  for (const words of [
    [
      "AAAAAAAAAAAA",
      "AAAAAAAAAAA",
      "AAAAAAAAAA",
      "AAAAAAAAA",
      "AAAAAAAA",
      "AAAAAAA",
      "AAAAAA",
      "ZZZ",
    ],
    ["AB", "CD"],
  ])
    expect(puzzle(words).error).toBe("fit")
  for (const words of [
    ["ALPHA", "BETA", "DELTA", "OMEGA", "GAMMA"],
    ["ABCDEFGHIJKL", "BADEFG", "LOOM", "MOON", "EDGE", "FROG", "LAMB", "ARC"],
  ]) {
    const { grid } = puzzle(words)
    expect(grid?.clues.length).toBe(words.length)
    expect(grid!.width).toBeLessThanOrEqual(15)
  }
})
test("keeps the print puzzle blank while previewing answers and clears invalid output", () => {
  const print = vi.fn()
  vi.stubGlobal("print", print)
  const view = render(<Client messages={m} lang="en" />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const area = screen.getByLabelText(m.words)
  const sheets = () => document.querySelectorAll(".cross-print .cross-sheet")
  expect(sheets()).toHaveLength(2)
  fireEvent.change(area, { target: { value: "CROSSWORD|Puzzle\nCODE|Secret" } })
  click(m.key)
  expect(view.container.querySelector(".cross-cell bdi")).toBeTruthy()
  expect(sheets()[0]!.querySelector(".cross-cell bdi")).toBeNull()
  expect(sheets()[1]!.querySelector(".cross-cell bdi")).toBeTruthy()
  fireEvent.change(screen.getByLabelText(m.title), {
    target: { value: "Custom" },
  })
  fireEvent.change(screen.getByRole("combobox"), {
    target: { value: "Letter" },
  })
  fireEvent.click(screen.getByRole("checkbox"))
  expect(sheets()).toHaveLength(1)
  click(m.print)
  expect(print).toHaveBeenCalledOnce()
  click(m.clear)
  expect(sheets()).toHaveLength(0)
  click(m.example)
  expect(view.container.querySelector(".cross-cell bdi")).toBeNull()
  fireEvent.change(area, { target: { value: "שלום|one\nשם|two" } })
  expect(
    view.container.querySelector(".cross-scroll")?.getAttribute("dir")
  ).toBe("rtl")
  fireEvent.change(area, { target: { value: "bad" } })
  expect(screen.getByText(m.invalid.replace("{line}", "1"))).toBeTruthy()
  fireEvent.change(area, { target: { value: "AB|one\nCD|two" } })
  expect(screen.getByText(m.fit)).toBeTruthy()
  expect(sheets()).toHaveLength(0)
})
