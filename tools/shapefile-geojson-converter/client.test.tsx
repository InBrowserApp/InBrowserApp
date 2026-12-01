// @vitest-environment jsdom

import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { afterEach, beforeEach, expect, it, vi } from "vitest"
import Client from "./client"
import messages from "./messages/en.json"
import type { Conversion, Layer } from "./core/convert"

vi.mock("@workspace/ui/components/tool/offline-map", () => ({
  OfflineMap: ({ features }: { features: unknown[] }) => (
    <div data-testid="preview">{features.length}</div>
  ),
}))
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))

class MockWorker {
  static instances: MockWorker[] = []
  onmessage?: (event: MessageEvent<Conversion>) => void
  onerror?: (event: ErrorEvent) => void
  postMessage = vi.fn()
  terminate = vi.fn()
  constructor() {
    MockWorker.instances.push(this)
  }
}

beforeEach(() => {
  MockWorker.instances = []
  vi.stubGlobal("Worker", MockWorker)
})

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
  vi.clearAllMocks()
})

const layer: Layer = {
  name: "sample",
  placement: "exact",
  features: [
    {
      type: "Feature",
      geometry: { type: "Point", coordinates: [12.7, 41.9] },
      properties: { name: "Cities" },
    },
  ],
}

function report(conversion: Conversion) {
  const worker = MockWorker.instances.at(-1)!
  act(() =>
    worker.onmessage?.(new MessageEvent("message", { data: conversion }))
  )
}

it("previews and downloads the example, focusing the finished download", async () => {
  render(<Client lang="en" messages={messages} />)
  fireEvent.click(screen.getByRole("button", { name: messages.example }))
  expect(screen.getByRole("status").textContent).toBe(messages.reading)
  expect(MockWorker.instances[0]?.postMessage).toHaveBeenCalledWith("example")
  report({ kind: "shapefile", layer, zip: Uint8Array.of(1, 2), skipped: 0 })
  const download = await screen.findByRole("button", {
    name: messages.downloadShapefile,
  })
  expect(document.activeElement).toBe(download)
  expect(screen.getByTestId("preview").textContent).toBe("1")
  fireEvent.click(download)
  expect(vi.mocked(downloadBlob).mock.lastCall?.[1]).toBe("sample.zip")
})

it("takes multiple components, switches layers and avoids exporting unresolved coordinates", async () => {
  const { container } = render(<Client lang="en" messages={messages} />)
  const input = container.querySelector<HTMLInputElement>('input[type="file"]')!
  const files = [new File([], "sample.shp"), new File([], "sample.dbf")]
  expect(input.multiple).toBe(true)
  fireEvent.change(input, { target: { files } })
  expect(MockWorker.instances[0]?.postMessage).toHaveBeenCalledWith(files)
  report({
    kind: "geojson",
    layers: [
      { ...layer, name: "layers/sample", placement: "assumed" },
      { ...layer, name: "projected", placement: "unmapped" },
      { ...layer, name: "blank", features: [], placement: "empty" },
    ],
  })
  await screen.findByText(messages.assumedCrs)
  const download = screen.getByRole("button", {
    name: messages.downloadGeojson,
  })
  fireEvent.click(download)
  const [file, filename] = vi.mocked(downloadBlob).mock.lastCall!
  expect(filename).toBe("sample.geojson")
  expect(JSON.parse(await file.text()).features).toEqual(layer.features)

  const selector = screen.getByRole("combobox", { name: messages.layer })
  fireEvent.change(selector, { target: { value: "1" } })
  expect(screen.getByRole("status").textContent).toBe(messages.unmapped)
  expect(download).toHaveProperty("disabled", true)
  expect(screen.queryByTestId("preview")).toBeNull()
  fireEvent.change(selector, { target: { value: "2" } })
  expect(screen.getByRole("status").textContent).toBe(messages.empty)
  expect(download).toHaveProperty("disabled", false)
})

it("reports invalid input and lets the user replace the file", async () => {
  const { container } = render(<Client lang="en" messages={messages} />)
  const input = container.querySelector<HTMLInputElement>('input[type="file"]')!
  fireEvent.change(input, { target: { files: [new File([], "broken.zip")] } })
  report({ kind: "error", error: "invalid" })
  await screen.findByText(messages.invalid)
  fireEvent.change(input, { target: { files: [new File([], "places.zip")] } })
  expect(screen.queryByText(messages.invalid)).toBeNull()
  const activeWorker = MockWorker.instances.at(-1)!
  act(() => activeWorker.onerror?.(new ErrorEvent("error")))
  await screen.findByText(messages.invalid)
  expect(activeWorker.terminate).toHaveBeenCalled()
})

it("ignores a result queued by a replaced input and announces skipped features", () => {
  const { container } = render(<Client lang="en" messages={messages} />)
  const input = container.querySelector('input[type="file"]')!
  fireEvent.change(input, { target: { files: [new File([], "old.geojson")] } })
  const previous = MockWorker.instances.at(-1)!
  fireEvent.change(input, { target: { files: [new File([], "new.geojson")] } })
  act(() =>
    previous.onmessage?.(
      new MessageEvent("message", { data: { kind: "error", error: "invalid" } })
    )
  )
  expect(screen.getByRole("status").textContent).toBe(messages.reading)
  report({ kind: "shapefile", layer, zip: Uint8Array.of(1), skipped: 1 })
  expect(screen.getByText(messages.skipped)).toBeDefined()
  expect(previous.terminate).toHaveBeenCalled()
})
