import {
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { conflicts, empty, example, normalize, solve } from "./core/sudoku"
import Solver from "./client"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
const solution =
  "534678912672195348198342567859761423426853791713924856961537284287419635345286179"
test("recognizes duplicates, contradictions, ambiguous and unique grids", () => {
  expect(solve(example)).toEqual({ solution })
  expect(solve("531" + example.slice(3))).toBe("none")
  expect(solve(empty)).toBe("multiple")
  expect(solve("55" + empty.slice(2))).toBe("duplicate")
  expect(solve(solution)).toEqual({ solution })
  expect(solve(example, 1)).toBe("limit")
  expect(conflicts("1" + "0".repeat(9) + "1" + empty.slice(11))).toEqual(
    new Set([0, 10])
  )
  expect(normalize(" .\n １٢۳४๕")).toBe("012345")
})
test("never assumes uniqueness after one answer if the search is cut short", () => {
  const two = solution.replace(/[12]/g, "0")
  expect(solve(two)).toBe("multiple")
  expect(solve(two, 19)).toBe("limit")
})
const click = (name: string) =>
  fireEvent.click(screen.getByRole("button", { name }))
function setup() {
  render(<Solver messages={m} />)
  const board = screen.getByRole("group", { name: m.grid })
  board.scrollIntoView = vi.fn()
  const cells = within(board).getAllByRole("button")
  const status = () => screen.getByRole("status").textContent
  const key = (i: number, key: string, ctrlKey = false) =>
    fireEvent.keyDown(cells[i]!, { key, ctrlKey })
  const paste = (text: string) =>
    fireEvent.paste(board, { clipboardData: { getData: () => text } })
  return { board, cells, status, key, paste }
}
test("checks without spoiling and restores the original after a hint or solution", async () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  const { board, cells, status, key } = setup()
  click(m.example)
  fireEvent.click(cells[2]!)
  expect(
    screen.getByRole("button", { name: m.erase }).hasAttribute("disabled")
  ).toBe(true)
  click(m.check)
  expect(status()).toBe(m.unique)
  expect(board.textContent).toBe(example.replaceAll("0", ""))
  fireEvent.click(cells[80]!)
  click(m.reveal)
  expect(cells[2]?.textContent).toBe("4")
  expect(cells[3]?.textContent).toBe("")
  key(2, "3")
  click(m.reveal)
  expect(cells[3]?.textContent).toBe("6")
  click(m.solve)
  expect(board.textContent).toBe(solution)
  click(m.copy)
  expect(await screen.findByText(m.copied)).toBeTruthy()
  expect(writeText).toHaveBeenCalledWith(solution.match(/.{9}/g)!.join("\n"))
  click(m.back)
  expect(board.textContent).toBe(example.replaceAll("0", ""))
  click(m.clear)
  expect(board.textContent).toBe("")
})
test("navigates with arrow keys and recovers from duplicate cells", () => {
  const { board, cells, status, key } = setup()
  key(0, "ArrowLeft")
  key(0, "ArrowDown")
  expect(document.activeElement).toBe(cells[9])
  key(9, "Delete")
  key(9, "９")
  key(10, "9", true)
  key(10, "ArrowRight")
  key(11, "ArrowUp")
  key(2, "ArrowLeft")
  click("9")
  expect(status()).toBe(m.duplicate)
  key(2, "Backspace")
  expect(board.textContent).toBe("9")
  click(m.check)
  expect(status()).toBe(m.multiple)
  fireEvent.click(cells[9]!)
  click(m.erase)
  key(9, "Backspace")
  fireEvent.click(cells[0]!)
  key(0, "Backspace")
  key(0, "g")
  expect(board.textContent).toBe("")
})
test("validates pasted text and handles completed and impossible grids", () => {
  const { board, status, paste } = setup()
  paste("invalid")
  expect(screen.getByRole("alert").textContent).toBe(m.invalid)
  const area = screen.getByRole("textbox")
  expect(document.activeElement).toBe(area)
  fireEvent.change(area, {
    target: { value: solution.match(/.{9}/g)!.join("\n") },
  })
  click(m.load)
  click(m.check)
  expect(status()).toBe(m.complete)
  paste("531" + example.slice(3))
  click(m.solve)
  expect(status()).toBe(m.none)
  expect(board.textContent).not.toBe(solution)
})
