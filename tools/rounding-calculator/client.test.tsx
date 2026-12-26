import { afterEach, expect, test, vi } from "vitest"
import { cleanup, render, fireEvent, screen } from "@testing-library/react"
import RoundingCalculator from "./client"
import { roundColumn, rules } from "./core/round"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
test("rounds exact halfway decimals and carries without negative zero", () => {
  const data = "1.005\n-1.005\n9.995\n-.001\n+.1"
  expect(roundColumn(data, 2, "halfUp", "en").output).toBe(
    "1.01\n-1.01\n10.00\n0.00\n0.10"
  )
  expect(roundColumn(data, 2, "halfEven", "en").output).toBe(
    "1.00\n-1.00\n10.00\n0.00\n0.10"
  )
  expect(roundColumn("9".repeat(96) + ".999", 2, "halfUp", "en").output).toBe(
    "1" + "0".repeat(96) + ".00"
  )
})
test("uses the step count for parity and preserves the precision of the step", () => {
  expect(
    roundColumn("2.975\n2.925\n-2.925", "0.050", "halfEven", "en").output
  ).toBe("3.000\n2.900\n-2.900")
  expect(roundColumn("25\n-15", "10", "halfEven", "en").output).toBe("20\n-20")
})
test("distinguishes directed rounding from truncation for either sign", () => {
  expect(
    rules.map((r) => roundColumn("2.5\n-2.5\n3\n-3", 0, r, "en").output)
  ).toEqual([
    "3\n-3\n3\n-3",
    "2\n-2\n3\n-3",
    "3\n-2\n3\n-3",
    "2\n-3\n3\n-3",
    "2\n-2\n3\n-3",
  ])
})
test("keeps spreadsheet rows, local decimal marks and native input digits", () => {
  expect(
    roundColumn("\r\n−1,999\r\n \r\n3,5\n", "0,05", "halfUp", "de").output
  ).toBe("\n-2,00\n\n3,50\n")
  expect(roundColumn("३.५\n१.२", 1, "floor", "hi").output).toBe("3.5\n1.2")
  expect(roundColumn("5", 20, "trunc", "en").output).toBe("5." + "0".repeat(20))
})
test("rejects invalid steps, mixed columns, oversized lists and exponents", () => {
  for (const step of ["0", "-1", "", "0." + "1".repeat(21)])
    expect(roundColumn("1", step, "ceil", "en").error).toBe("badStep")
  for (const bad of ["1e3", "1,005", "1\t2", "1\t", "\t2", "3".repeat(101)])
    expect(roundColumn("1\n\n" + bad, 1, "ceil", "en")).toEqual({
      error: "invalid",
      line: 3,
    })
  for (const bad of ["1".repeat(200001), "1\n".repeat(10001)])
    expect(roundColumn(bad, 1, "ceil", "en").error).toBe("limit")
})
test("accepts 10,000 terminated rows and fullwidth decimal input", () => {
  const rows = "1\r\n".repeat(10000)
  expect(roundColumn(rows, 0, "halfUp", "en").output).toBe("1\n".repeat(10000))
  expect(
    roundColumn("－１．２５\n＋１．２５", "０．１", "halfUp", "ja").output
  ).toBe("-1.3\n1.3")
  expect(roundColumn("１．２５", 1, "halfUp", "de").error).toBe("invalid")
})
test("updates the column and copies only complete results", async () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<RoundingCalculator messages={m} lang="en" />)
  const change = (label: string, value: string) =>
    fireEvent.change(screen.getByLabelText(label), { target: { value } })
  const output = screen.getByLabelText<HTMLTextAreaElement>(m.result)
  expect(output.value).toBe("1.01\n-2.68\n7.50\n12.35")
  change(m.numbers, "15\n\n-15")
  change(m.places, "0")
  change(m.target, "multiple")
  change(m.step, "0")
  expect(screen.getByRole("alert").textContent).toBe(m.badStep)
  change(m.step, "10")
  change(m.rule, "ceil")
  expect(output.value).toBe("20\n\n-10")
  fireEvent.click(screen.getByText(m.copy))
  await screen.findByText(m.copied)
  expect(writeText).toHaveBeenCalledWith("20\n\n-10")
  change(m.numbers, "1\nNaN")
  expect(screen.getByRole("alert").textContent).toContain("line 2")
  expect(output.value).toBe("")
  expect(
    screen.getByRole<HTMLButtonElement>("button", { name: m.copy }).disabled
  ).toBe(true)
  change(m.numbers, "1".repeat(200001))
  expect(screen.getByRole("alert").textContent).toBe(m.limit)
  fireEvent.click(screen.getByText(m.clear))
  expect(document.activeElement).toBe(screen.getByLabelText(m.numbers))
  fireEvent.click(screen.getByText(m.example))
  expect(output.value).toContain("1.01")
})
