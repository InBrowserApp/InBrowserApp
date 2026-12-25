import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import Client from "./client"
import { compareRates } from "./core/rates"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
test("compares nominal rates and APYs in both directions", () => {
  expect(compareRates("5", "nominal", "en").rows?.map((r) => r.value)).toEqual([
    "5%",
    "5.0625%",
    "5.0945%",
    "5.1162%",
    "5.1246%",
    "5.1267%",
  ])
  expect(compareRates("5", "yield", "en").rows?.map((r) => r.value)).toEqual([
    "5%",
    "4.939%",
    "4.9089%",
    "4.8889%",
    "4.8813%",
    "4.8793%",
  ])
})
test("handles zero, the upper bound and small yields", () => {
  expect(
    compareRates("-0", "yield", "en").rows?.every((r) => r.value === "0%")
  ).toBe(true)
  expect(compareRates("100", "nominal", "en").rows?.[1]?.value).toBe("125%")
  expect(compareRates("0.000001", "nominal", "en").rows?.[5]?.value).toBe(
    "0.000001%"
  )
})
test.each([
  ["de", "3,25 %"],
  ["tr", "%3,25"],
  ["ar", "٣٫٢٥٪\u061c"],
  ["ja", "３．２５％"],
  ["th", "๓.๒๕"],
])("accepts %s percentages", (lang, text) => {
  expect(compareRates(text, "nominal", lang).rows?.[3]?.value).toBe(
    (0.032989).toLocaleString(lang, {
      style: "percent",
      maximumFractionDigits: 4,
    })
  )
})
test("distinguishes missing values from invalid input", () => {
  expect(compareRates(" ", "nominal", "en")).toEqual({ invalid: false })
  for (const rate of [
    "-1",
    "100.00000000000000001",
    "%",
    "%5%",
    "1e2",
    "abc",
    "1.2345678901234567890123456",
  ])
    expect(compareRates(rate, "nominal", "en")).toEqual({ invalid: true })
})
test("switches direction, copies a labelled comparison and recovers from invalid input", () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Client lang="en" messages={m} />)
  fireEvent.click(screen.getByRole("radio", { name: m.yield }))
  fireEvent.click(screen.getByText(m.copy))
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining(
      "Annual percentage yield (APY): 5%\nCompounding\tNominal annual rate"
    )
  )
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("Monthly\t4.8889%")
  )
  fireEvent.change(screen.getByRole("textbox"), { target: { value: "173" } })
  expect(screen.getByRole("alert").textContent).toBe(
    "Enter an annual rate from 0% to 172%."
  )
  expect(screen.queryByRole("table")).toBeNull()
  fireEvent.click(screen.getByText(m.clear))
  expect(screen.getByText(m.empty)).toBeTruthy()
  fireEvent.click(screen.getByText(m.example))
  expect(screen.getByText("5.1162%")).toBeTruthy()
})

test("converts the full range of displayed APYs back to nominal rates", () => {
  const rows = compareRates("100", "nominal", "en").rows!
  for (const [i, row] of rows.entries()) {
    const nominal = compareRates(row.value, "yield", "en").rows?.[i]?.value
    expect(nominal).toBe("100%")
  }
})
