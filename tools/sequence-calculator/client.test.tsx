import { cleanup, render, screen, fireEvent } from "@testing-library/react"
import { afterEach, test, expect, vi } from "vitest"
import { calculate, count, parse } from "./core/sequence"
import Tool from "./client"
import m from "./messages/en.json"
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
function value(s: string) {
  const x = parse(s, "en")
  if (!x || x === "invalid") throw Error(s)
  return x
}
const run = (a: string, b: string, n: number, geo = true) =>
  calculate(value(a), value(b), n, geo)
test("calculates signed arithmetic differences and finite sums", () => {
  expect(run("3", "2", 10, false)).toMatchObject({
    term: "21",
    sum: "120",
    termFormula: "3 + 9 × 2",
  })
  expect(run("1", "-1/3", 4, false)).toMatchObject({
    preview: "1, 2/3, 1/3, 0",
    sum: "2",
  })
  expect(run("-1", "0", 1000, false)?.sum).toBe("-1000")
})
test("uses exact geometric fractions and signed ratios", () => {
  expect(run("3", "2", 10)).toMatchObject({ term: "1536", sum: "3069" })
  expect(run("8", "1/2", 4)).toMatchObject({ preview: "8, 4, 2, 1", sum: "15" })
  expect(run("1", "-1/2", 4)).toMatchObject({
    term: "-1/8",
    sum: "5/8",
    termFormula: "1 × (-1/2)^3",
  })
  expect(run("1", "-1", 1000)?.sum).toBe("0")
})
test("handles the first term and constant or zero sequences without undefined powers", () => {
  expect(run("2", "0", 1)).toMatchObject({
    term: "2",
    sum: "2",
    termFormula: "a₁ = 2",
  })
  expect(run("2", "0", 5)).toMatchObject({ term: "0", sum: "2" })
  expect(run("3", "2/2", 10)).toMatchObject({ term: "3", sum: "30" })
  expect(run("0", "9999999", 1000)?.sum).toBe("0")
  expect(run("2", "9999999", 1000)).toBeNull()
})
test("validates localized numbers and term counts", () => {
  expect(parse("0,2", "de")).toEqual(value("1/5"))
  expect(parse("1".repeat(21), "en")).toBe("invalid")
  expect(count("١٢", "ar")).toBe(12)
  for (const k of ["0", "-1", "1001", "1.5", "1/0", "4/2"])
    expect(count(k, "en")).toBe("invalid")
})
test("switches modes, copies, recovers from invalid inputs and restores an example", () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Tool lang="en" messages={m} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const fill = (i: number, v: string) =>
    fireEvent.change(screen.getAllByRole("textbox")[i]!, {
      target: { value: v },
    })
  expect(screen.getByText("120")).toBeTruthy()
  click(m.geometric)
  expect(screen.getByText("3069")).toBeTruthy()
  click(m.copy)
  expect(writeText).toHaveBeenCalledWith(expect.stringContaining("S(n) = 3069"))
  fill(1, "999999")
  fill(2, "1000")
  expect(screen.getByRole("alert").textContent).toBe(m.large)
  fill(2, "0")
  expect(screen.getByRole("alert").textContent).toBe(m.range)
  fill(2, "10")
  fill(1, "1/0")
  expect(screen.getByRole("alert").textContent).toBe(m.invalid)
  fill(0, "invalid")
  fill(1, "")
  expect(screen.queryByText("3069")).toBeNull()
  click(m.clear)
  expect(document.activeElement).toBe(screen.getAllByRole("textbox")[0])
  expect(screen.getByText(m.empty)).toBeTruthy()
  click(m.example)
  click(m.arithmetic)
  expect(screen.getByText("120")).toBeTruthy()
})

test("isolates signed previews in RTL copies and describes concurrent errors separately", () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Tool lang="ar" messages={m} />)
  fireEvent.click(screen.getByText(m.geometric))
  const inputs = screen.getAllByRole("textbox")
  function edit(i: number, value: string) {
    fireEvent.change(inputs[i]!, { target: { value } })
  }
  edit(0, "1")
  edit(1, "-1/2")
  edit(2, "4")
  fireEvent.click(screen.getByText(m.copy))
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("\u20661, -1/2, 1/4, -1/8\u2069")
  )
  edit(0, "1/0")
  edit(2, "0")
  const description = (i: number) =>
    document.getElementById(inputs[i]!.getAttribute("aria-describedby")!)
      ?.textContent
  expect(description(0)).toBe(m.invalid)
  expect(description(2)).toBe(m.range)
})
test("previews twelve terms while the sum uses the requested count", () => {
  const twelve = run("1", "1", 12, false)!
  expect(twelve.preview).toBe("1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12")
  expect(run("1", "1", 13, false)).toMatchObject({
    preview: twelve.preview + ", …",
    term: "13",
    sum: "91",
  })
})
