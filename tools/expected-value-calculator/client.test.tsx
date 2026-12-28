import { cleanup, render, screen, fireEvent } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { formatFraction } from "@workspace/fraction-math"
import Calculator from "./client"
import { calculate } from "./distribution"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
function valid(input: string, lang = "en") {
  const r = calculate(input, lang)
  if (r.kind !== "valid") throw new Error(r.kind)
  return r
}
test("recovers a missing probability and sums signed contributions", () => {
  const r = valid("-20\t25%\r\n10\t1/2\r\n\r\n60\t?")
  expect(formatFraction(r.missing!)).toBe("1/4")
  expect(r.rows.map((row) => formatFraction(row.product))).toEqual([
    "-5",
    "5",
    "15",
  ])
  expect(formatFraction(r.mean)).toBe("15")
  expect(formatFraction(r.variance)).toBe("825")
})
test("uses exact totals and handles zero probability, ties and large nearby outcomes", () => {
  const thirds = valid("2 1/3\n2 1/3\n8 1/3\n100 ?")
  expect(formatFraction(thirds.missing!)).toBe("0")
  expect(formatFraction(thirds.mean)).toBe("4")
  expect(formatFraction(thirds.variance)).toBe("8")
  expect(
    formatFraction(
      valid("10000000000000000000 1/2\n10000000000000000001 1/2").variance
    )
  ).toBe("1/4")
  const approx = calculate("1 .333\n2 .333\n3 .333", "en")
  expect(approx.kind).toBe("short")
  expect(formatFraction(approx.gap!)).toBe("1/1000")
  expect(calculate("1 0.5\n3 51%\n7 ?", "en").kind).toBe("over")
})
test.each([
  ["−1;0,25\n3;75 %", "de"],
  ["-1 25 %\n3 75%", "fr"],
  ["-1 %25\n3 % 75", "tr"],
  ["－１；１／４\n３　７５％", "ja"],
  ["-١؛٢٥٪\n٣؛٧٥٪", "ar"],
  ["-१ १/४\n३ ७५%", "hi"],
])("understands localized probabilities in %s", (input, lang) => {
  expect(formatFraction(valid(input, lang).mean)).toBe("2")
})
test.each([
  ["1 10", "range"],
  ["1 -1/4", "range"],
  ["1 1/0", "invalid"],
  ["1 ?", "duplicate"],
  ["? 1/3", "invalid"],
  ["3 0 1/2", "invalid"],
  ["1\t\t1/2", "invalid"],
  ["1 50%%", "invalid"],
  ["1 0.5²", "invalid"],
])("keeps line numbers and rejects a malformed pair %s", (row, kind) => {
  expect(calculate("3 ?\n\n" + row, "en")).toEqual({ kind, line: 3 })
})
test("bounds exact arithmetic and accepts a 100-row distribution", () => {
  const list = Array.from({ length: 100 }, (_, i) => i + " 1%").join("\n")
  expect(formatFraction(valid(list).mean)).toBe("99/2")
  expect(calculate(list + "\n1 0", "en").kind).toBe("limit")
  expect(calculate("1".repeat(25) + " 1", "en").kind).toBe("limit")
})
test("keeps the fractional part of large means in the displayed result", () => {
  render(<Calculator lang="en" messages={m} />)
  fireEvent.change(screen.getByRole("textbox"), {
    target: { value: "10000000000000000000 1/2\n10000000000000000001 1/2" },
  })
  expect(screen.getByRole("status").textContent).toContain(
    "10000000000000000000.5"
  )
})
test("copies results and products, suppresses stale results and restores the example", async () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Calculator lang="en" messages={m} />)
  const area = screen.getByRole("textbox")
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const fill = (value: string) => fireEvent.change(area, { target: { value } })
  expect(screen.getByRole("status").textContent).toContain("28.722813")
  click(m.copy)
  await screen.findByText(m.copied)
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("60\t0.25\t15")
  )
  fill("1 1/3\n2 ?")
  expect(screen.getByRole("status").textContent).toContain("2/3 (0.666")
  click(m.copy)
  await screen.findByText(m.copied)
  expect(writeText).toHaveBeenLastCalledWith(
    expect.stringContaining("2/3 (0.666")
  )
  fill("1 1/3\n2 2/3")
  expect(screen.getByRole("status").textContent).toContain("1.666")
  fill("1 1/3\n2 1/3")
  expect(screen.getByRole("alert").textContent).toContain("0.333")
  expect(screen.queryByRole("table")).toBeNull()
  expect(screen.queryByText(m.copy)).toBeNull()
  fill("1 ?\n2 1")
  expect(screen.getByRole("status").textContent).toContain(m.missing)
  click(m.clear)
  expect(screen.getByText(m.empty)).toBeDefined()
  expect(document.activeElement).toBe(area)
  click(m.example)
  expect(screen.getByRole("status").textContent).toContain("825")
})
