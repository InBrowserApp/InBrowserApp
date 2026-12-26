import { expect, test } from "vitest"
import { render, screen, fireEvent } from "@testing-library/react"
import { measurements, calculate, format } from "./core/mat"
import Client from "./client"
import m from "./messages/en.json"
test("distinguishes a blocked opening, overhang and missing borders", () => {
  const v = measurements(true, "en")
  const problem = () => calculate(v, "cm", "en").problem
  v.printW.text = "31"
  expect(problem()).toBe("fit")
  v.printW.text = "30"
  v.overlap.text = "15"
  expect(problem()).toBe("covered")
  v.overlap.text = "0"
  expect(problem()).toBe("border")
  v.printW.text = "20"
  v.extra.text = "10"
  expect(problem()).toBe("offset")
  v.overlap.text = "0.3"
  expect(problem()).toBeUndefined()
  v.extra.text = "10.0000001"
  expect(problem()).toBe("offset")
})
test("converts mixed sources without mutating input or rounding before subtraction", () => {
  const v = measurements(true, "fr")
  v.boardW = { text: "10", unit: "in" }
  v.overlap.text = "０，３"
  v.extra.text = "2"
  const { result, display } = calculate(v, "cm", "fr")
  expect(display.boardW).toBe("25,4")
  expect(result?.sides.toString()).toBe("3")
  expect(result?.top.toString()).toBe("4.3")
  expect(result?.bottom.toString()).toBe("6.3")
  expect(v.boardW.text).toBe("10")
  v.overlap.text = "0,0000001"
  v.printW = v.boardW
  expect(format(calculate(v, "in", "fr").result!.sides, "en")).not.toBe("0")
  v.overlap.text = "1e42"
  expect(calculate(v, "in", "fr").errors.overlap).toBe("negative")
  for (const lang of ["ar", "th"])
    expect(
      calculate(measurements(true, lang), "cm", lang).result?.width.toString()
    ).toBe("19.4")
})
test("updates the layout and recovers from invalid or empty values", () => {
  render(<Client lang="en" messages={m} />)
  const inputs = screen.getAllByRole("textbox")
  const fill = (i: number, value: string) =>
    fireEvent.change(inputs[i]!, { target: { value } })
  expect(screen.getByText("19.4 × 29.4 cm")).toBeTruthy()
  fireEvent.focus(inputs[0]!)
  fill(5, "2")
  expect(screen.getByText("6.3 cm")).toBeTruthy()
  fill(0, "0")
  expect(screen.getByText(m.positive)).toBeTruthy()
  fill(0, "10")
  expect(screen.getByText(m.fit)).toBeTruthy()
  fill(0, "30")
  fireEvent.change(screen.getByRole("combobox"), { target: { value: "in" } })
  expect(screen.getByText("7.6378 × 11.5748 in")).toBeTruthy()
  fill(0, "10")
  fireEvent.change(screen.getByRole("combobox"), { target: { value: "cm" } })
  expect((inputs[0] as HTMLInputElement).value).toBe("25.4")
  expect((inputs[1] as HTMLInputElement).value).toBe("40")
  expect(screen.getByText("3 cm")).toBeTruthy()
  expect(screen.getByText("6.3 cm")).toBeTruthy()
  fireEvent.click(screen.getByText(m.clear))
  expect(screen.getByText(m.missing)).toBeTruthy()
  fireEvent.click(screen.getByText(m.example))
  expect(screen.getByText("19.4 × 29.4 cm")).toBeTruthy()
})
