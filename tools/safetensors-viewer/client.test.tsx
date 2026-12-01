// @vitest-environment jsdom

import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, beforeEach, expect, it, vi } from "vitest"
import SafetensorsViewer from "./client"
import type { ReaderResponse } from "./header.worker"
import m from "./messages/en.json"

class TestWorker {
  static latest: TestWorker
  onmessage?: (message: { data: ReaderResponse }) => void
  onerror?: () => void
  postMessage = vi.fn()
  terminate = vi.fn()
  constructor() {
    TestWorker.latest = this
  }
}

beforeEach(() => vi.stubGlobal("Worker", TestWorker))
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
  Reflect.deleteProperty(navigator, "clipboard")
})

function setup() {
  const { container } = render(<SafetensorsViewer messages={m} lang="en" />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const open = (file: File) =>
    fireEvent.change(container.querySelector('input[type="file"]')!, {
      target: { files: [file] },
    })
  const respond = (data: ReaderResponse) =>
    act(() => TestWorker.latest.onmessage?.({ data }))
  return { click, open, respond }
}

it("opens the sample, paginates tensor results, and filters by name", () => {
  const { click, respond } = setup()
  click(m.sample)
  expect(screen.getByRole("status").textContent).toBe(m.loading)
  expect(TestWorker.latest.postMessage.mock.calls[0]?.[0].name).toBe(
    "sample.safetensors"
  )
  respond({
    status: "success",
    header: {
      tensors: Array.from({ length: 26 }, (_, i) => ({
        name: "weight." + i,
        dtype: "F16",
        shape: [2],
        start: i * 4,
        end: i * 4 + 4,
      })),
      metadata: {},
    },
  })
  expect(screen.getByRole("status").textContent).toBe("Showing 1–25 of 26")
  expect(
    screen.getByRole<HTMLButtonElement>("button", { name: m.previous }).disabled
  ).toBe(true)
  click(m.next)
  expect(screen.getByRole("status").textContent).toBe("Showing 26–26 of 26")
  expect(
    screen.getByRole<HTMLButtonElement>("button", { name: m.next }).disabled
  ).toBe(true)
  click(m.previous)
  const search = screen.getByRole("searchbox", { name: m.filter })
  fireEvent.change(search, { target: { value: "WEIGHT.25" } })
  expect(screen.getByRole("status").textContent).toBe("Showing 1–1 of 1")
  expect(screen.getByRole("cell", { name: "weight.25" })).toBeTruthy()
  fireEvent.change(search, { target: { value: "missing" } })
  expect(screen.getByRole("status").textContent).toBe(m.noMatches)
  expect(screen.getByText(m.noMetadata)).toBeTruthy()
  click(m.clear)
  expect(screen.getByText(m.drop)).toBeTruthy()
})

it("recovers after a failed read and copies metadata beyond the preview", async () => {
  const { click, open, respond } = setup()
  const writeText = vi.fn().mockResolvedValue(undefined)
  Object.defineProperty(navigator, "clipboard", {
    value: { writeText },
    configurable: true,
  })
  open(new File(["bad"], "bad.safetensors"))
  respond({ status: "error" })
  expect(screen.getByRole("alert").textContent).toBe(m.error)
  open(new File([], "next.safetensors"))
  act(() => TestWorker.latest.onerror?.())
  expect(screen.getByRole("alert").textContent).toBe(m.error)
  open(new File([], "metadata.safetensors"))
  const metadata = { description: "a".repeat(33_000) }
  respond({ status: "success", header: { tensors: [], metadata } })
  expect(screen.getByRole("status").textContent).toBe(m.noTensors)
  expect(
    screen.getByRole<HTMLTextAreaElement>("textbox", { name: m.metadata }).value
  ).toHaveLength(32_000)
  expect(screen.getByText(m.preview)).toBeTruthy()
  click(m.copy)
  await screen.findByRole("button", { name: m.copied })
  expect(writeText).toHaveBeenCalledWith(JSON.stringify(metadata, null, 2))
})
