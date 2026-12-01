// @vitest-environment jsdom

import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { afterEach, expect, it, vi } from "vitest"
import Client from "./client"
import messages from "./messages/en.json"

vi.mock("@workspace/ui/components/tool/offline-map", () => ({
  OfflineMap: ({ features }: { features: unknown[] }) => (
    <div data-testid="map">{features.length}</div>
  ),
}))
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))

afterEach(() => {
  cleanup()
  vi.clearAllMocks()
})

it("loads the example, updates the retained path, and downloads a new GPX", async () => {
  render(<Client messages={messages} lang="en" />)
  fireEvent.click(screen.getByRole("button", { name: messages.example }))
  const start = screen.getByRole("spinbutton", { name: /Remove from start/ })
  const end = screen.getByRole("spinbutton", { name: /Remove from end/ })
  const download = screen.getByRole("button", { name: messages.download })
  expect(document.activeElement).toBe(start)
  expect(screen.getByTestId("map").textContent).toBe("3")
  fireEvent.change(start, { target: { value: "10000" } })
  expect(screen.getByRole("status").textContent).toBe(messages.tooMuch)
  expect(download).toHaveProperty("disabled", true)
  fireEvent.change(start, { target: { value: "-20" } })
  expect(start).toHaveProperty("value", "0")
  fireEvent.change(start, { target: { value: "500" } })
  fireEvent.change(end, { target: { value: "500" } })
  expect(download).toHaveProperty("disabled", false)
  fireEvent.click(screen.getByRole("checkbox", { name: messages.removeTime }))
  fireEvent.click(
    screen.getByRole("checkbox", { name: messages.removeElevation })
  )
  fireEvent.click(download)

  const [file, name] = vi.mocked(downloadBlob).mock.calls[0]!
  const text = await file.text()
  expect(name).toBe("trimmed.gpx")
  expect(text).toContain("<time>")
  expect(text).not.toContain("<ele>")
})

it("switches paths, retains the editor on file errors, and accepts a replacement", async () => {
  const { container } = render(<Client messages={messages} lang="en" />)
  const picker =
    container.querySelector<HTMLInputElement>('input[type="file"]')!
  const choose = (file: File) =>
    fireEvent.change(picker, { target: { files: [file] } })
  choose(
    new File(
      [
        '<gpx><trk><name>Morning Ride</name><trkseg><trkpt lat="1" lon="1"/><trkpt lat="1.01" lon="1"/></trkseg></trk><rte><rtept lat="2" lon="2"/><rtept lat="2.01" lon="2"/></rte></gpx>',
      ],
      "local.gpx"
    )
  )
  const paths = await screen.findByRole("combobox", { name: messages.path })
  expect(screen.getByRole("option", { name: "Morning Ride" })).toBeDefined()
  expect(screen.getByRole("option", { name: "Route 2" })).toBeDefined()

  const start = screen.getByRole("spinbutton", { name: /Remove from start/ })
  fireEvent.change(start, { target: { value: "20" } })
  fireEvent.change(paths, { target: { value: "1" } })
  expect(start).toHaveProperty("value", "0")
  fireEvent.click(screen.getByRole("button", { name: messages.download }))
  expect(await vi.mocked(downloadBlob).mock.calls[0]![0].text()).toContain(
    "<rte>"
  )

  choose(new File(["<gpx/>"], "empty.gpx"))
  expect((await screen.findByRole("status")).textContent).toBe(messages.noTrack)
  expect(screen.getByText("local.gpx")).toBeDefined()
  const broken = new File([], "broken.gpx")
  vi.spyOn(broken, "text").mockRejectedValue(new Error("Read failed"))
  choose(broken)
  await screen.findByText(messages.invalid)

  choose(
    new File(
      [
        '<gpx><rte><rtept lat="3" lon="1"/><rtept lat="3.2" lon="2"/></rte></gpx>',
      ],
      "replacement.gpx"
    )
  )
  await screen.findByText("replacement.gpx")
  expect(screen.queryByRole("status")).toBeNull()
  expect(screen.queryByRole("combobox")).toBeNull()
})

it("does not let old file reads overwrite a newer example", async () => {
  const { container } = render(<Client messages={messages} lang="en" />)
  const picker =
    container.querySelector<HTMLInputElement>('input[type="file"]')!
  const pending = new File([], "pending.gpx")
  let finish!: (text: string) => void
  vi.spyOn(pending, "text").mockImplementation(
    () =>
      new Promise((resolve) => {
        finish = resolve
      })
  )
  fireEvent.change(picker, { target: { files: [pending] } })
  fireEvent.click(screen.getByRole("button", { name: messages.example }))
  await act(async () => finish("<invalid/>"))
  expect(screen.getByText("harbor-loop.gpx")).toBeDefined()
  expect(screen.queryByRole("status")).toBeNull()
})
