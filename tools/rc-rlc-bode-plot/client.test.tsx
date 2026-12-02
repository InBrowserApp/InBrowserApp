import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"

import Client from "./client"
import messages from "./messages/en.json"

const mode = () => screen.getByRole("combobox", { name: messages.filter })
const field = (name: string) => screen.getByRole("textbox", { name })

afterEach(cleanup)

test("selects the RLC output, derives its resonance, and resets the circuit", () => {
  render(<Client messages={messages} locale="en" />)
  expect(screen.getByText("-3.01 dB")).toBeTruthy()
  expect(screen.getByText("-45°")).toBeTruthy()
  fireEvent.change(mode(), { target: { value: "rlcLow" } })
  expect(screen.getByText("0 dB")).toBeTruthy()
  fireEvent.change(mode(), { target: { value: "rlcBand" } })
  expect(field("Inductance L")).toHaveProperty("value", "100")
  expect(screen.getByText("Output across R")).toBeTruthy()
  expect(screen.getByText("−3 dB bandwidth")).toBeTruthy()
  expect(screen.getByText("0 dB")).toBeTruthy()
  fireEvent.change(field("Resistance R"), { target: { value: "0" } })
  expect(screen.getByRole("status").textContent).toBe(messages.invalidComponent)
  fireEvent.click(screen.getByRole("button", { name: messages.reset }))
  expect(mode()).toHaveProperty("value", "rcLow")
  expect(screen.getByText("-45°")).toBeTruthy()
})

test("displays an exact probe outside the plot and returns to the exact cutoff", () => {
  render(<Client messages={messages} locale="en" />)
  const frequency = field(messages.atFrequency)
  fireEvent.change(frequency, { target: { value: "1500" } })
  expect(screen.getByText("-59.49 dB")).toBeTruthy()
  fireEvent.change(frequency, { target: { value: "0" } })
  expect(screen.getByText(messages.invalidFrequency)).toBeTruthy()
  expect(screen.getByText(messages.cutoff)).toBeTruthy()
  fireEvent.click(screen.getByRole("button", { name: messages.goToCorner }))
  expect(screen.getByText("-3.01 dB")).toBeTruthy()
  expect(frequency).toHaveProperty("value", "1.5915494")
})
