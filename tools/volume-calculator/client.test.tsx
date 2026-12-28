import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import Calculator from "./client"
import type { Dimensions } from "@workspace/solid-dimensions"
import { calculate } from "./core/volume"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
const data: Dimensions = {
  length: { text: "1", unit: "yd" },
  width: { text: "12", unit: "in" },
  height: { text: "1", unit: "ft" },
  diameter: { text: "10", unit: "cm" },
  radius: { text: "50", unit: "mm" },
  side: { text: "1", unit: "m" },
}
test("normalizes mixed lengths before applying each formula", () => {
  const h = 30.48
  for (const [shape, expected] of [
    ["box", 3 * h ** 3],
    ["cube", 100 ** 3],
    ["pyramid", (100 ** 2 * h) / 3],
    ["cylinder", Math.PI * 25 * h],
    ["cone", (Math.PI * 25 * h) / 3],
    ["sphere", (4 * Math.PI * 125) / 3],
  ] as const) {
    for (const round of ["radius", "diameter"] as const) {
      expect(
        calculate(shape, round, data, "en").volume!.toNumber()
      ).toBeCloseTo(expected, 8)
    }
  }
})
test("reads local decimals and rejects invalid lengths without stale results", () => {
  const cube = (text: string, lang = "en") =>
    calculate("cube", "radius", { ...data, side: { text, unit: "cm" } }, lang)
  expect(cube("2,5", "fr").volume?.toString()).toBe("15.625")
  expect(cube("٣", "ar").volume?.toString()).toBe("27")
  for (const value of ["x", "0", "-1", "1e2", "1,000", "2".repeat(25)]) {
    expect(cube(value).errors).toEqual(["side"])
    expect(cube(value).volume).toBeUndefined()
  }
  expect(cube(" ").errors).toEqual([])
})
test("switches shapes, changes units and clears invalid results before copying", async () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Calculator messages={m} lang="en" />)
  const edit = (name: string, value: string) =>
    fireEvent.change(screen.getByRole("combobox", { name }), {
      target: { value },
    })
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  expect(screen.getByText("24")).toBeTruthy()
  edit(m.height + " · " + m.unit, "mm")
  expect(screen.getByText("2.4")).toBeTruthy()
  click(m.copy)
  expect(await screen.findByText(m.copied)).toBeTruthy()
  expect(writeText).toHaveBeenCalledWith(expect.stringContaining("2.4 L"))
  edit(m.shape, "cylinder")
  expect(screen.getByText("r = d / 2")).toBeTruthy()
  click(m.radius)
  expect(screen.queryByText("r = d / 2")).toBeNull()
  fireEvent.change(screen.getAllByRole("textbox")[0]!, {
    target: { value: "0" },
  })
  expect(screen.getByRole("alert").textContent).toBe(m.invalid)
  expect(screen.queryAllByRole("definition")).toHaveLength(0)
  click(m.clear)
  expect(screen.getByRole("button", { name: m.copy })).toHaveProperty(
    "disabled",
    true
  )
  click(m.example)
  expect(screen.getByText("1570.79632679")).toBeTruthy()
  for (const shape of ["sphere", "cone", "cube", "pyramid"])
    edit(m.shape, shape)
  expect(screen.getByText("666.666666667")).toBeTruthy()
  edit(m.shape, "cube")
  fireEvent.change(screen.getByRole("textbox"), {
    target: { value: "0.00001" },
  })
  expect(screen.getByText("1E-15")).toBeTruthy()
})

test("keeps the same sphere when switching localized diameter and radius", () => {
  render(<Calculator messages={m} lang="de" />)
  fireEvent.change(screen.getByLabelText(m.shape), {
    target: { value: "sphere" },
  })
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const type = (value: string) =>
    fireEvent.change(screen.getByRole("textbox"), { target: { value } })
  const result = () => screen.getAllByRole("definition")[0]!.textContent
  click(m.clear)
  click(m.radius)
  expect(screen.getByRole("textbox")).toHaveProperty("value", "")
  click(m.diameter)
  fireEvent.change(screen.getByLabelText("Diameter · Unit"), {
    target: { value: "in" },
  })
  type("21,5")
  const volume = result()
  click(m.radius)
  click(m.radius)
  expect(screen.getByRole("textbox")).toHaveProperty("value", "10,75")
  expect(screen.getByLabelText("Radius · Unit")).toHaveProperty("value", "in")
  expect(result()).toBe(volume)
  type("17,25")
  click(m.diameter)
  expect(screen.getByRole("textbox")).toHaveProperty("value", "34,5")
  type("9".repeat(24))
  const large = result()
  click(m.radius)
  expect(result()).toBe(large)
  click(m.diameter)
  expect(screen.getByRole("textbox")).toHaveProperty("value", "9".repeat(24))
})
