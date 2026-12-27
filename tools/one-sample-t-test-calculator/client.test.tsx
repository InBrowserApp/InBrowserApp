import { afterEach, expect, it } from "vitest"
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import Tool from "./client"
import m from "./messages/en.json"
import {
  calculate,
  observations,
  examples,
  formatResult,
} from "./core/test-mean"
afterEach(cleanup)
const example = { ...examples.raw, data: observations(examples.raw.data, "en") }

it("matches SciPy for observations, summaries and all three alternatives", () => {
  for (const alternative of ["two", "less", "greater"] as const) {
    const a = calculate(example, alternative, "en").result!
    expect(a).toEqual(calculate(examples.summary, alternative, "en").result)
    expect(a).toMatchObject({ n: 8, df: 7, mean: 32, sd: 2, difference: 2 })
    expect(a.t).toBeCloseTo(Math.sqrt(8), 12)
    expect(a.p).toBeCloseTo(
      {
        two: 0.025463561683239266,
        less: 0.9872682191583804,
        greater: 0.012731780841619633,
      }[alternative],
      12
    )
    expect(a.low).toBeCloseTo(30.32795815674058, 10)
    expect(a.high).toBeCloseTo(33.67204184325942, 10)
  }
})
it("handles local decimals, signs and native numerals", () => {
  const valid = (data: string, target: string, lang: string) =>
    calculate({ data: observations(data, lang), target }, "two", lang).result!
  const a = valid("−1,5; 1,5", "0", "de")
  expect(a.p).toBe(1)
  expect(formatResult(a, "de").p).toBe("1")
  expect(valid("-١٫٥؛١٫٥", "٠", "ar")).toEqual(a)
  expect(valid("－１．５　１．５", "０", "ja")).toEqual(a)
  expect(valid("1\n2\r\n3", "2", "en").sd).toBe(1)
})
it("rejects grouped numbers instead of silently splitting an observation", () => {
  for (const separator of ["\u202f", "\u00a0"]) {
    expect(
      observations("1" + separator + "234,5\n1" + separator + "235,5", "fr")
    ).toEqual({ error: "invalid", row: 1 })
  }
})
it("preserves the sign of a comparison at decimal rounding ties", () => {
  const args = { n: "10", mean: "1.000025", sd: "1", target: "1.000027" }
  const r = calculate(args, "two", "en").result!
  expect(formatResult(r, "en").mean).toBe(args.mean)
  expect(r.difference).toBeLessThan(0)
})
it("validates sizes, decimal fields, constants and the row of a bad value", () => {
  const raw = (data: string) =>
    calculate({ data: observations(data, "en"), target: "0" }, "two", "en")
  expect(raw(" \n").errors).toEqual({})
  expect(raw("1").errors.data).toBe("few")
  expect(raw("0.3 0.30").errors.data).toBe("constant")
  expect(raw("1 2\n\n3e1")).toMatchObject({
    errors: { data: "invalid" },
    row: 3,
  })
  expect(raw("1".repeat(33)).errors.data).toBe("invalid")
  expect(raw("1 ".repeat(10001)).errors.data).toBe("limit")
  expect(raw(" ".repeat(256001)).errors.data).toBe("limit")
  expect(
    calculate(
      { n: "1", mean: "3e3", sd: "0", target: "9".repeat(33) },
      "two",
      "en"
    ).errors
  ).toEqual({
    n: "sizeError",
    mean: "numberError",
    sd: "sdError",
    target: "numberError",
  })
  for (const n of ["1.5", "1000001", "x"])
    expect(
      calculate({ ...examples.summary, n, sd: "x" }, "two", "en").errors
    ).toMatchObject({ n: "sizeError", sd: "sdError" })
  expect(raw("10000000000000000 10000000000000001").precision).toBe(true)
})
it("keeps tail bounds and the side of the target clear after rounding", () => {
  const args = {
    ...examples.summary,
    n: "100",
    mean: "10",
    target: "-1000000000000",
  }
  const r = calculate(args, "greater", "en").result!
  expect(formatResult(r, "en").p).toBe("< 1E-12")
  expect(formatResult(calculate(args, "less", "en").result!, "en").p).toBe(
    "> 0.999999999999"
  )
  expect(formatResult({ ...r, p: 0.050000001 }, "en").p).toBe("0.050000001")
  expect(formatResult({ ...r, p: 0.999999987 }, "en").p).toBe("0.999999987")
  const near = calculate(
    { ...example, target: "30.32797" },
    "two",
    "en"
  ).result!
  expect(formatResult(near, "en").interval).toMatch(/^\[30\.327958/)
})
it("switches tails, preserves drafts and lets users recover from errors", () => {
  render(<Tool lang="en" messages={m} />)
  const click = (label: string) =>
    fireEvent.click(screen.getByRole("button", { name: label }))
  const fill = (label: string, value: string) =>
    fireEvent.change(screen.getByLabelText(label), { target: { value } })
  screen.getByText(m.empty)
  click(m.example)
  screen.getByText("0.0254636")
  fireEvent.click(screen.getByLabelText(m.greater))
  screen.getByText("0.0127318")
  click(m.summary)
  click(m.example)
  screen.getByText("0.0127318")
  fill(m.sd, "0")
  screen.getByText(m.sdError)
  expect(screen.queryByText("0.0127318")).toBeNull()
  click(m.clear)
  expect(document.activeElement).toBe(screen.getByLabelText(m.n))
  click(m.raw)
  fill(m.data, "29\nwrong")
  screen.getByText(m.invalid.replace("{row}", "2"))
  fill(m.data, "10000000000000000 10000000000000001")
  screen.getByText(m.precision)
  click(m.clear)
  expect(document.activeElement).toBe(screen.getByLabelText(m.data))
  screen.getByText(m.empty)
})
it("renders right-to-left results with isolated numbers", () => {
  render(<Tool lang="ar" messages={m} />)
  fireEvent.click(screen.getByText(m.example))
  expect(
    screen.getByText(m.p).nextElementSibling?.querySelector("bdi")?.dir
  ).toBe("ltr")
})
