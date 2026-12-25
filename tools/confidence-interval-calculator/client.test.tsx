import { cleanup, render, screen, fireEvent } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import {
  calculate,
  examples,
  meanInterval,
  wilsonInterval,
} from "./core/interval"
import Tool from "./client"
import m from "./messages/en.json"
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
test("matches the NIST ZARR13 example and the one-degree-of-freedom t quantile", () => {
  const { lower, upper } = meanInterval(195, 9.26146, 0.022789, 95)
  expect(lower).toBeCloseTo(9.258242, 5)
  expect(upper).toBeCloseTo(9.264679, 5)
  expect(meanInterval(2, 0, 1, 99).criticalT).toBeCloseTo(63.656741, 6)
})
test("Wilson bounds remain informative even when all trials agree", () => {
  const zero = wilsonInterval(10, 0, 95)
  expect(zero.lower).toBe(0)
  expect(zero.upper).toBeCloseTo(0.2775328, 7)
  const all = wilsonInterval(10, 10, 95)
  expect(all.upper).toBe(1)
  expect(all.lower).toBeCloseTo(1 - zero.upper, 12)
  const near = calculate(
    "proportion",
    { n: "1000000000", successes: "999999999" },
    99,
    "en"
  ).result
  const tight = calculate(
    "proportion",
    { n: "1000000000", successes: "999899025" },
    90,
    "en"
  ).result
  expect(tight?.lower).toMatch(/^99\.989850/)
  expect(tight?.observed).toBe("99.9899025%")
  expect(near?.upper).not.toBe("100%")
  expect(near?.lower).not.toBe(near?.upper)
})
test("reads localized summaries and reports invalid data at its source", () => {
  const mean = (average: string, sd: string, n = "25") =>
    calculate("mean", { average, sd, n }, 95, "de")
  expect(mean("−2,5", "5")).toEqual(mean("-2,5", "5"))
  expect(mean("－２,５", "５", "๒๕").result?.upper).toBe("-0,436101")
  expect(mean("0", "0,0000001").result?.upper).toContain("E-")
  expect(mean("5000000", "1").result?.upper).toBe("5.000.000,41278")
  expect(mean("1000000000000000000", "1").errors.average).toBe("range")
  expect(mean("1e99", "2").errors.average).toBe("number")
  expect(mean("a", "0", "1").errors).toEqual({
    average: "number",
    sd: "positive",
    n: "meanSize",
  })
  expect(
    calculate("proportion", { n: "", successes: "1.2" }, 90, "en").errors
  ).toEqual({ successes: "count" })
  expect(
    calculate("proportion", { n: "1000000001", successes: "-1" }, 90, "en")
      .errors
  ).toEqual({ n: "propSize", successes: "count" })
  expect(calculate("mean", examples.mean, 95, "en").result).toMatchObject({
    lower: "37.9361",
    upper: "42.0639",
  })
})
test("retains separate samples while changing the common confidence level", () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Tool lang="en" messages={m} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const change = (name: string, value: string) =>
    fireEvent.change(screen.getByLabelText(name), { target: { value } })
  change(m.average, "41")
  click(m.proportion)
  screen.getByText("50.2003%")
  screen.getByText("69.0599%")
  change(m.successes, "101")
  expect(screen.getByRole("alert").textContent).toBe(m.count)
  expect(screen.queryByRole("status")).toBeNull()
  click(m.clear)
  screen.getByText(m.empty)
  click(m.example)
  click("90%")
  click(m.copy)
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("Sample proportion · 60%")
  )
  click(m.mean)
  screen.getByDisplayValue("41")
  screen.getByText("Confidence interval · 90%")
  click(m.clear)
  click(m.example)
  screen.getByDisplayValue("40")
})
test("isolates copied numeric values in RTL languages", () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Tool lang="ar" messages={m} />)
  fireEvent.click(screen.getByRole("button", { name: m.copy }))
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("\u206695%\u2069")
  )
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("\u206625\u2069")
  )
})
