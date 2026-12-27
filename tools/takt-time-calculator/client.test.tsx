import { afterEach, expect, test, vi } from "vitest"
import { cleanup, render, fireEvent, screen } from "@testing-library/react"
import Client from "./client"
import { calculate, example, format } from "./core/takt"
import m from "./messages/en.json"
afterEach(cleanup)
function solve(patch: Partial<typeof example> = {}, lang = "en") {
  return calculate({ ...example, ...patch }, lang).result!
}
test("targets demand independently of actual pace", () => {
  const r = solve()
  expect([r.available, r.takt, r.rate].map((x) => x.toNumber())).toEqual([
    450, 45, 80,
  ])
  const c = r.comparison!
  expect([c.capacity, c.gap, c.remaining].map((x) => x.toNumber())).toEqual([
    540, -60, -50,
  ])
  expect(solve({ cycle: "" }).takt.eq(45)).toBe(true)
  expect(
    solve(
      { shift: "480", shiftUnit: "min", cycle: "０,７５", cycleUnit: "min" },
      "de"
    ).comparison!.remaining.isZero()
  ).toBe(true)
})
test("uses whole units without rounding the target first", () => {
  const r = solve({ shift: "1", shiftUnit: "min", breaks: "", cycle: "0.1" })
  expect(r.comparison!.gap.isZero()).toBe(true)
  expect(
    solve({ cycle: "45.000000000000000001" }).comparison!.capacity.toNumber()
  ).toBe(599)
  expect(solve({ cycle: "30000" }).comparison!.capacity.toNumber()).toBe(0)
  expect(format(solve({ demand: "9007199254740993" }).demand, "en")).toBe(
    "9007199254740993"
  )
  expect(format(solve({ demand: "610" }).takt, "de")).toBe("44,262295")
})
test("reusing either displayed takt meets the order and preserves actual cycle precision", async () => {
  render(<Client lang="en" messages={m} />)
  const fill = (name: string, value: string) =>
    fireEvent.change(screen.getByLabelText(name), { target: { value } })
  fill(m.demand, "611")
  const copy = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue()
  try {
    fill(m.cycle, "44.1898527005")
    fireEvent.click(screen.getByRole("button", { name: m.copy }))
    await screen.findByText(m.copied)
    expect(copy).toHaveBeenCalledWith(
      expect.stringContaining("44.189852 s · 0.73649754 min")
    )
    expect(copy).toHaveBeenCalledWith(
      expect.stringContaining("44.1898527005 s")
    )
    for (const [unit, text] of [
      ["s", "44.189852"],
      ["min", "0.73649754"],
    ] as const) {
      fireEvent.change(screen.getAllByRole("combobox")[1]!, {
        target: { value: unit },
      })
      fill(m.cycle, screen.getByText(text).textContent!)
      expect(screen.getByText(m.exact)).toBeTruthy()
    }
  } finally {
    copy.mockRestore()
  }
})
test("rejects invalid demand, breaks, unsupported formats and nonpositive time", () => {
  for (const demand of ["-1", "0", "5.1", "abc", "1e2", "1".repeat(25)])
    expect(calculate({ ...example, demand }, "en").errors.demand).toBe("whole")
  for (const breaks of ["480", "500", "-1"])
    expect(calculate({ ...example, breaks }, "en").errors.breaks).toBe(
      "breakError"
    )
  expect(calculate({ ...example, shift: "0" }, "en").errors.shift).toBe(
    "positive"
  )
  expect(solve({ shift: "๘", breaks: "0" }, "th").available.toNumber()).toBe(
    480
  )
})
test("copies the shift comparison, checks spare time and recovers from errors", async () => {
  render(<Client lang="en" messages={m} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const fill = (key: "cycle" | "breaks" | "demand", value: string) =>
    fireEvent.change(screen.getByLabelText(m[key]), { target: { value } })
  const copy = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue()
  try {
    click(m.copy)
    await screen.findByText(m.copied)
    expect(copy).toHaveBeenCalledWith(
      expect.stringContaining(m.extra + " · 50 min")
    )
    fill("cycle", "40")
    expect(screen.getByText(m.surplus)).toBeTruthy()
    expect(screen.getByText(m.spare)).toBeTruthy()
    fill("cycle", "44.99")
    expect(screen.getByText(m.exact)).toBeTruthy()
    expect(screen.getByText("0.1 min")).toBeTruthy()
    fill("cycle", "")
    expect(screen.getByText(m.compare)).toBeTruthy()
    fill("cycle", "-1")
    expect(screen.getByRole("alert").textContent).toBe(m.positive)
    expect(screen.queryByText(m.capacity)).toBeNull()
    expect(screen.getByText("45")).toBeTruthy()
    fireEvent.change(screen.getAllByRole("combobox")[1]!, {
      target: { value: "min" },
    })
    fill("cycle", "0.75")
    expect(screen.getByText(m.exact)).toBeTruthy()
    fill("breaks", "490")
    expect(screen.getByRole("alert").textContent).toBe(m.breakError)
    expect(screen.queryByText(m.copy)).toBeNull()
    click(m.clear)
    expect(document.activeElement).toBe(screen.getByLabelText(m.shift))
    expect(screen.getByText(m.empty)).toBeTruthy()
    click(m.example)
    expect(screen.getByText(m.shortfall)).toBeTruthy()
  } finally {
    copy.mockRestore()
  }
})
