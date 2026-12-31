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
afterEach(() => {
  cleanup()
  vi.clearAllMocks()
})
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
    vi.spyOn(stale, "arrayBuffer").mockRejectedValue(new Error("stale"))
    choose(stale)
    choose(file("bad"))
    click(messages.example)
  })
  expect(screen.getByRole("slider")).toBeTruthy()
})

it("restores each track's privacy settings until the file changes", async () => {
  const { container } = render(<Client messages={messages} lang="en" />)
  const points = [2.29, 2.3, 2.31, 2.325, 2.34, 2.35, 2.36]
    .map((lon) => `<trkpt lat="48.85" lon="${lon}"/>`)
    .join("")
  const track = `<trk><trkseg>${points}</trkseg></trk>`
  const xml = `﻿<gpx>${track}${track}</gpx>`
  const choose = () =>
    fireEvent.change(container.querySelector("input")!, {
      target: {
        files: [
          new File([Uint16Array.from(xml, (c) => c.charCodeAt(0))], "ride.gpx"),
        ],
      },
    })
  choose()
  const selector = await screen.findByRole("combobox")
  const slider = screen.getByRole("slider")
  fireEvent.change(slider, { target: { value: "300" } })
  click(messages.add)
  fireEvent.click(screen.getByTestId("map"))
  click(messages.download)
  fireEvent.change(selector, { target: { value: "1" } })
  expect(slider).toHaveProperty("value", "200")
  expect(screen.getByTestId("map").textContent).toBe("3")
  fireEvent.change(selector, { target: { value: "0" } })
  expect(slider).toHaveProperty("value", "300")
  click(messages.download)
  const [before, after] = await Promise.all(
    vi.mocked(downloadBlob).mock.calls.map(([file]) => file.text())
  )
  expect(before).not.toContain('lon="2.325"')
  expect(after).toBe(before)
  choose()
  expect(await screen.findByRole("slider")).toHaveProperty("value", "200")
  expect(screen.getByTestId("map").textContent).toBe("3")
})
