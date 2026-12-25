import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"
import Calculator from "./client"
import { calculate, type Dimension } from "./size"
import m from "./messages/en.json"
afterEach(cleanup)
function convert(
  unit: Dimension["unit"],
  width: string,
  height: string,
  ppi = "300",
  lang = "en"
) {
  return calculate(
    { width: { text: width, unit }, height: { text: height, unit } },
    ppi,
    lang
  )
}
test("converts pixels into three physical sizes", () => {
  expect(convert("px", "3000", "2400").sizes).toEqual([
    "10 × 8 in",
    "25.4 × 20.32 cm",
    "254 × 203.2 mm",
  ])
  expect(convert("px", "3000", "2400", "150").sizes?.[0]).toBe("20 × 16 in")
})
test("distinguishes the A4 minimum from standard rounded dimensions", () => {
  expect(convert("mm", "210", "297")).toMatchObject({
    minimum: "2481 × 3508 px",
    nearest: "2480 × 3508 px",
  })
})
test("honors exact thresholds across units and localized decimals", () => {
  for (const result of [
    convert("in", "10", "8"),
    convert("cm", "25,4", "20,32", "300", "de"),
    convert("mm", "254", "203.2"),
  ]) {
    expect(result.minimum).toBe("3000 × 2400 px")
    expect(result.nearest).toBeUndefined()
  }
  expect(convert("in", "10.000000001", "8").minimum).toBe("3001 × 2400 px")
})
test("rejects partial pixels, negative lengths and invalid resolution", () => {
  expect(convert("px", "0.1", "-2", "0").errors).toEqual({
    width: true,
    height: true,
    resolution: true,
  })
  expect(convert("mm", "1e9", "1234567890123", "").errors).toEqual({
    width: true,
    height: true,
    resolution: false,
  })
  expect(convert("px", "1", "2", "").sizes).toBeUndefined()
})
test("preserves the original measurement across conversions and edits on one axis", () => {
  render(<Calculator messages={m} lang="en" />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  click(m.fromSize)
  click("in")
  expect(screen.getByText("2481 × 3508 px")).toBeTruthy()
  fireEvent.change(screen.getAllByRole("textbox")[0]!, {
    target: { value: "5" },
  })
  click("mm")
  expect(screen.getByText("1500 × 3508 px")).toBeTruthy()
  click(m.swap)
  expect(screen.getByText("3508 × 1500 px")).toBeTruthy()
  click("US Letter")
  expect(screen.getByText("2550 × 3300 px")).toBeTruthy()
  click(m.fromPixels)
  expect(screen.getByText("10 × 8 in")).toBeTruthy()
})
test("removes stale results and recovers with a resolution preset", () => {
  render(<Calculator messages={m} lang="en" />)
  fireEvent.change(screen.getByLabelText(m.resolution), {
    target: { value: "0" },
  })
  expect(screen.getByRole("alert").textContent).toBe(m.positive)
  expect(screen.queryByText(m.copy)).toBeNull()
  fireEvent.click(screen.getByText("600 PPI"))
  expect(screen.getByText("5 × 4 in")).toBeTruthy()
})
