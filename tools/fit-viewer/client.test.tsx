// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { FitBaseType, FitEncoder } from "fit-file-parser"
import { afterEach, expect, it, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import Client from "./client"
import messages from "./messages/en.json"

vi.mock("@workspace/ui/components/tool/offline-map", () => ({
  OfflineMap: () => <div data-testid="track-map" />,
}))

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))

afterEach(cleanup)

it("shows the example and downloads its GPX", async () => {
  render(<Client messages={messages} lang="en" />)
  fireEvent.click(screen.getByRole("button", { name: messages.example }))
  const download = await screen.findByRole("button", {
    name: messages.download,
  })
  expect(screen.getByTestId("track-map")).toBeDefined()
  expect(screen.getByText("4.27 km")).toBeDefined()
  expect(screen.getByText("00:13:30")).toBeDefined()
  expect(screen.getByText("135 bpm")).toBeDefined()
  fireEvent.click(download)
  expect(downloadBlob).toHaveBeenCalledWith(
    expect.objectContaining({ type: "application/gpx+xml" }),
    "harbor-loop.gpx"
  )
})

it("recovers from an invalid file and shows stats for an indoor workout", async () => {
  const { container } = render(<Client messages={messages} lang="en" />)
  const picker =
    container.querySelector<HTMLInputElement>('input[type="file"]')!
  fireEvent.change(picker, { target: { files: [new File([], "bad.fit")] } })
  expect(await screen.findByText(messages.invalid)).toBeDefined()

  const bytes = new FitEncoder()
    .writeMessage(0, [
      { number: 0, value: 4, size: 1, baseType: FitBaseType.Enum },
    ])
    .writeMessage(20, [
      { number: 3, value: 120, size: 1, baseType: FitBaseType.Uint8 },
    ])
    .close()
  fireEvent.change(picker, {
    target: { files: [new File([bytes.buffer as ArrayBuffer], "indoor.fit")] },
  })
  expect(await screen.findByText(messages.noGps)).toBeDefined()
  expect(screen.getByText("120 bpm")).toBeDefined()
  expect(screen.queryByText(messages.invalid)).toBeNull()
  expect(screen.queryByRole("button", { name: messages.download })).toBeNull()
})
