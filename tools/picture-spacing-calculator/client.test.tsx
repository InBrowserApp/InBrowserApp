import { afterEach, test, expect, vi } from "vitest"
import { render, screen, cleanup, fireEvent } from "@testing-library/react"
import { calculate, example } from "./layout"
import Calculator from "./client"
import m from "./messages/en.json"
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
function run(widths: string, span = "240", gap = "", lang = "en") {
  return calculate({ span, widths, gap }, lang)
}
test("distributes wall space over all four gaps including ends", () => {
  const { result } = calculate(example, "en")
  expect(result?.margin.toNumber()).toBe(25)
  expect(result?.group.toNumber()).toBe(190)
  expect(
    result?.marks.map(({ left, center, right }) => [+left, +center, +right])
  ).toEqual([
    [25, 45, 65],
    [90, 120, 150],
    [175, 195, 215],
  ])
})
test("centers unequal frames around the group, not the middle frame", () => {
  const { result } = run("20\n40 60", "200", "10")
  expect(result?.margin.toNumber()).toBe(30)
  expect(result?.marks.map((f) => +f.center)).toEqual([40, 80, 140])
  expect(run("20 40", "100", "0").result?.margin.toNumber()).toBe(20)
  expect(run("60", "100", "bad").result?.marks[0]?.center.toNumber()).toBe(50)
})
test("distinguishes exact fits and shortages without binary rounding", () => {
  expect(run("0.1 0.2", "0.3").result?.gap.toNumber()).toBe(0)
  expect(run("0.1 0.2", "0.3", "0.01").short?.toString()).toBe("0.01")
  expect(run("130 120").short?.toNumber()).toBe(10)
  expect(run("1 1", "10").result?.marks[1]?.right.toNumber()).toBeCloseTo(
    10 - 8 / 3,
    12
  )
})
test("handles native digits and local decimal marks", () => {
  for (const [lang, widths] of [
    ["ar", "١٠٫٥ ١٠"],
    ["fr", "10,5 10"],
    ["ja", "１０．５　１０"],
    ["th", "๑๐.๕ ๑๐"],
  ] as const)
    expect(run(widths, "40", "0", lang).result?.margin.toNumber()).toBe(9.75)
})
test("does not drop invalid frames or use stale positions", () => {
  expect(run("40 0 10", "-3", "-1").errors).toEqual({
    span: "positive",
    widths: "invalid",
    gap: "nonnegative",
  })
  for (const widths of ["40 1/2", "40,60,40", "40 1e3", "", "40 60 bad"])
    expect(run(widths).result).toBeUndefined()
  expect(run("1 ".repeat(50)).result?.marks).toHaveLength(50)
  expect(run("1 ".repeat(51)).errors.widths).toBe("limit")
})
test("copies absolute marks and recovers from an oversized layout", async () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Calculator lang="en" messages={m} />)
  const fill = (name: string, value: string) =>
    fireEvent.change(screen.getByLabelText(name), { target: { value } })
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  fill(m.gap, "10")
  click(m.copy)
  await screen.findByText(m.copied)
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("1\t40\t60\t80")
  )
  fill(m.span, "150")
  expect(screen.queryByRole("table")).toBeNull()
  expect(screen.getByText("10")).toBeDefined()
  fill(m.widths, "120")
  expect(screen.queryByLabelText(m.gap)).toBeNull()
  expect(screen.getByText("75")).toBeDefined()
  click(m.clear)
  expect(screen.getByText(m.prompt)).toBeDefined()
  click(m.example)
  expect(screen.getByRole("table")).toBeDefined()
})
test("announces reordered centers even when the gaps stay the same", () => {
  render(<Calculator lang="en" messages={m} />)
  const reorder = (value: string) =>
    fireEvent.change(screen.getByLabelText(m.widths), { target: { value } })
  reorder("20 40 60")
  expect(screen.getByRole("status").textContent).toContain("40 · 100 · 180")
  reorder("60 40 20")
  expect(screen.getByRole("status").textContent).toContain("60 · 140 · 200")
  reorder("1 ".repeat(50))
  expect(screen.getByRole("region", { name: m.layout }).tabIndex).toBe(0)
  expect(screen.getByRole("status").textContent).not.toContain("Center ·")
})
