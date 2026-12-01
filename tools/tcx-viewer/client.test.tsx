// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, it, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import Client from "./client"
import { example } from "./example"
import messages from "./messages/en.json"

vi.mock("@workspace/ui/components/tool/offline-map", () => ({
  OfflineMap: () => <div data-testid="track-map" />,
}))

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))

afterEach(cleanup)

it("opens the two-lap example and downloads a GPX named for the source", async () => {
  render(<Client messages={messages} lang="en" />)
  fireEvent.click(screen.getByRole("button", { name: messages.example }))
  const download = await screen.findByRole("button", {
    name: messages.download,
  })
  expect(screen.getByTestId("track-map")).toBeDefined()
  expect(screen.getByText("4.2 km")).toBeDefined()
  expect(screen.getByText("00:14:00")).toBeDefined()
  expect(screen.getByText("134 bpm")).toBeDefined()
  fireEvent.click(download)
  expect(downloadBlob).toHaveBeenCalledWith(
    expect.objectContaining({ type: "application/gpx+xml" }),
    "harbor-ride.gpx"
  )
})

it("reports an invalid file and recovers with a UTF-16 TCX", async () => {
  const { container } = render(<Client messages={messages} lang="en" />)
  const picker =
    container.querySelector<HTMLInputElement>('input[type="file"]')!
  fireEvent.change(picker, {
    target: { files: [new File(["invalid"], "bad.tcx")] },
  })
  expect(await screen.findByText(messages.invalid)).toBeDefined()

  const utf16 = Buffer.from(
    `\uFEFF${example.replace("UTF-8", "UTF-16")}`,
    "utf16le"
  )
  fireEvent.change(picker, {
    target: { files: [new File([Uint8Array.from(utf16).buffer], "ride.TCX")] },
  })
  expect(
    await screen.findByRole("button", { name: messages.download })
  ).toBeDefined()
  expect(screen.getByText("ride.TCX")).toBeDefined()
  expect(screen.queryByText(messages.invalid)).toBeNull()
})
