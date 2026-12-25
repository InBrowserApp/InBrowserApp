import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import Calculator from "./client"
import { calculate } from "./core/cost"
import m from "./messages/en.json"
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
function result(text: string, lang = "en") {
  const r = calculate(text, lang)
  if (r.kind !== "valid") throw new Error(r.kind)
  return r.overall
}
test("handles zero divisors independently and retains all spend", () => {
  expect(result("10 0")).toMatchObject({ cpc: null, cpa: null, rate: null })
  expect(result("10 0 2").cpa?.toString()).toBe("5")
  expect(result("10 0 0\n8 3 0").cpc?.toString()).toBe("6")
  expect(result("10 0 0\n8 3 0").rate?.toString()).toBe("0")
  expect(result("10 0 0\n8 3 0").cpa).toBeNull()
  expect(result("10 2\n5 1").cpc?.toString()).toBe("5")
})
test("parses localized amounts and fractional attribution", () => {
  for (const [lang, input] of Object.entries({
    fr: "2,5 1 1,25",
    ar: "٢٫٥ ١ ١٫٢٥",
    th: "๒.๕ ๑ ๑.๒๕",
    ja: "２．５ １ １．２５",
  })) {
    const r = result(input, lang)
    expect(r.rate?.toString()).toBe("1.25")
    expect(r.cpa?.toString()).toBe("2")
  }
})
test("limits pasted data without dropping precision or malformed rows", () => {
  expect(
    result("999999999999.999999 1 1\r\n".repeat(1000)).spend.toString()
  ).toBe("999999999999999.999")
  for (const v of ["1 1\n".repeat(1001), " ".repeat(100001)])
    expect(calculate(v, "en")).toEqual({ kind: "limit" })
  for (const v of [
    "1",
    "1 2 3 4",
    "2.2 2",
    "1.2 1.2 1",
    "1 -2 3",
    "1 2 -3",
    "1 2 0.0000001",
    "2\t3\t",
    "\t3\t2",
    "1,000 2 3",
    "1e2 3 4",
    "1234567890123 1 1",
  ]) {
    expect(calculate("1 2 3\n\n" + v, "en")).toMatchObject({ line: 3 })
  }
})
const button = (name: string) => screen.getByRole("button", { name })
test("copies weighted campaign results and resets the input", async () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Calculator lang="en" messages={m} />)
  fireEvent.click(button(m.example))
  expect(screen.getByText("22.50")).toBeTruthy()
  fireEvent.click(button(m.copy))
  expect(await screen.findByRole("button", { name: m.copied })).toBeTruthy()
  expect(writeText).toHaveBeenCalledWith(
    "Row\tAd spend\tClicks\tConversions\tCPC\tCPA\tConversion rate\n1\t120.00\t240\t8\t0.50\t15.00\t3.33333%\n2\t60.00\t60\t0\t1.00\t—\t0%\nTotal\t180.00\t300\t8\t0.60\t22.50\t2.66667%"
  )
  fireEvent.click(button(m.clear))
  expect(screen.queryByRole("table")).toBeNull()
  expect(screen.getByRole("textbox")).toBe(document.activeElement)
  fireEvent.change(screen.getByRole("textbox"), {
    target: { value: "0.000001 100000000000" },
  })
  expect(screen.getByText("0.00000000000000001")).toBeTruthy()
  fireEvent.click(button(m.copy))
  expect(writeText).toHaveBeenLastCalledWith(expect.stringContaining("—\t—"))
})
test("preserves large costs in both the summary and clipboard", () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Calculator lang="en" messages={m} />)
  fireEvent.change(screen.getByRole("textbox"), {
    target: { value: "1234567.89 1 1" },
  })
  expect(screen.getAllByText("1,234,567.89")).toHaveLength(3)
  fireEvent.click(button(m.copy))
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("1,234,567.89\t1,234,567.89\t100%")
  )
})
test("removes stale totals and reports the original line", () => {
  render(<Calculator lang="en" messages={m} />)
  const input = screen.getByRole("textbox")
  fireEvent.paste(input)
  const fill = (value: string) => fireEvent.change(input, { target: { value } })
  fill("1 1 1")
  fill("1 1 1\n1 1")
  fireEvent.blur(input)
  expect(screen.getByText(m.invalid.replace("{line}", "2"))).toBeTruthy()
  expect(button(m.copy)).toHaveProperty("disabled", true)
  fill("1 1\n".repeat(1001))
  expect(screen.getByText(m.limit)).toBeTruthy()
})
