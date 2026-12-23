import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { calculate, example, type Data } from "./core/scale"
import Tool from "./client"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
function solve(data: Partial<Data>, lang = "en") {
  return calculate({ ...example, ...data }, lang).result
}
test("converts lengths across unlike units in both directions", () => {
  expect(
    solve({ drawing: "3,5", right: "50000", realUnit: "km" }, "de")?.value
  ).toBe("1,75 km")
  expect(solve({ mode: "drawing", real: "4" })?.value).toBe("8 cm")
  expect(
    solve({ left: "2", right: "1", drawing: "12", realUnit: "cm" })?.value
  ).toBe("6 cm")
  expect(
    solve({ mode: "drawing", real: "6", realUnit: "cm", left: "2", right: "1" })
      ?.value
  ).toBe("12 cm")
  expect(solve({ drawing: "1", drawingUnit: "mi", right: "1" })?.value).toBe(
    "1609.344 m"
  )
  expect(
    solve({ drawing: "1", left: "3", right: "1", realUnit: "cm" })?.exact
  ).toBe("1/3 cm")
  expect(solve({ drawing: "0.00000001", left: "3" })?.exact).toBe(
    "1/600000000 m"
  )
  expect(solve({ drawing: "1" + "0".repeat(14) })?.exact).toBe(
    "50000000000000 m"
  )
})
test("finds an exact reduced scale and rejects invalid terms", () => {
  expect(
    solve({
      mode: "scale",
      drawing: "1/4",
      drawingUnit: "in",
      real: "1",
      realUnit: "ft",
    })?.value
  ).toBe("1 : 48")
  expect(
    solve({ mode: "scale", drawing: "1 1/2", real: "1", realUnit: "cm" })?.value
  ).toBe("3 : 2")
  for (const left of ["0", "-2", "1/0", "1,000", "x", "1".repeat(65)])
    expect(calculate({ ...example, left }, "en").errors.left).toBe(true)
  expect(solve({ drawing: "" })).toBeNull()
})
const click = (name: string) =>
  fireEvent.click(screen.getByRole("button", { name }))
const edit = (name: string, value: string) =>
  fireEvent.change(screen.getByLabelText(name), { target: { value } })
test("uses presets, carries exact values, copies and clears", async () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Tool messages={m} lang="en" />)
  click(m.real)
  expect(screen.getByText("4 m")).toBeTruthy()
  click("1:50000")
  edit(m.drawing, "3.5")
  edit(m.realUnit, "km")
  expect(screen.getByText("1.75 km")).toBeTruthy()
  click(m.scale)
  expect(screen.getByText("1 : 50000")).toBeTruthy()
  click(m.copy)
  await waitFor(() =>
    expect(writeText).toHaveBeenCalledWith(expect.stringContaining("1 : 50000"))
  )
  click(m.drawing)
  expect(screen.getByText("3.5 cm")).toBeTruthy()
  edit(m.right, "3")
  expect(screen.getByText("175000/3 cm")).toBeTruthy()
  click(m.real)
  expect(screen.getByDisplayValue("175000/3")).toBeTruthy()
  edit(m.left, "\u202e１／２")
  expect(screen.getByText("175000/3 cm × 3 ÷ (1/2)")).toBeTruthy()
  edit(m.left, "0")
  expect(screen.getByRole("alert")).toBeTruthy()
  click(m.scale)
  click(m.clear)
  expect(screen.getByText(m.missing)).toBeTruthy()
  click(m.drawing)
  click(m.example)
  expect(screen.getByText("8 cm")).toBeTruthy()
  click(m.clear)
})

test("keeps generated values beyond the edit limit and displays extreme values exactly", () => {
  render(<Tool messages={m} lang="en" />)
  const drawing = "7".repeat(64)
  edit(m.drawing, drawing)
  edit(m.left, "3")
  edit(m.right, "50000")
  click(m.drawing)
  expect(screen.getByText(drawing + " cm")).toBeTruthy()
  click(m.real)
  expect(screen.getByDisplayValue(drawing)).toBeTruthy()
  const huge = "1" + "0".repeat(330)
  for (const input of [huge, "1/" + huge]) {
    expect(
      solve({
        drawing: input,
        carried: { drawing: input },
        drawingUnit: "m",
        right: "1",
      })?.value
    ).toBe(input + " m")
  }
})
