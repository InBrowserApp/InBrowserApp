// @vitest-environment jsdom

import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { afterEach, beforeEach, expect, it, vi } from "vitest"
import Client from "./client"
import type { Response, Simplified } from "./core/simplify"
import messages from "./messages/en.json"

vi.mock("@workspace/ui/components/tool/offline-map", () => ({
  OfflineMap: ({ features }: { features: unknown[] }) => (
    <div data-testid="preview">{features.length}</div>
  ),
}))
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))

class MockWorker {
  static instances: MockWorker[] = []
  onmessage?: (event: MessageEvent<Response>) => void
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

function report(response: Response) {
  act(() =>
    MockWorker.instances
      .at(-1)
      ?.onmessage?.(new MessageEvent("message", { data: response }))
  )
}

const previews: Simplified = {
  original: {
    features: [{ type: "Feature", geometry: null, properties: null }],
    bytes: 1200,
    vertices: 300,
  },
  simplified: {
    features: [
      { type: "Feature", geometry: null, properties: null },
      { type: "Feature", geometry: null, properties: null },
    ],
    bytes: 600,
    vertices: 85,
  },
  percentage: 35,
  file: '{"type":"FeatureCollection","features":[]}',
}

it("opens the example, compares previews, applies changes, and downloads a file", async () => {
  render(<Client lang="en" messages={messages} />)
  const slider = screen.getByRole("slider", { name: messages.retain })
  expect(slider.getAttribute("aria-valuetext")).toBe("35%")
  fireEvent.click(screen.getByRole("button", { name: messages.example }))
  expect(document.activeElement).toBe(slider)
  expect(screen.getByRole("status").textContent).toBe(messages.reading)
  const apply = screen.getByRole("button", { name: messages.apply })
  expect(apply).toHaveProperty("disabled", true)
  report({ kind: "result", result: previews })
  expect(apply).toHaveProperty("disabled", true)
  expect(screen.getByTestId("preview").textContent).toBe("2")
  fireEvent.click(screen.getByRole("button", { name: messages.original }))
  expect(screen.getByTestId("preview").textContent).toBe("1")
  fireEvent.change(slider, { target: { value: "50" } })
  fireEvent.click(apply)
  expect(
    screen.getByRole("button", { name: messages.download })
  ).toHaveProperty("disabled", true)
  expect(MockWorker.instances.at(-1)?.postMessage).toHaveBeenCalledWith(
    expect.objectContaining({ percentage: 50 })
  )
  report({ kind: "result", result: { ...previews, percentage: 50 } })
  expect(
    screen.getByRole("columnheader", { name: /Simplified \(50%\)/ })
  ).toBeDefined()
  fireEvent.click(screen.getByRole("button", { name: messages.download }))
  const [blob, name] = vi.mocked(downloadBlob).mock.lastCall!
  expect(name).toBe("districts-simplified.geojson")
  expect(await blob.text()).toBe(previews.file)
})

it("keeps applications responsive to empty and unchanged files or worker failures", () => {
  const { container } = render(<Client lang="en" messages={messages} />)
  const input = container.querySelector('input[type="file"]')!
  const load = (name: string) =>
    fireEvent.change(input, { target: { files: [new File([], name)] } })
  load("empty.geojson")
  const empty = { features: [], vertices: 0, bytes: 30 }
  report({
    kind: "result",
    result: { ...previews, original: empty, simplified: empty },
  })
  expect(screen.getByText(messages.empty)).toBeDefined()
  expect(screen.queryByTestId("preview")).toBeNull()
  load("points.geojson")
  report({
    kind: "result",
    result: { ...previews, simplified: previews.original },
  })
  expect(screen.getByText(messages.unchanged)).toBeDefined()
  load("bad.geojson")
  const previous = MockWorker.instances.at(-1)!
  load("new.geojson")
  act(() =>
    previous.onmessage?.(
      new MessageEvent("message", {
        data: { kind: "error", error: "invalidCoordinates" },
      })
    )
  )
  expect(screen.getByRole("status").textContent).toBe(messages.reading)
  act(() => MockWorker.instances.at(-1)?.onerror?.(new ErrorEvent("error")))
  expect(screen.getByText(messages.invalid)).toBeDefined()
  expect(screen.queryByRole("button", { name: messages.download })).toBeNull()
})
