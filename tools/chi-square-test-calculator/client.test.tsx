import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { renderToString } from "react-dom/server"
import Calculator from "./client"
import { analyze } from "./core/chi-square"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
test("matches Pearson's uncorrected 2 × 2 test with observed zeros", () => {
  const result = analyze("10 0\n0 10")
  expect(result).toMatchObject({
    total: 20,
    statistic: 20,
    df: 1,
    expected: [
      [5, 5],
      [5, 5],
    ],
    effect: 1,
    sparse: false,
  })
  expect(result.probability).toBeCloseTo(0.000007744216431, 13)
})
test("preserves small differences between large cross products", () => {
  const result = analyze("1000000000 999999999\n999999999 999999998")
  expect(result.statistic).toBeGreaterThan(0)
  expect(analyze("1 2\n10 20")).toMatchObject({
    probability: 1,
    statistic: 0,
    effect: 0,
  })
})
test("handles spreadsheet rows, local digits and different line endings", () => {
  expect(analyze(" ３０\t२०\t١٠\r\n\n๑๐  ۲۰  30\r")).toMatchObject({
    statistic: 20,
    df: 2,
    total: 120,
    expected: [
      [20, 20, 20],
      [20, 20, 20],
    ],
    sparse: false,
  })
})
test("distinguishes zero margins, incomplete rectangles and missing spreadsheet cells", () => {
  for (const s of ["1", "1 2", "1 2\n3 4 5"])
    expect(analyze(s).error).toBe("shape")
  for (const s of ["1 0\n2 0", "0 0\n2 1"])
    expect(analyze(s).error).toBe("zero")
  for (const line of [
    "0\t",
    "\t0",
    "\t",
    "2\t\t4",
    "2 -1",
    "1 3.5",
    "1 1,2",
    "0 1e3",
    "1 1000000001",
  ])
    expect(analyze("1 2\n" + line)).toEqual({ error: "invalid", row: 2 })
})
test("reports original input lines but counts only data rows toward the limit", () => {
  expect(analyze("\r\n10 20\r\n  \r\n30 x")).toEqual({
    error: "invalid",
    row: 4,
  })
  expect(analyze("10 20\n\n\t")).toEqual({ error: "invalid", row: 3 })
  expect(analyze("\n1 2\n".repeat(50))).toMatchObject({ total: 150, df: 49 })
})
test("bounds input text and output size", () => {
  for (const s of [
    "a".repeat(65537),
    "０".repeat(22000),
    "1 2\n".repeat(51),
    "1 ".repeat(51),
  ])
    expect(analyze(s).error).toBe("limit")
})
test("copies a complete report and clears stale results when the table changes", async () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Calculator messages={m} lang="en" />)
  const field = screen.getByLabelText(m.input)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const paste = (value: string) =>
    fireEvent.change(field, { target: { value } })
  click(m.example)
  expect(screen.getByText("0.0000453999")).toBeTruthy()
  expect(screen.getByText("0.408248")).toBeTruthy()
  click(m.copy)
  await screen.findByText(m.copied)
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("20\t20\t20\n20\t20\t20")
  )
  paste("1 2\n1 2.5")
  expect(screen.getByRole("alert").textContent).toContain("Row 2")
  expect(screen.queryByRole("table")).toBeNull()
  paste("1 2")
  expect(screen.getByRole("alert").textContent).toBe(m.shape)
  paste("5 5\n9999999 10000000")
  screen.getByText("< 5")
  screen.getByText(m.sparse)
  click(m.clear)
  expect(document.activeElement).toBe(field)
  screen.getByText(m.empty)
})
test("reads an early paste and isolates tiny upper-tail probabilities in RTL", async () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  const app = <Calculator messages={m} lang="he" />
  const container = document.body.appendChild(document.createElement("div"))
  container.innerHTML = renderToString(app)
  container.querySelector("textarea")!.value = "100 0\n0 100"
  render(app, { container, hydrate: true })
  fireEvent.click(screen.getByRole("button", { name: m.copy }))
  await screen.findByText(m.copied)
  expect(writeText).toHaveBeenCalledWith(expect.stringContaining("\u2066< "))
})

test("does not round across a conventional significance threshold", () => {
  render(<Calculator messages={m} lang="en" />)
  const field = screen.getByLabelText(m.input)
  for (const [a, b, threshold, side] of [
    [22956, 22660, 0.05, -1],
    [7539, 7317, 0.01, 1],
  ] as const) {
    fireEvent.change(field, {
      target: { value: a + " " + b + "\n" + b + " " + a },
    })
    const displayed = Number(screen.getAllByRole("definition")[0]!.textContent)
    expect(Math.sign(displayed - threshold)).toBe(side)
  }
})

test("does not split grouped counts into extra columns", () => {
  for (const space of ["\u00a0", "\u202f"]) {
    const text = "1_200 1_800\n2_400 3_600".replaceAll("_", space)
    expect(analyze(text)).toEqual({ error: "invalid", row: 1 })
  }
  expect(analyze("1200 1800\n2400 3600")).toMatchObject({
    total: 9000,
    probability: 1,
  })
})
