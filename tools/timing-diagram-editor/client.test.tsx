import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"

import { downloadBlob } from "@workspace/ui/lib/download-blob"

import Client from "./client"
import messages from "./messages/en.json"

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))

afterEach(() => {
  cleanup()
  vi.clearAllMocks()
})

function button(name: string) {
  return screen.getByRole("button", { name })
}

function waveform(name: string) {
  return screen.getByRole("textbox", { name: `Waveform for ${name}` })
}

test("adds, names, edits, removes, and restores a waveform", () => {
  render(<Client messages={messages} />)
  expect(button(messages.undo)).toHaveProperty("disabled", true)
  fireEvent.click(button(messages.add))
  fireEvent.change(screen.getByRole("textbox", { name: "Name of signal 5" }), {
    target: { value: "BUSY" },
  })
  fireEvent.change(waveform("BUSY"), { target: { value: "0..1" } })
  expect(
    screen.getByRole("img", { name: messages.diagram }).textContent
  ).toContain("BUSY")

  fireEvent.click(button("Remove BUSY"))
  expect(
    screen.queryByRole("textbox", { name: "Waveform for BUSY" })
  ).toBeNull()
  fireEvent.click(button(messages.undo))
  expect(waveform("BUSY")).toHaveProperty("value", "0..1")

  fireEvent.click(button(messages.example))
  fireEvent.click(button(messages.example))
  expect(
    screen.queryByRole("textbox", { name: "Waveform for BUSY" })
  ).toBeNull()
  fireEvent.click(button(messages.undo))
  expect(waveform("BUSY")).toHaveProperty("value", "0..1")
})

test("preserves other signals during invalid edits and recovers from an empty workspace", () => {
  render(<Client messages={messages} />)
  fireEvent.change(waveform("DATA"), { target: { value: "0p1" } })
  expect(waveform("DATA").getAttribute("aria-invalid")).toBe("true")
  expect(screen.getByText(messages.invalid)).toBeTruthy()
  expect(button(messages.svg)).toHaveProperty("disabled", false)
  expect(button(messages.wavejson)).toHaveProperty("disabled", false)
  expect(waveform("CLK")).toHaveProperty("value", "0101010101")

  for (const name of ["CLK", "DATA", "VALID", "READY"])
    fireEvent.click(button(`Remove ${name}`))
  expect(screen.getByText(messages.empty)).toBeTruthy()
  expect(screen.queryByRole("img")).toBeNull()
  expect(button(messages.svg)).toHaveProperty("disabled", true)
  expect(button(messages.wavejson)).toHaveProperty("disabled", true)

  fireEvent.click(button(messages.add))
  expect(waveform("Signal 1")).toHaveProperty("value", "")
  fireEvent.change(waveform("Signal 1"), { target: { value: ".1." } })
  expect(button(messages.svg)).toHaveProperty("disabled", false)
  expect(screen.getByRole("img", { name: messages.diagram })).toBeTruthy()
})

test("downloads normalized WaveJSON and standalone, escaped SVG", async () => {
  render(<Client messages={messages} />)
  const label = "<CLK & READY>"
  fireEvent.change(screen.getByRole("textbox", { name: "Name of signal 1" }), {
    target: { value: label },
  })
  fireEvent.change(waveform(label), { target: { value: " . Z .1 " } })

  fireEvent.change(waveform("DATA"), { target: { value: "0p1" } })
  fireEvent.click(button(messages.wavejson))
  const [json, jsonName] = vi.mocked(downloadBlob).mock.calls[0]!
  const payload = JSON.parse(await json.text())
  expect(jsonName).toBe("timing-diagram.json")
  expect(payload.signal[0]).toEqual({ name: label, wave: "xz.1" })
  expect(
    payload.signal.map(({ name }: { name: string }) => name)
  ).not.toContain("DATA")

  fireEvent.click(button(messages.svg))
  const [svg, svgName] = vi.mocked(downloadBlob).mock.calls[1]!
  const text = await svg.text()
  expect(svgName).toBe("timing-diagram.svg")
  expect(text).toContain('xmlns="http://www.w3.org/2000/svg"')
  expect(text).toContain("&lt;CLK &amp; READY&gt;")
  expect(text).toContain("#1a2938")
  expect(text).not.toContain("var(--")
})
