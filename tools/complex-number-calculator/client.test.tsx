import { cleanup, render, screen, fireEvent } from "@testing-library/react"
import { afterEach, test, expect, vi } from "vitest"
import { part, calculate, type Operation } from "./core/complex"
import Tool from "./client"
import m from "./messages/en.json"
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
function run(op: Operation, values = ["3", "4", "1", "-2"], lang = "en") {
  const r = calculate(
    values.map((v) => part(v, lang)),
    op,
    lang
  )
  if (!r || r === "zero") throw Error("Missing result")
  return r
}
test("computes all four operations and their conjugates", () => {
  expect(run("add").answer).toBe("4 + 2i")
  expect(run("subtract").answer).toBe("2 + 6i")
  expect(run("multiply")).toMatchObject({
    answer: "11 − 2i",
    conjugate: "11 + 2i",
  })
  expect(run("divide")).toMatchObject({
    answer: "-1 + 2i",
    conjugate: "-1 − 2i",
  })
  expect(run("divide", ["1", "0", "1", "1"]).answer).toBe("1/2 − (1/2)i")
  expect(run("single", ["0,5", "-2/4"], "de").answer).toBe("1/2 − (1/2)i")
})
test("keeps exact cancellation and small scientific notation", () => {
  const n = "9999999999999999999"
  expect(run("multiply", [n, n, n, n]).answer).toBe(
    "199999999999999999960000000000000000002i"
  )
  expect(run("single", ["1/1000000000", "0"]).magnitude).toBe("1E-9")
  expect(run("single", [n, "0"]).magnitude).toBe("1E19")
})
test("shows the principal argument on axes and in each quadrant", () => {
  expect(run("single", ["3", "4"])).toMatchObject({
    polar: "5 ∠ 53.13010235°",
    magnitude: "5",
  })
  expect(run("single", ["-1", "0"]).angle).toContain("180°")
  expect(run("single", ["0", "-1"])).toMatchObject({
    answer: "−i",
    conjugate: "i",
    angle: "-90° · -1.570796327 rad",
  })
  expect(run("single", ["-1", "-1"]).angle).toContain("-135°")
  expect(run("single", ["-1", "1"]).angle).toContain("135°")
  expect(run("single", ["0", "0"])).toMatchObject({
    answer: "0",
    angle: null,
    polar: null,
  })
})
test("rejects incomplete or invalid inputs", () => {
  const one = part("1", "en")
  expect(calculate([], "single", "en")).toBeNull()
  expect(calculate([one, one], "add", "en")).toBeNull()
  expect(part("1".repeat(21), "en")).toBe("invalid")
  expect(part("1/0", "en")).toBe("invalid")
  expect(calculate([null, "invalid"], "single", "en")).toBeNull()
})
test("swaps, hides the unused number, handles zero divisors, clears and copies", () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Tool lang="en" messages={m} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const change = (el: HTMLElement, value: string) =>
    fireEvent.change(el, { target: { value } })
  const fill = (i: number, value: string) =>
    change(screen.getAllByRole("textbox")[i]!, value)
  const op = (v: string) => change(screen.getByRole("combobox"), v)
  op("divide")
  click(m.swap)
  expect(screen.getByLabelText(m.result).textContent).toBe("-1/5 − (2/5)i")
  click(m.swap)
  fill(2, "0")
  fill(3, "0")
  expect(screen.getByRole("alert").textContent).toBe(m.zero)
  fill(3, "1/0")
  expect(screen.getByRole("alert").textContent).toBe(m.invalid)
  op("single")
  click(m.copy)
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("5 ∠ 53.13010235°")
  )
  click(m.clear)
  expect(document.activeElement).toBe(screen.getAllByRole("textbox")[0])
  expect(screen.getByText(m.empty)).toBeTruthy()
  click(m.example)
  expect(screen.getByText("3 + 4i")).toBeTruthy()
  op("divide")
  expect(screen.getByRole("alert").textContent).toBe(m.invalid)
  expect(screen.getByDisplayValue("1/0")).toBeTruthy()
})
test("isolates exact RTL output and omits polar notation at zero", () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Tool lang="he" messages={m} />)
  for (const box of screen.getAllByRole("textbox"))
    fireEvent.change(box, { target: { value: "0" } })
  expect(screen.getByText(m.undefined)).toBeTruthy()
  fireEvent.click(screen.getByText(m.copy))
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("\u20660\u2069")
  )
  expect(writeText).toHaveBeenCalledWith(expect.not.stringContaining(m.polar))
})
