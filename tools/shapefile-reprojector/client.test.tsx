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

  postMessage(job: Job) {
    void runBatch(job).then((data) => this.onmessage?.({ data }))
  }

  terminate() {}
}

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

it("projects the example and saves an individual binary dataset", async () => {
  vi.stubGlobal("Worker", FakeWorker)
  render(<Client messages={messages} lang="en" />)
  fireEvent.click(screen.getByRole("button", { name: messages.example }))
  fireEvent.click(screen.getByRole("button", { name: messages.reproject }))
  const outputs = await screen.findAllByRole("button", {
    name: messages.download,
  })
  expect(outputs).toHaveLength(2)
  fireEvent.click(outputs[0]!)
  expect(downloadBlob).toHaveBeenCalledWith(
    expect.objectContaining({ type: "application/zip" }),
    "landmark-epsg-3857.zip"
  )
})
