import { cleanup, render, fireEvent, screen } from "@testing-library/react"
import { afterEach, it, expect, vi } from "vitest"
import Client from "./client"
import m from "./messages/en.json"
import { calculate, example, type Settings } from "./core/coil"
afterEach(cleanup)
const solve = (changes: Partial<Settings>, lang = "en") =>
  calculate({ ...example, ...changes }, lang).result
it("matches Wheeler in equivalent units and checks the short winding boundary", () => {
  expect(solve({})?.value).toBeCloseTo(400 / 58, 12)
  expect(
    solve(
      { dimensions: "mm", diameter: "２５，４", length: "25,4", unit: "nH" },
      "de"
    )?.value
  ).toBeCloseTo(400000 / 58, 10)
  expect(solve({ length: "0.4" })?.short).toBe(true)
  expect(solve({ length: "0.4001" })?.short).toBe(false)
})
it("gives adjacent whole turns and only one row for exact or sub-turn targets", () => {
  const inverse = { solve: "turns" } as const
  const r = solve(inverse)!
  expect(r.value).toBeCloseTo(Math.sqrt(580), 10)
  expect(r.options.map((x) => x.turns)).toEqual([24, 25])
  expect(r.options[0]?.inductance).toBeCloseTo(576 / 58, 12)
  expect(solve({ ...inverse, target: "0.058", unit: "mH" })?.options).toEqual([
    { turns: 58, inductance: 0.058 },
  ])
  expect(
    solve({ ...inverse, target: "1", unit: "nH" })?.options.map((x) => x.turns)
  ).toEqual([1])
  for (const x of [
    { length: "" },
    { turns: "1.1" },
    { diameter: "0" },
    { length: "1.00001" },
    { diameter: "9".repeat(21) },
    { turns: "100001" },
    { ...inverse, target: "-2" },
  ])
    expect(solve(x)).toBeUndefined()
})
it("updates modes, shows limits and restores the example", () => {
  render(<Client lang="en" messages={m} />)
  const select = screen.getAllByRole("combobox")
  const input = () => screen.getAllByRole("textbox")
  const change = (el: HTMLElement, value: string) =>
    fireEvent.change(el, { target: { value } })
  expect(screen.getByText("6.89655 µH")).toBeTruthy()
  change(input()[0]!, "0.0001")
  expect(screen.getByText(/E-.*µH/)).toBeTruthy()
  change(input()[0]!, "1")
  change(input()[2]!, "1.5")
  expect(screen.getByText(m.integer)).toBeTruthy()
  change(select[0]!, "turns")
  expect(screen.getByText("9.93103 µH")).toBeTruthy()
  change(select[2]!, "nH")
  expect(screen.getByText(m.low)).toBeTruthy()
  change(input()[0]!, "58")
  change(input()[1]!, "58")
  change(input()[2]!, "999.9999")
  expect(screen.getByText("< 1")).toBeTruthy()
  change(input()[1]!, "0.2")
  expect(screen.getByText(m.short)).toBeTruthy()
  change(input()[1]!, "-1")
  expect(screen.getByText(m.invalid)).toBeTruthy()
  fireEvent.click(screen.getByText(m.clear))
  expect(screen.getByText(m.empty)).toBeTruthy()
  fireEvent.click(screen.getByText(m.example))
  expect(screen.getByText("24.0832")).toBeTruthy()
})
it("keeps complete numeric expressions in RTL copies", async () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  try {
    render(<Client lang="he" messages={m} />)
    fireEvent.change(screen.getAllByRole("combobox")[0]!, {
      target: { value: "turns" },
    })
    fireEvent.click(screen.getByText(m.copy))
    expect(await screen.findByText(m.copied)).toBeTruthy()
    expect(writeText).toHaveBeenCalledWith(
      expect.stringContaining("\u206624 → 9.93103 µH\u2069")
    )
  } finally {
    vi.unstubAllGlobals()
  }
})
