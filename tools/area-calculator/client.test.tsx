import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import Calculator from "./client"
import { calculate, shapes, type Dimensions, type Shape } from "./core/area"
import m from "./messages/en.json"
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
const data: Dimensions = {
  length: { text: "1", unit: "mi" },
  width: { text: "1", unit: "km" },
  side: { text: "1", unit: "yd" },
  base: { text: "100", unit: "cm" },
  otherBase: { text: "3000", unit: "mm" },
  height: { text: "1", unit: "ft" },
  diameter: { text: "2", unit: "in" },
  horizontal: { text: "4", unit: "m" },
  vertical: { text: "200", unit: "cm" },
}
test("uses full axes, perpendicular heights and mixed measurements", () => {
  const areas = {
    rectangle: 1609344,
    square: 0.83612736,
    triangle: 0.1524,
    trapezoid: 0.6096,
    parallelogram: 0.3048,
    circle: Math.PI * 0.0254 ** 2,
    ellipse: 2 * Math.PI,
  }
  render(<Calculator messages={m} lang="en" />)
  for (const key of Object.keys(shapes) as Shape[]) {
    expect(calculate(key, data, "en").area?.toNumber()).toBeCloseTo(
      areas[key],
      12
    )
    fireEvent.change(screen.getByLabelText(m.shape), { target: { value: key } })
    expect(screen.getByText("A = " + shapes[key].formula)).toBeTruthy()
  }
})
test("validates only the visible dimensions and reads localized decimals", () => {
  const square = (text: string, lang = "en") =>
    calculate(
      "square",
      { ...data, side: { text, unit: "m" }, height: { text: "?", unit: "m" } },
      lang
    )
  expect(square("1,5", "de").area?.toString()).toBe("2.25")
  expect(square("٢", "ar").area?.toString()).toBe("4")
  for (const s of ["1e2", "-1", "0", "1,000", "abc", "2".repeat(25)]) {
    expect(square(s).errors).toEqual(["side"])
    expect(square(s).area).toBeUndefined()
  }
  expect(square(" ").errors).toEqual([])
})
test("copies current results and clears the active shape without discarding unrelated inputs", async () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Calculator messages={m} lang="en" />)
  const change = (el: HTMLElement, value: string) =>
    fireEvent.change(el, { target: { value } })
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const result = () => screen.getAllByRole("definition")[0]!.textContent
  expect(result()).toBe("14")
  change(screen.getByLabelText("Width · Unit"), "mm")
  expect(result()).toBe("1.4")
  click(m.copy)
  await screen.findByText(m.copied)
  expect(writeText).toHaveBeenCalledWith(expect.stringContaining("1.4 m²"))
  change(screen.getByLabelText(m.shape), "square")
  change(screen.getByRole("textbox"), "0")
  expect(screen.getByRole("alert").textContent).toBe(m.invalid)
  expect(screen.queryAllByRole("definition")).toHaveLength(0)
  expect(screen.queryByText(m.empty)).toBeNull()
  click(m.clear)
  expect(document.activeElement).toBe(screen.getByRole("textbox"))
  expect(screen.getByRole("button", { name: m.copy })).toHaveProperty(
    "disabled",
    true
  )
  click(m.example)
  expect(result()).toBe("9")
  change(screen.getByLabelText(m.shape), "rectangle")
  expect(result()).toBe("1.4")
})
