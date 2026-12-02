import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"

import Client from "./client"
import messages from "./messages/en.json"

afterEach(cleanup)

function changeField(name: string, value: string) {
  fireEvent.change(screen.getByRole("textbox", { name }), { target: { value } })
}

function choose(name: string, value: string) {
  fireEvent.change(screen.getByRole("combobox", { name }), {
    target: { value },
  })
}

test("shows gain, clips alternate outputs, and keeps gain when a limit is invalid", () => {
  render(<Client messages={messages} locale="en" />)
  expect(screen.getByText("10 V/V")).toBeTruthy()
  expect(screen.getByText("2 V")).toBeTruthy()
  changeField(messages.inputVoltage, "0.6")
  expect(screen.getByText("6 V")).toBeTruthy()
  expect(screen.getByText("5 V")).toBeTruthy()
  expect(screen.getByText(messages.clipsHigh)).toBeTruthy()
  changeField(messages.inputVoltage, "-0.9")
  expect(screen.getByText("-5 V")).toBeTruthy()
  expect(screen.getByText(messages.clipsLow)).toBeTruthy()
  changeField(messages.high, "-6")
  expect(screen.getByText(messages.invalidLimits)).toBeTruthy()
  expect(screen.getByText("10 V/V")).toBeTruthy()
  expect(screen.getByText("-9 V")).toBeTruthy()
})

test("calculates a signed target, hides unused settings for a follower, and restores them", () => {
  render(<Client messages={messages} locale="en" />)
  choose(messages.topology, "inverting")
  fireEvent.click(screen.getByRole("radio", { name: messages.modes.feedback }))
  changeField(messages.targetGain, "-3.5")
  expect(screen.getByText("35 kΩ")).toBeTruthy()
  changeField(messages.referenceVoltage, "1")
  expect(screen.getByText("3.8 V")).toBeTruthy()
  choose(messages.topology, "follower")
  expect(
    screen.getByRole("img", { name: messages.topologies.follower })
  ).toBeTruthy()
  expect(
    screen.queryByRole("textbox", { name: messages.referenceVoltage })
  ).toBeNull()
  expect(screen.getByText("1 V/V")).toBeTruthy()
  expect(screen.getByText("0.2 V")).toBeTruthy()
  choose(messages.topology, "inverting")
  expect(
    screen.getByRole("textbox", { name: messages.targetGain })
  ).toHaveProperty("value", "-3.5")
  fireEvent.click(screen.getByRole("button", { name: messages.reset }))
  expect(screen.getByText("10 V/V")).toBeTruthy()
})
