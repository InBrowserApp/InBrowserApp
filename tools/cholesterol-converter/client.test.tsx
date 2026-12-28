import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, it, vi } from "vitest"
import CholesterolConverter from "./client"
import { convert, type Test, type Unit } from "./core/convert"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

function convertValue(
  test: Test,
  raw: string,
  source: Unit = "mg/dL",
  lang = "en"
) {
  return convert(test, { source, raw }, lang)
}

it("uses the cholesterol factor for all three cholesterol rows", () => {
  for (const test of ["total", "ldl", "hdl"] as const) {
    expect(convertValue(test, "200")).toEqual({
      "mg/dL": "200",
      "mmol/L": "5.17",
    })
    expect(convertValue(test, "3", "mmol/L")).toEqual({
      "mg/dL": "116",
      "mmol/L": "3",
    })
  }
})

it("uses the triglyceride factor in both directions and respects local decimals", () => {
  expect(convertValue("tg", "１５０")).toEqual({
    "mg/dL": "１５０",
    "mmol/L": "1.69",
  })
  expect(convertValue("tg", "1,6935", "mmol/L", "de")).toEqual({
    "mg/dL": "150",
    "mmol/L": "1,6935",
  })
  expect(convertValue("tg", "1", "mmol/L", "de")).toEqual({
    "mg/dL": "88,6",
    "mmol/L": "1",
  })
})

it("rounds once at a half step in the second decimal place for each factor", () => {
  const cases = [
    ["total", "249.9999", "6.46"],
    ["total", "250", "6.47"],
    ["total", "250.0001", "6.47"],
    ["tg", "499.9999", "5.64"],
    ["tg", "500", "5.65"],
    ["tg", "500.0001", "5.65"],
  ] as const
  for (const [test, raw, expected] of cases) {
    expect(convertValue(test, raw)).toEqual({
      "mg/dL": raw,
      "mmol/L": expected,
    })
  }
})

it("distinguishes blank, zero and nonzero results and rejects ambiguous input", () => {
  expect(convertValue("total", " ")).toBeUndefined()
  expect(convertValue("tg", "0")).toEqual({ "mg/dL": "0", "mmol/L": "0" })
  expect(convertValue("tg", "0.0001")).toEqual({
    "mg/dL": "0.0001",
    "mmol/L": "0.0000011",
  })
  for (const invalid of [
    "-1",
    "100 mg/dL",
    "1e3",
    "0.00001",
    "99999.1",
    "9".repeat(1000),
  ]) {
    expect(convertValue("total", invalid)).toBe("invalid")
  }
})

it("keeps independent sources and copies only completed rows", async () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<CholesterolConverter lang="en" messages={m} />)
  const field = (name: string) =>
    screen.getByRole<HTMLInputElement>("textbox", { name })
  const total = field(m.total + " · mg/dL")
  const tg = field(m.tg + " · mmol/L")
  const fill = (input: HTMLElement, value: string) =>
    fireEvent.change(input, { target: { value } })

  fill(total, "200")
  fill(tg, "1.6935")
  expect(field(m.tg + " · mg/dL").value).toBe("150")
  expect(field(m.total + " · mmol/L").value).toBe("5.17")
  fireEvent.click(screen.getByText(m.copy))
  expect(writeText).toHaveBeenCalledWith(
    "Total cholesterol · 200 mg/dL · 5.17 mmol/L\nTriglycerides · 150 mg/dL · 1.6935 mmol/L"
  )
  await screen.findByText(m.copied)
  fill(total, "-1")
  expect(total.getAttribute("aria-describedby")).toBe(
    screen.getByRole("alert").id
  )
  expect(field(m.total + " · mmol/L").value).toBe("")
  expect(tg.value).toBe("1.6935")
  expect(
    screen.getByRole<HTMLButtonElement>("button", { name: m.copy }).disabled
  ).toBe(true)
  fireEvent.click(screen.getByText(m.clear))
  expect(document.activeElement).toBe(total)
  expect(tg.value).toBe("")
  fireEvent.click(screen.getByText(m.example))
  expect(tg.value).toBe("1.69")
  expect(field(m.ldl + " · mg/dL").value).toBe("120")
})

it("keeps only real readings after editing an example and isolates RTL measurements", async () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<CholesterolConverter lang="ar" messages={m} />)
  const fields = screen.getAllByRole<HTMLInputElement>("textbox")
  fireEvent.change(fields[0]!, { target: { value: " " } })
  fireEvent.click(screen.getByText(m.example))
  fireEvent.change(fields[7]!, { target: { value: "١٫٦٩٣٥" } })
  expect(fields.slice(0, 6).every((f) => f.value === "")).toBe(true)
  fireEvent.click(screen.getByText(m.copy))
  expect(writeText).toHaveBeenCalledWith(
    "Triglycerides · \u2066" +
      (150).toLocaleString("ar") +
      " mg/dL\u2069 · \u2066١٫٦٩٣٥ mmol/L\u2069"
  )
  await screen.findByText(m.copied)
})
