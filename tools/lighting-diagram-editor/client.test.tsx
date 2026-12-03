import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"

import LightingDiagramEditor from "./client"
import { downloadDiagram } from "./export-png"
import messages from "./messages/en.json"

vi.mock("./export-png", () => ({ downloadDiagram: vi.fn() }))

afterEach(() => {
  cleanup()
  vi.resetAllMocks()
})

function button(name: string) {
  return screen.getByRole("button", { name })
}

function marker(name: string) {
  return within(
    screen.getByRole("group", { name: messages.diagram })
  ).getByRole("button", { name })
}

test("starts from a three-point setup and can undo loading a blank diagram", () => {
  render(<LightingDiagramEditor messages={messages} />)
  expect(marker(messages.roles.key).getAttribute("aria-pressed")).toBe("true")
  expect(marker(messages.roles.fill)).toBeTruthy()
  expect(marker(messages.roles.rim)).toBeTruthy()

  fireEvent.keyDown(button(messages.setup), { key: "Enter" })
  fireEvent.click(
    screen.getByRole("menuitem", { name: messages.presets.blank })
  )
  expect((button(messages.download) as HTMLButtonElement).disabled).toBe(true)

  fireEvent.click(button(messages.undo))
  expect(marker(messages.roles.fill)).toBeTruthy()
  fireEvent.click(button(messages.redo))
  expect((button(messages.download) as HTMLButtonElement).disabled).toBe(true)
})

test("names new equipment, moves it by keyboard, and groups consecutive label edits", () => {
  render(<LightingDiagramEditor messages={messages} />)
  fireEvent.click(button(messages.equipment.reflector))

  const label = screen.getByLabelText(messages.label)
  fireEvent.change(label, { target: { value: "Sil" } })
  fireEvent.change(label, { target: { value: "Silver bounce" } })
  fireEvent.blur(label)
  const reflector = marker("Silver bounce")
  const position = reflector.getAttribute("transform")
  fireEvent.keyDown(reflector, { key: "ArrowUp", shiftKey: true })
  expect(reflector.getAttribute("transform")).not.toBe(position)

  fireEvent.click(button(messages.undo))
  expect(marker("Silver bounce").getAttribute("transform")).toBe(position)
  fireEvent.click(button(messages.undo))
  expect(marker(messages.equipment.reflector)).toBeTruthy()
  fireEvent.click(button(messages.redo))
  fireEvent.click(button(messages.delete))
  expect(screen.queryByRole("button", { name: "Silver bounce" })).toBeNull()
  fireEvent.click(button(messages.undo))
  expect(marker("Silver bounce")).toBeTruthy()
})

test("keeps the diagram intact on export failure and supports retry", async () => {
  vi.mocked(downloadDiagram).mockRejectedValueOnce(new Error("encode"))
  render(<LightingDiagramEditor messages={messages} />)

  fireEvent.click(button(messages.download))
  expect(await screen.findByText(messages.downloadFailed)).toBeTruthy()
  expect(marker(messages.roles.key)).toBeTruthy()

  fireEvent.click(button(messages.download))
  await waitFor(() =>
    expect(screen.queryByText(messages.downloadFailed)).toBeNull()
  )
  expect(downloadDiagram).toHaveBeenCalledTimes(2)
  expect(downloadDiagram).toHaveBeenLastCalledWith(
    screen.getByRole("group", { name: messages.diagram }),
    "png"
  )
})

test("activates equipment with a synthesized click and wraps long labels", () => {
  render(<LightingDiagramEditor messages={messages} />)
  fireEvent.click(marker(messages.equipment.camera))
  expect(marker(messages.equipment.camera).getAttribute("aria-pressed")).toBe(
    "true"
  )

  const label = "Camera A with a 35 mm lens and diffusion filter"
  fireEvent.change(screen.getByLabelText(messages.label), {
    target: { value: label + "\u000B" },
  })
  const lines = [...marker(label).querySelectorAll("tspan")]
  expect(lines.map((line) => line.textContent).join(" ")).toBe(label)
  expect(lines).toHaveLength(2)
})
