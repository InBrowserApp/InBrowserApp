import { afterEach, expect, test, vi } from "vitest"
import { cleanup, render, screen, fireEvent } from "@testing-library/react"
import Calculator from "./client"
import { calculate, example, sample } from "./retention"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
test("excludes revenue from accounts starting at zero and reconciles snapshot changes with totals", () => {
  const a = calculate(sample, "en").result!
  const b = calculate(example, "en").result!
  expect(a.excluded?.toNumber()).toBe(900)
  expect({ ...a, excluded: undefined }).toEqual(b)
  expect(a.gross.toNumber()).toBe(9000)
  expect(a.end.toNumber()).toBe(10500)
  expect(a.nrr.toString()).toBe("1.05")
  expect(a.grr.toString()).toBe("0.9")
})
test("preserves decimal amounts and distinguishes complete churn from zero opening revenue", () => {
  expect(calculate("0.1 0.3\n0.2 0", "en").result?.nrr.toString()).toBe("1")
  expect(calculate("5 0\n0 25", "en").result?.grr.toNumber()).toBe(0)
  expect(calculate("0 500", "en").error).toBe("positive")
  expect(
    calculate(
      { ...example, expansion: "", churn: "", contraction: "" },
      "en"
    ).result?.grr.toNumber()
  ).toBe(1)
  expect(calculate({ ...example, churn: "9600" }, "en").error).toBe("noBase")
  expect(calculate({ ...example, churn: "9601" }, "en").error).toBe("losses")
})
test("reports raw line numbers, extra columns and missing cells", () => {
  for (const row of [
    "1",
    "\t",
    "12\t",
    "\t12",
    "5 3 1",
    "1,234 1234",
    "-1 1",
    "2e3 2",
    "1234567890123 0",
    "123 1.0000001",
  ]) {
    expect(calculate("4 5\n\n" + row, "en")).toEqual({
      error: "invalid",
      line: 3,
    })
  }
  expect(calculate("1 1\n".repeat(5001), "en").error).toBe("limit")
  expect(calculate(" ".repeat(250001), "en").error).toBe("limit")
})
test("parses native and localized decimal values", () => {
  for (const [lang, pair] of [
    ["de", "10,5 21"],
    ["ar", "١٠٫٥ ٢١"],
    ["ja", "１０．５　２１"],
    ["th", "๑๐.๕ ๒๑"],
  ] as const)
    expect(calculate(pair, lang).result?.nrr.toNumber()).toBe(2)
})
test("copies only summary amounts and preserves each mode across edits", async () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Calculator lang="en" messages={m} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const fill = (name: string, value: string) =>
    fireEvent.change(screen.getByLabelText(name), { target: { value } })
  click(m.example)
  expect(screen.getByText("105%")).toBeDefined()
  fill(m.start, "20000")
  click(m.accounts)
  click(m.example)
  expect(screen.getByText("90%")).toBeDefined()
  click(m.copy)
  await screen.findByText(m.copied)
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining(
      "Excluded revenue from accounts starting at zero: 900"
    )
  )
  expect(writeText.mock.calls[0]![0]).not.toContain("6500")
  fill(m.pairs, "10 10\n3")
  expect(screen.getByRole("alert").textContent).toContain("Line 2")
  expect(screen.queryByText(m.copy)).toBeNull()
  expect(screen.queryByText(m.prompt)).toBeNull()
  click(m.clear)
  click(m.totals)
  expect(screen.getByDisplayValue("20000")).toBeDefined()
})

test("distinguishes small gains and losses from exactly full retention", () => {
  render(<Calculator lang="en" messages={m} />)
  fireEvent.click(screen.getByRole("button", { name: m.accounts }))
  const pairs = screen.getByLabelText(m.pairs)
  for (const [end, rate] of [
    ["0.01", "< 0.01%"],
    ["9999.99", "< 100%"],
    ["10000", "100%"],
    ["10000.01", "> 100%"],
    ["10000.5", "100.01%"],
  ] as const) {
    fireEvent.change(pairs, { target: { value: "10000 " + end } })
    expect(screen.getByText(m.nrr).nextElementSibling?.textContent).toBe(rate)
  }
})
