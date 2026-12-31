// @vitest-environment jsdom

import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { afterEach, expect, it, vi } from "vitest"
import Client from "./client"
import messages from "./messages/en.json"

vi.mock("@workspace/ui/components/tool/offline-map", () => ({
  OfflineMap: ({
    features,
    onPosition,
  }: {
    features: unknown[]
    onPosition?: (pos: number[]) => void
  }) => (
    <button data-testid="map" onClick={() => onPosition?.([2.325, 48.85])}>
      {features.length}
    </button>
  ),
}))
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(cleanup)
const click = (name: string) =>
  fireEvent.click(screen.getByRole("button", { name }))
it("picks a zone and exports only the retained segments", async () => {
  render(<Client messages={messages} lang="en" />)
  click(messages.example)
  const map = screen.getByTestId("map")
  expect(map.textContent).toBe("2")
  click(messages.add)
  click(messages.cancel)
  click(messages.add)
  fireEvent.click(map)
  expect(map.textContent).toBe("3")
  click(messages.preview)
  expect(map.textContent).toBe("1")
  click(messages.download)
  const [file, name] = vi.mocked(downloadBlob).mock.calls[0]!
  expect(name).toBe("redacted.gpx")
  expect((await file.text()).match(/<trkseg>/g)).toHaveLength(3)
  click(messages.original)
  click(messages.remove)
  fireEvent.change(screen.getByRole("slider"), { target: { value: "2000" } })
  expect(screen.getByRole("status").textContent).toBe(messages.empty)
  click(messages.preview)
  expect(screen.queryByTestId("map")).toBeNull()
  expect(
    screen.getByRole("button", { name: messages.download })
  ).toHaveProperty("disabled", true)
})
it("accepts multiple tracks and prevents stale downloads on replacement", async () => {
  const { container } = render(<Client messages={messages} lang="en" />)
  const choose = (file: File) =>
    fireEvent.change(container.querySelector("input")!, {
      target: { files: [file] },
    })
  const file = (text: string) => new File([text], "test.gpx")
  const track =
    '<trk><trkseg><trkpt lat="0" lon="1"/><trkpt lat="0" lon="2"/></trkseg></trk>'
  choose(file("<gpx>" + track + track + "</gpx>"))
  fireEvent.change(await screen.findByRole("combobox"), {
    target: { value: "1" },
  })
  choose(file("<gpx/>"))
  expect((await screen.findByRole("alert")).textContent).toBe(messages.noTrack)
  expect(screen.queryByRole("slider")).toBeNull()
  choose(file("bad"))
  expect((await screen.findByRole("alert")).textContent).toBe(messages.invalid)
  choose(new File([new Uint8Array(8388609)], "big.gpx"))
  expect(screen.getByRole("alert").textContent).toBe(messages.large)
  await act(async () => {
    const stale = file("old")
    vi.spyOn(stale, "text").mockRejectedValue(new Error("stale"))
    choose(stale)
    choose(file("bad"))
    click(messages.example)
  })
  expect(screen.getByRole("slider")).toBeTruthy()
})
