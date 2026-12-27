import { afterEach, expect, test, vi } from "vitest"
import { cleanup, render, fireEvent, screen } from "@testing-library/react"
import Client from "./client"
import { calculate, example, format } from "./core/gear"
import m from "./messages/en.json"
afterEach(cleanup)

test("matches KHK Table 4.1 for standard spur gears", () => {
  const r = calculate(
    { first: "12", second: "24", size: "3" },
    "module",
    "en"
  ).result!
  expect(r.center?.toNumber()).toBe(54)
  expect(
    r.gears.map((g) =>
      [g.pitch, g.base, g.outside, g.root].map((x) => x.toFixed(3))
    )
  ).toEqual([
    ["36.000", "33.829", "42.000", "28.500"],
    ["72.000", "67.658", "78.000", "64.500"],
  ])
  expect(r.warning).toBe(true)
  expect(r.circular.toNumber()).toBeCloseTo(3 * Math.PI, 12)
})
test("recovers 10 DP from inch and metric measurements", () => {
  for (const [mode, size, lang] of [
    ["in", "2.2", "en"],
    ["mm", "55,88", "de"],
    ["dp", "１０", "ja"],
  ] as const) {
    const r = calculate({ ...example, size }, mode, lang).result!
    expect(r.dp.toNumber()).toBe(10)
    expect(r.module.toNumber()).toBe(2.54)
    expect(r.center?.toNumber()).toBe(76.2)
  }
})
test("accepts both tooth count limits without grouping", () => {
  const r = calculate(
    { ...example, first: "100000", second: "3" },
    "module",
    "de"
  ).result!
  expect(r.center?.toNumber()).toBe(100003)
  expect(r.gears[1]!.root.toNumber()).toBe(1)
})
test("validates integer counts and sizes and keeps small diameters visible", () => {
  for (const first of ["-1", "2", "1.5", "100001", "x", "1".repeat(49)])
    expect(calculate({ ...example, first }, "module", "en").invalid).toBe(
      "first"
    )
  const r = calculate(
    { ...example, size: "0.000000001" },
    "module",
    "en"
  ).result!
  expect(format(r.module, "en")).toBe("1e-9")
})
test("switches units, copies, clears and recovers from invalid measurements", async () => {
  render(<Client lang="en" messages={m} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const fill = (i: number, value: string) =>
    fireEvent.change(screen.getAllByRole("textbox")[i]!, { target: { value } })
  const copy = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue()
  try {
    click("in")
    expect(screen.getByText("2.3622047 in")).toBeTruthy()
    fireEvent.change(screen.getByRole("combobox"), { target: { value: "in" } })
    expect(screen.getByText(m.measure)).toBeTruthy()
    fill(2, "0")
    expect(screen.getByRole("alert").textContent).toBe(m.sizeError)
    fill(2, "2.2")
    fill(1, "2")
    expect(screen.getByRole("alert").textContent).toBe(m.countError)
    expect(screen.queryByText(m.copy)).toBeNull()
    expect(screen.queryByText(m.dimensions)).toBeNull()
    fill(1, "")
    expect(screen.queryByText(m.center)).toBeNull()
    fill(0, "9")
    click(m.copy)
    await screen.findByText(m.copied)
    expect(copy).toHaveBeenCalledWith(
      expect.stringContaining("Pitch diameter · 1.8 in")
    )
    expect(copy).toHaveBeenCalledWith(expect.stringContaining(m.warning))
    click(m.clear)
    expect(document.activeElement).toBe(screen.getByLabelText(m.first))
    expect(screen.getByText(m.empty)).toBeTruthy()
    click(m.example)
    expect(screen.getByText("60 mm")).toBeTruthy()
  } finally {
    copy.mockRestore()
  }
})
