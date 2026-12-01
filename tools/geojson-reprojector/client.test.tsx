// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, it, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import Client from "./client"
import { runBatch, type Job, type Result } from "./batch"
import messages from "./messages/en.json"

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))

class FakeWorker {
  onmessage?: (event: { data: Result }) => void
  onerror?: (event: Event) => void

  postMessage(job: Job) {
    void runBatch(job).then((data) => this.onmessage?.({ data }))
  }

  terminate() {}
}

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

it("loads the example, performs the batch, and downloads its ZIP", async () => {
  vi.stubGlobal("Worker", FakeWorker)
  render(<Client messages={messages} lang="en" />)
  fireEvent.click(screen.getByRole("button", { name: messages.example }))
  expect(
    screen.getByRole("combobox", { name: messages.target })
  ).toHaveProperty("value", "EPSG:3857 — Web Mercator")
  fireEvent.click(screen.getByRole("button", { name: messages.reproject }))
  const zip = await screen.findByRole("button", { name: messages.zip })
  fireEvent.click(zip)
  expect(downloadBlob).toHaveBeenCalledWith(
    expect.objectContaining({ type: "application/zip" }),
    "reprojected-geojson.zip"
  )
  expect(
    screen.getAllByRole("button", { name: messages.download })
  ).toHaveLength(2)
})
