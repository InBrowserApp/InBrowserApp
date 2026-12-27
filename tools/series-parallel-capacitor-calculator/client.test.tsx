import { fireEvent, render, screen, cleanup } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"
import { calculate, type Capacitor } from "./core/capacitance"
import Client from "./client"
import m from "./messages/en.json"
afterEach(cleanup)
const c = (value: string, unit: Capacitor["unit"] = "µF") => ({ value, unit })
test("adds capacitances in parallel and reciprocals in series", () => {
  expect(calculate([c("100", "nF"), c("0.1")], "en").totals).toEqual({
    series: "50 nF",
    parallel: "200 nF",
  })
  expect(calculate([c("2"), c("3"), c("6")], "en").totals).toEqual({
    series: "1 µF",
    parallel: "11 µF",
  })
  expect(calculate([c("1", "F"), c("1", "mF")], "en").totals).toEqual({
    series: "999.000999 µF",
    parallel: "1.001 F",
  })
})
test("accepts decimal commas and local digits and scales results at unit boundaries", () => {
  expect(calculate([c("0,5"), c("0,5")], "de").totals).toEqual({
    series: "250 nF",
    parallel: "1 µF",
  })
  expect(calculate([c("２", "pF"), c("๓", "pF")], "en").totals).toEqual({
    series: "1.2 pF",
    parallel: "5 pF",
  })
  expect(calculate([c("500"), c("500")], "en").totals?.parallel).toBe("1 mF")
  expect(calculate([c("1e-8", "pF"), c("1e12", "F")], "en").totals).toEqual({
    series: "1E-8 pF",
    parallel: "1E12 F",
  })
})
test("keeps incomplete and invalid entries out of both totals", () => {
  const result = calculate(
    ["", "0", "-1", "bad", "1e-80", "1e90"].map((v) => c(v)),
    "en"
  )
  expect(result.totals).toBeUndefined()
  expect(result.values).toEqual([
    null,
    "positive",
    "positive",
    "positive",
    "range",
    "range",
  ])
})
test("updates both results after changing a unit, adding and removing a capacitor", () => {
  render(<Client lang="en" messages={m} />)
  const click = (label: string) => fireEvent.click(screen.getByText(label))
  click(m.example)
  expect(screen.getByText("200 nF")).toBeTruthy()
  click(m.add)
  expect(screen.queryByText("200 nF")).toBeNull()
  const last = screen.getByLabelText("C3")
  fireEvent.change(last, { target: { value: "0" } })
  expect(screen.getByText(m.positive)).toBeTruthy()
  fireEvent.change(last, { target: { value: "100" } })
  fireEvent.change(screen.getByLabelText(m.unit + " C3"), {
    target: { value: "nF" },
  })
  expect(screen.getByText("300 nF")).toBeTruthy()
  fireEvent.click(screen.getByLabelText(m.remove + " C2"))
  expect(screen.getByText("50 nF")).toBeTruthy()
  click(m.clear)
  expect(screen.getByText(m.hint)).toBeTruthy()
  expect(screen.getByLabelText("C1")).toBe(document.activeElement)
})
test("bounds the list and lets the user resume editing", () => {
  render(<Client lang="en" messages={m} />)
  for (let i = 0; i < 18; i++) fireEvent.click(screen.getByText(m.add))
  expect(screen.getByText(m.limit)).toBeTruthy()
  fireEvent.click(screen.getByLabelText(m.remove + " C1"))
  expect(screen.queryByText(m.limit)).toBeNull()
})
test("accepts the same lower limit in any unit", () => {
  expect(
    calculate([c("1e-50", "F"), c("1e-38", "pF"), c("1e-44")], "en").totals
  ).toEqual({ series: "3.333333333E-39 pF", parallel: "3E-38 pF" })
})
test("moves focus to the new or surviving field after row changes", () => {
  render(<Client lang="en" messages={m} />)
  fireEvent.click(screen.getByText(m.add))
  expect(document.activeElement).toBe(screen.getByLabelText("C3"))
  fireEvent.click(screen.getByLabelText(m.remove + " C1"))
  expect(document.activeElement).toBe(screen.getByLabelText("C1"))
  fireEvent.click(screen.getByText(m.example))
  expect(document.activeElement).toBe(screen.getByLabelText("C1"))
})
