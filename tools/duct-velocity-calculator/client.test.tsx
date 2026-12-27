import { afterEach, expect, test } from "vitest"
import { cleanup, render, fireEvent, screen } from "@testing-library/react"
import Duct from "./client"
import m from "./messages/en.json"
import { calculate, defaults } from "./core/duct"

afterEach(cleanup)
const input = {
  flow: "900",
  width: "400",
  height: "250",
  speed: "2.5",
  diameter: "200",
}
test("uses the clear area and the appropriate flow and speed units", () => {
  expect(calculate("rect", "speed", input, defaults, "en").results?.[0]).toBe(
    "2.5 m/s"
  )
  const us = {
    ...defaults,
    width: "in",
    height: "in",
    flow: "CFM",
    speed: "ft/min",
  }
  const data = { ...input, flow: "600", width: "12", height: "8", speed: "900" }
  expect(calculate("rect", "speed", data, us, "en").results?.[0]).toBe(
    "900 ft/min"
  )
  expect(calculate("rect", "flow", data, us, "en").results?.[0]).toBe("600 CFM")
  expect(calculate("rect", "height", data, us, "en").results?.[0]).toBe("8 in")
  expect(
    calculate("round", "speed", { ...input, flow: "360" }, defaults, "en")
      .results?.[0]
  ).toBe("3.18309886 m/s")
  expect(
    calculate(
      "round",
      "diameter",
      { ...input, flow: "360", speed: "3.18309886184" },
      defaults,
      "en"
    ).results?.[0]
  ).toBe("200 mm")
})
test("accepts localized numbers and zero flow but rejects undefined or invalid sizes", () => {
  expect(
    calculate(
      "rect",
      "flow",
      { ...input, speed: "２，５", height: "๒๕๐" },
      defaults,
      "fr"
    ).results?.[0]
  ).toBe("900 m³/h")
  expect(
    calculate("rect", "speed", { ...input, flow: "0" }, defaults, "en")
      .results?.[0]
  ).toBe("0 m/s")
  expect(
    calculate(
      "rect",
      "height",
      { ...input, flow: "0", speed: "0" },
      defaults,
      "en"
    ).invalid
  ).toEqual(["speed", "flow"])
  for (const diameter of ["0", "-1", "1e6", "abc", "1".repeat(21)]) {
    expect(
      calculate("round", "flow", { ...input, diameter }, defaults, "en").invalid
    ).toEqual(["diameter"])
  }
  expect(
    calculate(
      "round",
      "speed",
      { ...input, diameter: "0.000001" },
      defaults,
      "en"
    ).results?.[0]
  ).toContain("E")
})
test("updates units, shape, errors and copy availability without losing inputs", () => {
  render(<Duct messages={m} lang="en" />)
  const select = (label: string, value: string) =>
    fireEvent.change(screen.getByLabelText(label), { target: { value } })
  select(m.solve, "flow")
  screen.getByText(m.empty)
  select(m.solve, "speed")
  select(m.shape, "round")
  screen.getByText(m.empty)
  fireEvent.change(screen.getByRole("textbox", { name: /Inside diameter/ }), {
    target: { value: "200" },
  })
  select(m.unit.replace("{field}", m.flow), "L/s")
  const field = screen.getByRole("textbox", { name: /Airflow/ })
  expect((field as HTMLInputElement).value).toBe("900")
  fireEvent.change(field, { target: { value: "\u200e100" } })
  screen.getByText("3.18309886 m/s")
  select(m.solve, "size")
  screen.getByText(m.sizing)
  fireEvent.change(field, { target: { value: "0" } })
  screen.getByText(m.positive)
  expect(
    screen.getByRole("button", { name: m.copy }).hasAttribute("disabled")
  ).toBe(true)
  fireEvent.click(screen.getByRole("button", { name: m.clear }))
  screen.getByText(m.empty)
  fireEvent.click(screen.getByRole("button", { name: m.example }))
  select(m.shape, "rect")
  screen.getByText(m.empty)
  fireEvent.change(screen.getByRole("textbox", { name: /Inside width/ }), {
    target: { value: "400" },
  })
  screen.getByText("250 mm")
})
test("isolates RTL results", () => {
  render(<Duct messages={m} lang="ar" />)
  expect(screen.getByRole("status").textContent).toContain("m/s")
})
