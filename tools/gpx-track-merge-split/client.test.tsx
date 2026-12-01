// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { strFromU8, unzipSync } from "fflate"
import { afterEach, expect, test, vi } from "vitest"
import Client from "./client"
import { examples } from "./example"
import messages from "./messages/en.json"

vi.mock("@workspace/ui/components/tool/offline-map", () => ({
  OfflineMap: ({ highlight }: { highlight?: [number, number] }) => (
    <div>{highlight ? "Cut marker" : "Track map"}</div>
  ),
}))
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))

afterEach(() => {
  cleanup()
  vi.clearAllMocks()
})

function button(label: string) {
  return screen.getByRole("button", { name: label })
}

function example() {
  render(<Client messages={messages} lang="en" />)
  fireEvent.click(button(messages.example))
}

test("reorders example files and exports the chosen one-track merge", async () => {
  example()
  expect(button(messages.merge).getAttribute("aria-pressed")).toBe("true")
  fireEvent.click(button(`${messages.earlier} afternoon-walk.gpx`))
  const list = screen.getByRole("list")
  expect(list.firstElementChild?.textContent).toContain("afternoon-walk.gpx")
  fireEvent.change(
    screen.getByRole("combobox", { name: messages.mergeStyle }),
    { target: { value: "true" } }
  )
  fireEvent.click(button(messages.downloadMerged))
  const [blob, filename] = vi.mocked(downloadBlob).mock.calls[0]!
  expect(filename).toBe("merged.gpx")
  const xml = await blob.text()
  expect(xml).toContain(`<name>${messages.mergedName}</name>`)
  expect(xml.indexOf('lat="38.699"')).toBeLessThan(xml.indexOf('lat="38.711"'))
})

test("makes a ZIP for a valid distance split and previews its snapped point", async () => {
  example()
  fireEvent.click(button(messages.split))
  expect(
    screen.getByRole("combobox", { name: messages.splitStyle })
  ).toHaveProperty("value", "segments")
  fireEvent.change(
    screen.getByRole("combobox", { name: messages.splitStyle }),
    { target: { value: "distance" } }
  )
  expect(screen.getByText("Cut marker")).toBeTruthy()
  const input = screen.getByRole("spinbutton", { name: messages.distanceKm })
  fireEvent.change(input, { target: { value: "0" } })
  expect(button(messages.downloadParts)).toHaveProperty("disabled", true)
  fireEvent.change(input, { target: { value: "2" } })
  fireEvent.click(button(messages.downloadParts))
  const [blob, filename] = vi.mocked(downloadBlob).mock.calls[0]!
  expect(filename).toBe("gpx-parts.zip")
  const files = unzipSync(new Uint8Array(await blob.arrayBuffer()))
  expect(Object.keys(files)).toEqual(["part-1.gpx", "part-2.gpx"])
  expect(strFromU8(files["part-1.gpx"]!)).toContain("Morning walk")
})

test("skips unreadable files and automatically opens a valid single file in split mode", async () => {
  const { container } = render(<Client messages={messages} lang="en" />)
  const input = container.querySelector("input[type=file]")!
  const invalid = { name: "bad.gpx", text: async () => "invalid" }
  fireEvent.change(input, { target: { files: [invalid] } })
  expect((await screen.findByRole("alert")).textContent).toBe(messages.noTracks)
  const valid = { name: examples[0]!.name, text: async () => examples[0]!.text }
  fireEvent.change(input, { target: { files: [invalid, valid] } })
  expect(await screen.findByText(messages.skipped)).toBeTruthy()
  expect(screen.getByRole("status").textContent).toBe(`${messages.skipped} 1`)
  expect(button(messages.split).getAttribute("aria-pressed")).toBe("true")
})

test("keeps the current file order when an entire replacement is unreadable", async () => {
  const { container } = render(<Client messages={messages} lang="en" />)
  fireEvent.click(button(messages.example))
  fireEvent.click(button(`${messages.earlier} afternoon-walk.gpx`))
  fireEvent.change(container.querySelector("input[type=file]")!, {
    target: { files: [{ name: "bad.gpx", text: async () => "invalid" }] },
  })
  expect((await screen.findByRole("alert")).textContent).toBe(messages.noTracks)
  expect(screen.getByRole("list").firstElementChild?.textContent).toContain(
    "afternoon-walk.gpx"
  )
  expect(button(messages.downloadMerged)).toHaveProperty("disabled", false)
})
