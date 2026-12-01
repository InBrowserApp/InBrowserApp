import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"

import Client from "./client"
import messages from "./messages/en.json"

afterEach(cleanup)

function change(label: string, value: string, role = "textbox") {
  fireEvent.change(screen.getByRole(role, { name: label }), {
    target: { value },
  })
}

function choose(label: string) {
  fireEvent.click(screen.getByRole("radio", { name: label }))
}

test("reports daily and selected-period energy from watts or kilowatts", () => {
  render(<Client lang="en" messages={messages} />)
  const status = screen.getByRole("status")
  expect(status.textContent).toContain("90 kWh")
  expect(status.textContent).toContain("22.50")
  expect(status.textContent).toContain("3 kWh")
  expect(status.textContent).toContain("0.75")
  change(messages.powerUnit, "kW", "combobox")
  change(messages.power, "1.2")
  change(messages.hours, ".5")
  expect(status.textContent).toContain("18 kWh")
  expect(status.textContent).toContain("4.50")
})

test("adds the optional fixed charge to known usage and remembers both modes", () => {
  render(<Client lang="en" messages={messages} />)
  change(messages.power, "2000")
  choose(messages.knownUsage)
  const status = screen.getByRole("status")
  expect(status.textContent).toContain("75.00")
  change(messages.fixed, "6")
  expect(status.textContent).toContain("81.00")
  change(messages.fixed, "-1")
  expect(screen.getByText(messages.numberError)).toBeTruthy()
  expect(status.textContent).toContain(messages.emptyResult)
  change(messages.fixed, "6")
  change(messages.usage, "0")
  expect(status.textContent).toContain("6.00")
  choose(messages.appliance)
  expect(screen.getByRole("textbox", { name: messages.power })).toHaveProperty(
    "value",
    "2000"
  )
  choose(messages.knownUsage)
  expect(screen.getByRole("textbox", { name: messages.fixed })).toHaveProperty(
    "value",
    "6"
  )
})

test("shows a sub-cent daily cost for a low-power appliance", () => {
  render(<Client lang="en" messages={messages} />)
  change(messages.power, "1")
  change(messages.hours, "12")
  change(messages.days, "365")
  const status = screen.getByRole("status")
  expect(status.textContent).toContain("1.10")
  expect(status.textContent).toContain("0.003")
})

test("checks hours and days, recovers from edits, and accepts localized rates", () => {
  render(<Client lang="de" messages={messages} />)
  const status = screen.getByRole("status")
  change(messages.hours, "24,5")
  expect(screen.getByText(messages.hoursError)).toBeTruthy()
  change(messages.hours, "24")
  change(messages.days, "1,5")
  expect(screen.getByText(messages.daysError)).toBeTruthy()
  change(messages.days, "1")
  change(messages.rate, "0,30")
  expect(status.textContent).toContain("10,80")
  change(messages.rate, "")
  expect(status.textContent).toContain(messages.emptyResult)
  change(messages.rate, "0")
  expect(status.textContent).toContain("0,00")
})

test("shows small and large finite energy estimates", () => {
  render(<Client lang="en" messages={messages} />)
  const status = screen.getByRole("status")
  change(messages.power, "1e-30")
  expect(status.textContent).toContain("E-")
  choose(messages.knownUsage)
  change(messages.usage, "1e308")
  change(messages.rate, "1e308")
  expect(status.textContent).not.toContain("∞")
})
