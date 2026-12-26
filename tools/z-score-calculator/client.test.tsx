import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"
import Client from "./client"
import { calculate, display, rank, editable } from "./core/score"
import m from "./messages/en.json"

afterEach(cleanup)
const inputs = { raw: "85", mean: "70", sd: "10", z: "1.5", percentile: "95" }
test("standardizes observations without binary subtraction artifacts", () => {
  const result = calculate("raw", inputs, "en").result!
  expect(result.z.toNumber()).toBe(1.5)
  expect(result.percentile.toNumber()).toBeCloseTo(93.3192798731142, 11)
  const r = calculate(
    "raw",
    { ...inputs, mean: "0,2", sd: "0,1", raw: "0,3" },
    "de"
  ).result!
  expect(r.z.toNumber()).toBe(1)
  expect(display(r.raw, "de")).toBe("0,3")
  expect(
    calculate(
      "raw",
      { ...inputs, raw: "70" },
      "en"
    ).result!.percentile.toNumber()
  ).toBe(50)
})
test("inverts both tails of the normal model and handles the median", () => {
  for (const [percentile, z] of [
    ["95", 1.64485362695147],
    ["50", 0],
    ["2.5", -1.95996398454005],
    ["99.999999999999999", 8.493793224109599],
  ] as const) {
    const r = calculate("percentile", { ...inputs, percentile }, "en").result!
    expect(r.z.toNumber()).toBeCloseTo(z, 10)
    expect(r.raw.toNumber()).toBeCloseTo(70 + 10 * z, 9)
  }
})
test("does not report absolute certainty after tail rounding", () => {
  for (const [z, expected] of [
    ["−10", "< 0.000001%"],
    ["10", "> 99.999999%"],
    ["0", "50%"],
  ] as const) {
    const r = calculate("z", { ...inputs, z }, "en").result!
    expect(rank(r.percentile, "en")).toBe(expected)
  }
  const r = calculate("z", { ...inputs, z: "1e-8", mean: "0" }, "en").result!
  expect(display(r.z, "en")).toBe("1E-8")
  expect(editable(r, "z", "de")).toBe("1e-8")
  expect(
    display(calculate("raw", { ...inputs, raw: "70" }, "en").result!.z, "en")
  ).toBe("0")
  expect(
    display(
      calculate("raw", { ...inputs, raw: "1e15" }, "en").result!.raw,
      "en"
    )
  ).toBe("1E15")
})
test("rejects invalid domains and distinguishes an empty field", () => {
  for (const [field, text, error] of [
    ["raw", "", undefined],
    ["raw", "3,000", "invalid"],
    ["sd", "0", "positive"],
    ["sd", "-1", "positive"],
    ["raw", "1e101", "range"],
    ["mean", "1e-101", "range"],
    ["percentile", "0", "percentError"],
    ["percentile", "100", "percentError"],
  ] as const) {
    const answer = calculate(
      field === "percentile" ? field : "raw",
      { ...inputs, [field]: text },
      "en"
    )
    expect(answer.result).toBeNull()
    expect(answer.errors[field]).toBe(error)
  }
})
test("prefills equivalent scores, respects edits, clears and restores the example", () => {
  render(<Client lang="en" messages={m} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const field = () => screen.getAllByRole("textbox")[0] as HTMLInputElement
  const enter = (value: string) =>
    fireEvent.change(field(), { target: { value } })
  click(m.z)
  expect(field().value).toBe("1.5")
  enter("0")
  click(m.percentile)
  expect(field().value).toBe("50")
  click(m.raw)
  expect(field().value).toBe("70")
  click(m.z)
  enter("-10")
  screen.getByText("< 0.000001%")
  enter("1e15")
  click(m.raw)
  click(m.z)
  enter("8")
  click(m.percentile)
  expect(field().value).toMatch(/^99\.9999999999999/)
  screen.getByText("150")
  click(m.z)
  enter("-22")
  click(m.percentile)
  expect(field().value).toBe("")
  enter("100")
  screen.getByRole("alert")
  expect(screen.queryByRole("img")).toBeNull()
  click(m.clear)
  click(m.example)
  expect(document.activeElement).toBe(field())
  expect(field().value).toBe("85")
  screen.getByRole("img", { name: m.curve })
})

test("keeps small score differences and localized prefills", () => {
  render(<Client lang="de" messages={m} />)
  const fields = screen.getAllByRole("textbox")
  for (const [i, value] of ["10000000001", "10000000000", "1"].entries())
    fireEvent.change(fields[i]!, { target: { value } })
  screen.getByText("10000000001")
  screen.getByText("1", { selector: "dd" })
  fireEvent.click(screen.getByRole("button", { name: m.percentile }))
  expect((screen.getAllByRole("textbox")[0] as HTMLInputElement).value).toMatch(
    /^84,13/
  )
})

test("prefills only editable and recoverable values", () => {
  const third = calculate(
    "raw",
    { ...inputs, raw: "71", sd: "3" },
    "en"
  ).result!
  expect(editable(third, "z", "en")).toBe("0.333333333333333")
  const tiny = calculate(
    "z",
    { ...inputs, z: "1e-17", mean: "0", sd: "1e18" },
    "en"
  ).result!
  expect(editable(tiny, "percentile", "en")).toBe("")
  const long = calculate("z", { ...inputs, mean: "1e90" }, "en").result!
  expect(editable(long, "raw", "en")).toBe("")
  const edge = calculate("z", { ...inputs, z: "40" }, "en").result!
  expect(editable(edge, "percentile", "en")).toBe("")
  render(<Client lang="en" messages={m} />)
  fireEvent.click(screen.getByRole("button", { name: m.percentile }))
  fireEvent.change(screen.getAllByRole("textbox")[0]!, {
    target: { value: "99.999999999999999" },
  })
  screen.getByText("99.999999999999999%")
})

test("preserves differences around the median before scaling by a large deviation", () => {
  for (const [percentile, expected] of [
    ["50.000000000000001", 25.06628274631],
    ["49.999999999999999", -25.06628274631],
  ] as const) {
    const result = calculate(
      "percentile",
      { ...inputs, percentile, mean: "0", sd: "1e18" },
      "en"
    ).result!
    expect(result.raw.toNumber()).toBeCloseTo(expected, 11)
  }
})

test("retains a small score increment on a large mean across input modes", () => {
  const params = { ...inputs, mean: "1e60", z: "1", sd: "1" }
  const result = calculate("z", params, "en").result!
  const raw = editable(result, "raw", "en")
  expect(calculate("raw", { ...params, raw }, "en").result!.z.toNumber()).toBe(
    1
  )
})
