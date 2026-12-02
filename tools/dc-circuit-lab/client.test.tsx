import {
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react"
import { afterEach, expect, test } from "vitest"

import Client from "./client"
import messages from "./messages/en.json"

afterEach(cleanup)

function voltage() {
  return screen.getByRole("textbox", { name: messages.source })
}

function resistor(number: number) {
  return screen.getByRole("textbox", { name: `Resistance of R${number}` })
}

test("switches real topologies while keeping the source and resistors", () => {
  render(<Client messages={messages} locale="en" />)
  expect(
    screen.getByRole("img", { name: "Series–parallel circuit diagram" })
  ).toBeTruthy()
  expect(screen.getByText("220 Ω")).toBeTruthy()
  expect(screen.getAllByText("40.909 mA")).toHaveLength(2)

  fireEvent.click(screen.getByRole("radio", { name: "Series" }))
  expect(
    screen.getByRole("img", { name: "Series circuit diagram" })
  ).toBeTruthy()
  expect(screen.getByText("600 Ω")).toBeTruthy()
  expect(
    within(screen.getByRole("row", { name: /^R1 / })).getByText("1.5 V")
  ).toBeTruthy()
  expect(voltage()).toHaveProperty("value", "9")
  expect(resistor(3)).toHaveProperty("value", "300")

  fireEvent.click(screen.getByRole("radio", { name: "Parallel" }))
  expect(
    screen.getByRole("img", { name: "Parallel circuit diagram" })
  ).toBeTruthy()
  expect(screen.getByText("165 mA")).toBeTruthy()
  expect(
    within(screen.getByRole("row", { name: /^R3 / })).getByText("30 mA")
  ).toBeTruthy()
})

test("recalculates unit changes, clears invalid readings, and resets", () => {
  render(<Client messages={messages} locale="en" />)
  fireEvent.change(screen.getByRole("combobox", { name: "Unit for R1" }), {
    target: { value: "kΩ" },
  })
  expect(screen.getByText("100.12 kΩ")).toBeTruthy()
  expect(resistor(1)).toHaveProperty("value", "100")

  fireEvent.change(resistor(2), { target: { value: "" } })
  expect(screen.getByText(messages.invalid)).toBeTruthy()
  expect(screen.queryByRole("table")).toBeNull()
  expect(voltage()).toHaveProperty("value", "9")

  fireEvent.change(resistor(2), { target: { value: "200" } })
  expect(screen.getByRole("table", { name: messages.details })).toBeTruthy()

  fireEvent.change(voltage(), { target: { value: "1e308" } })
  expect(screen.getByText(messages.range)).toBeTruthy()
  fireEvent.click(screen.getByRole("button", { name: messages.reset }))
  expect(screen.getByText("220 Ω")).toBeTruthy()
  expect(screen.getByRole("combobox", { name: "Unit for R1" })).toHaveProperty(
    "value",
    "Ω"
  )
})

test("uses locale-aware readings and shows neutral values for zero supply", () => {
  render(<Client messages={messages} locale="de" />)
  expect(screen.getAllByText("40,909 mA")).toHaveLength(2)
  fireEvent.change(voltage(), { target: { value: "4,5" } })
  expect(screen.getAllByText("20,455 mA")).toHaveLength(2)
  fireEvent.change(voltage(), { target: { value: "0" } })
  expect(screen.getAllByText("0 W")).toHaveLength(4)
  fireEvent.change(voltage(), { target: { value: "1e-20" } })
  expect(screen.queryByRole("table")).toBeTruthy()
})
