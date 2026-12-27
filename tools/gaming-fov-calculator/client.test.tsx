import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"
import GamingFovCalculator from "./client"
import { calculate, convertDistance, initial, degrees } from "./core/fov"
import m from "./messages/en.json"

afterEach(cleanup)

test("converts both axes, including ultrawide and portrait resolutions", () => {
  const r = calculate(initial, "horizontal", "cm", "en")
  expect(r.vertical).toBeCloseTo(58.71550709, 7)
  const inverse = calculate(
    { ...initial, angle: String(r.vertical) },
    "vertical",
    "cm",
    "en"
  )
  expect(inverse.horizontal).toBeCloseTo(90, 10)
  const wide = calculate(
    { ...initial, width: "3440", height: "1440" },
    "horizontal",
    "cm",
    "en"
  )
  expect(wide.vertical).toBeCloseTo(45.4288247, 7)
  const tall = calculate(
    { ...initial, width: "9", height: "16" },
    "vertical",
    "cm",
    "en"
  )
  expect(tall.horizontal).toBeCloseTo(r.vertical!, 10)
})
test("calculates centered flat panel angles and reads locale or game decimal points", () => {
  const r = calculate(initial, "monitor", "cm", "en")
  expect(r.vertical).toBeCloseTo(31.30407566, 7)
  expect(r.horizontal).toBeCloseTo(52.95628842, 7)
  expect(
    calculate(
      { ...initial, distance: String(60 / 2.54) },
      "monitor",
      "in",
      "en"
    ).horizontal
  ).toBeCloseTo(r.horizontal!, 9)
  for (const angle of ["90,5", "90.5"])
    expect(
      calculate({ ...initial, angle }, "horizontal", "cm", "de").horizontal
    ).toBeCloseTo(90.5)
  expect(convertDistance("25,4", "cm", "de")).toBe("10")
  expect(convertDistance("10", "in", "de")).toBe("25,4")
  expect(convertDistance("", "in", "de")).toBe("")
})
test("rejects impossible inputs and keeps nearly flat or very small angles distinct from the endpoints", () => {
  for (const angle of ["0", "180", "-1", "1e3", "bad", "9".repeat(25)]) {
    expect(
      calculate({ ...initial, angle }, "horizontal", "cm", "en").errors.angle
    ).toBe("angleError")
  }
  expect(
    calculate({ ...initial, width: "2.5", height: "0" }, "vertical", "cm", "en")
      .errors
  ).toEqual({ width: "ratioError", height: "ratioError" })
  expect(
    calculate(
      { ...initial, diagonal: "", distance: "-2" },
      "monitor",
      "cm",
      "en"
    ).errors
  ).toEqual({ distance: "lengthError" })
  expect(degrees(0.00001, "de")).toBe("< 0,01°")
  expect(degrees(179.999, "en")).toBe("> 179.99°")
})
test("switches source, presets and units without losing the original distance, then resets", () => {
  render(<GamingFovCalculator lang="en" messages={m} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const edit = (label: string, value: string) =>
    fireEvent.change(screen.getByLabelText(label), { target: { value } })
  expect(screen.getByText("58.72°")).toBeTruthy()
  edit(m.source, "monitor")
  expect(screen.getByText("52.96°")).toBeTruthy()
  edit(m.unit, "in")
  const distance = screen.getByLabelText(m.distance) as HTMLInputElement
  expect(Number(distance.value)).toBeCloseTo(60 / 2.54, 8)
  edit(m.unit, "cm")
  expect(distance.value).toBe("60")
  edit(m.distance, "0")
  expect(screen.getByRole("alert").textContent).toBe(m.lengthError)
  edit(m.unit, "in")
  edit(m.distance, "20")
  edit(m.unit, "cm")
  expect(distance.value).toBe("50.8")
  edit(m.source, "vertical")
  click("4:3")
  expect(screen.getByText("106.26°")).toBeTruthy()
  edit(m.width, "")
  expect(screen.getByText(m.empty)).toBeTruthy()
  click(m.reset)
  expect(screen.getByText("58.72°")).toBeTruthy()
})

test("keeps the entered axis unchanged at rounding boundaries when switching ratios", () => {
  for (const [width, height] of [
    ["16", "9"],
    ["21", "9"],
    ["4", "3"],
    ["1", "1"],
  ] as const) {
    const size = { ...initial, width, height }
    const h = calculate({ ...size, angle: "105.415" }, "horizontal", "cm", "en")
    const v = calculate({ ...size, angle: "96.815" }, "vertical", "cm", "en")
    expect(h.horizontal).toBe(105.415)
    expect(v.vertical).toBe(96.815)
    if (width === height) {
      expect(h.vertical).toBe(h.horizontal)
      expect(v.horizontal).toBe(v.vertical)
    }
  }
})
