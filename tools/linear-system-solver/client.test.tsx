import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, test, vi, expect } from "vitest"
import Solver from "./client"
import m from "./messages/en.json"
import { read, solve } from "./core/solve"
import { fraction } from "@workspace/fraction-math"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
function calculate(rows: number[][]) {
  return solve(
    rows.map((row) => row.map((value) => fraction(BigInt(value), 1n)))
  )
}
test("pivots, normalizes and keeps exact independent equations", () => {
  expect(read("0,25", "fr")).toEqual(fraction(1n, 4n))
  expect(read("1".repeat(21), "en")).toBe("invalid")
  expect(read("???", "en")).toBe("invalid")
  const solved = calculate([
    [0, 3, 1],
    [-2, -1, 0],
  ])
  expect(solved.lines).toEqual(["x = -1/6", "y = 1/3"])
  expect(solved.steps.map((s) => s.operation)).toEqual([
    "",
    "R1 ↔ R2",
    "R1 ← R1 ÷ (-2)",
    "R2 ← R2 ÷ (3)",
    "R1 ← R1 − 1/2 × R2",
  ])
  expect(solved.steps[0]!.matrix[0]).toEqual(["0", "3", "1"])
  expect(
    calculate([
      [1, -1, 1],
      [1, 1, 1],
    ]).lines
  ).toEqual(["x = 1", "y = 0"])
})
test("expresses free variables in order and detects contradictions", () => {
  expect(
    calculate([
      [1, 1, -2, 0],
      [0, 0, 0, 0],
      [0, 0, 0, 0],
    ]).lines
  ).toEqual(["x = -t + 2 × u", "y = t", "z = u"])
  expect(
    calculate([
      [0, 2, 1, 7],
      [0, 0, 0, 0],
      [0, 0, 0, 0],
    ]).lines
  ).toEqual(["x = t", "y = 7/2 - 1/2 × u", "z = u"])
  expect(
    calculate([
      [0, 0, 0],
      [0, 0, 0],
    ]).lines
  ).toEqual(["x = t", "y = u"])
  expect(
    calculate([
      [1, -1, 0],
      [2, -2, 0],
    ]).lines
  ).toEqual(["x = t", "y = t"])
  expect(
    calculate([
      [1, 2, 1],
      [2, 4, 3],
    ])
  ).toMatchObject({ kind: "none", lines: ["0 = 1"] })
})
test("keeps both sizes, clears and restores an example, and copies solutions", async () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Solver lang="en" messages={m} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const change = (i: number, value: string) =>
    fireEvent.change(screen.getAllByRole("textbox")[i]!, { target: { value } })
  expect(screen.getByText("x = 3")).toBeTruthy()
  fireEvent.click(screen.getByText(m.steps))
  expect(screen.getByText("R2 ← R2 − 2 × R1")).toBeTruthy()
  change(5, "14")
  expect(screen.getByText("y = 0")).toBeTruthy()
  change(4, "2")
  expect(screen.getByText(m.parameters)).toBeTruthy()
  click(m.copy)
  await waitFor(() =>
    expect(writeText).toHaveBeenCalledWith(
      [m.infinite, "x = 7 - t", "y = t", m.parameters].join("\n")
    )
  )
  change(5, "15")
  expect(screen.getByText(m.contradiction)).toBeTruthy()
  click("3 × 3")
  expect(screen.getByText("z = 3")).toBeTruthy()
  click(m.clear)
  expect(screen.getByText(m.incomplete)).toBeTruthy()
  change(0, "1/0")
  expect(screen.getByRole("alert").textContent).toBe(m.invalid)
  click(m.clear)
  click(m.example)
  expect(screen.getByText("z = 3")).toBeTruthy()
  click("2 × 2")
  expect(screen.getByText(m.none)).toBeTruthy()
})
