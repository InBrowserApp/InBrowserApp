import { cleanup, render, screen, fireEvent } from "@testing-library/react"
import { afterEach, test, expect, vi } from "vitest"
import { component, solve } from "./core/vector"
import Tool from "./client"
import m from "./messages/en.json"
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
const run = (values: string[], lang = "en") =>
  solve(
    values.map((v) => component(v, lang)),
    lang
  )
test("keeps the determinant signed and distinguishes it from a vector", () => {
  expect(run(["3", "4", "-4", "3"])).toMatchObject({
    dot: "0",
    product: "25",
    angle: "90° · 1.570796327 rad",
    sum: "(-1, 7)",
    difference: "(7, 1)",
    lengthA: "5",
    lengthB: "5",
  })
  expect(run(["-4", "3", "3", "4"])?.product).toBe("-25")
  expect(run(["1", "2", "3", "4", "5", "6"])).toMatchObject({
    dot: "32",
    product: "(-3, 6, -3)",
  })
})
test("computes exact products with fractions and localized decimal inputs", () => {
  expect(run(["1/3", "0,5", "1/2", "-2/3"], "de")).toMatchObject({
    dot: "-1/6",
    product: "-17/36",
    sum: "(5/6, -1/6)",
  })
  expect(run(["١", "٢", "٣", "٤"], "ar")?.dot).toBe("11")
})
test("retains very small angles and handles parallel, opposite and zero vectors", () => {
  const n = "1000000000000000000000"
  const r = run([n, "1", n, "2"])!
  expect(r.product).toBe(n)
  expect(r.angle).toContain("1E-21 rad")
  expect(run(["1", "1", "2", "2"])?.angle).toBe("0° · 0 rad")
  expect(run(["1", "1", "-2", "-2"])?.angle).toContain("180°")
  expect(run(["0", "0", "1", "1"])?.angle).toBeNull()
  expect(run(["1", "1", "0", "0"])?.angle).toBeNull()
})
test("reports invalid or incomplete components without a partial result", () => {
  expect(component("1".repeat(41), "en")).toBe("invalid")
  expect(run(["1/0", "1", "0", "0"])).toBeNull()
  expect(run(["", "2", "1", "1"])).toBeNull()
})
test("switches dimensions, swaps vectors and copies a signed product", () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Tool lang="en" messages={m} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const edit = (name: string, value: string) =>
    fireEvent.change(screen.getByLabelText(name), { target: { value } })
  click("3D")
  edit("Az", "1")
  expect(screen.getByText("(-3, -4, 25)")).toBeTruthy()
  click(m.swap)
  click(m.copy)
  expect(writeText).toHaveBeenCalledWith(
    expect.stringMatching(
      /A = \(-4, 3, 0\), B = \(3, 4, 1\)[\s\S]*A × B = \(3, 4, -25\)/
    )
  )
  click("2D")
  edit("Bx", "1/0")
  expect(screen.getByRole("alert").textContent).toBe(m.invalid)
  click(m.clear)
  expect(screen.getByText(m.empty)).toBeTruthy()
  expect(document.activeElement).toBe(screen.getByLabelText("Ax"))
  click(m.example)
  expect(screen.getByText("25")).toBeTruthy()
})
test("keeps results for zero vectors and isolates math in RTL copies", () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Tool lang="he" messages={m} />)
  for (const input of screen.getAllByRole("textbox"))
    fireEvent.change(input, { target: { value: "0" } })
  expect(screen.getByRole("status").textContent).toBe(m.zero)
  fireEvent.click(screen.getByText(m.copy))
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("\u2066A · B = 0\u2069")
  )
})
