import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"

import Client from "./client"
import messages from "./messages/en.json"

afterEach(cleanup)

function button(name: string | RegExp) {
  return screen.getByRole("button", { name })
}

function click(name: string | RegExp) {
  fireEvent.click(button(name))
}

function output(label: string) {
  return screen.getByLabelText(`${label} output value`).textContent
}

async function chooseExample(name: string) {
  fireEvent.keyDown(button(messages.example), { key: "Enter" })
  fireEvent.click(await screen.findByRole("menuitem", { name }))
}

test("toggles a switch, disconnects and replaces an existing wire, and undoes edits", () => {
  render(<Client messages={messages} />)
  expect(output("S")).toBe("S = 1")
  expect(output("C")).toBe("C = 0")

  fireEvent.click(screen.getByRole("switch", { name: "Toggle input A" }))
  expect(output("S")).toBe("S = 0")
  expect(output("C")).toBe("C = 1")

  click("S input 1, connected to XOR")
  expect(screen.getByText("Wire from XOR to S input 1.")).toBeTruthy()
  click(messages.disconnect)
  expect(output("S")).toContain(messages.unknown)

  click("C input 1, connected to AND")
  click(messages.cancel)
  expect(screen.queryByRole("button", { name: messages.disconnect })).toBeNull()
  click("A output pin")
  click("S input 1")
  expect(output("S")).toBe("S = 1")

  click("B output pin")
  click("AND input 1, connected to A")
  click("B output pin")
  click("AND input 1, connected to B")
  expect(screen.getByText(messages.hint)).toBeTruthy()

  click(messages.undo)
  expect(button("AND input 1, connected to A")).toBeTruthy()
  click(messages.undo)
  expect(output("S")).toContain(messages.unknown)
  click(messages.undo)
  expect(output("S")).toBe("S = 0")
})

test("recovers from a rejected loop and removes a component and its wires", () => {
  render(<Client messages={messages} />)
  click("XOR output pin")
  click("XOR input 1, connected to A")
  expect(screen.getByText(messages.cycle)).toBeTruthy()
  expect(output("S")).toBe("S = 1")

  const source = button("XOR output pin")
  fireEvent.keyDown(source, { key: "Escape" })
  expect(source.getAttribute("aria-pressed")).toBe("false")
  click("XOR output pin")
  click("XOR output pin")
  expect(screen.getByText(messages.hint)).toBeTruthy()

  click("Remove XOR")
  expect(output("S")).toContain(messages.unknown)
  click("S input 1")
  expect(screen.queryByRole("button", { name: messages.disconnect })).toBeNull()
  click(messages.undo)
  expect(output("S")).toBe("S = 1")
})

test("loads examples with keyboard controls and builds from an empty circuit", async () => {
  render(<Client messages={messages} />)
  expect(button(messages.undo)).toHaveProperty("disabled", true)

  await chooseExample(messages.examples.full)
  expect(output("Cout")).toBe("Cout = 0")
  await chooseExample(messages.examples.blank)
  expect(screen.getByText(messages.empty)).toBeTruthy()

  const component = screen.getByRole("combobox", { name: messages.component })
  fireEvent.change(component, { target: { value: "input" } })
  click(messages.add)
  fireEvent.change(component, { target: { value: "output" } })
  click(messages.add)
  click("I1 output pin")
  click("Q2 input 1")
  expect(output("Q2")).toBe("Q2 = 0")
  fireEvent.click(screen.getByRole("switch", { name: "Toggle input I1" }))
  expect(output("Q2")).toBe("Q2 = 1")
})
