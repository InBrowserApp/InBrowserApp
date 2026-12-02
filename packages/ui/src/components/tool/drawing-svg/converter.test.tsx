import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { DrawingSvgConverter } from "./converter"
import type { DrawingResult } from "@workspace/dxf-drawing/worker"

const { createWorker } = vi.hoisted(() => ({ createWorker: vi.fn() }))
vi.mock("@workspace/dxf-drawing/worker", () => ({
  createVectorDrawingWorker: createWorker,
}))

afterEach(() => {
  cleanup()
  vi.resetAllMocks()
})

const messages = {
  open: "Open drawing",
  change: "Change drawing",
  drop: "Drop a drawing",
  example: "Try an example",
  privacy: "Files stay here",
  reading: "Reading drawing",
  failed: "Could not read the drawing",
  empty: "No geometry",
  layers: "Layers",
  selectAll: "Select all",
  clear: "Clear selection",
  preview: "SVG preview",
  noLayers: "Select a layer",
  size: "Drawing size",
  fileUnits: "drawing units",
  download: "Download SVG",
  binary: "Use ASCII DXF",
}
const outline = {
  name: "outline",
  label: "Outline",
  visible: true,
  color: "#000000",
  bounds: { x1: 0, y1: 0, x2: 15, y2: 8 },
  content: '<path d="M0 0L15 -8"/>',
}
class VectorWorker {
  onmessage?: (event: { data: DrawingResult }) => void
  postMessage = vi.fn()
  terminate = vi.fn()
  reply(data: DrawingResult) {
    act(() => this.onmessage?.({ data }))
  }
}

test("converts DWG input before reading layers and downloads using the original stem", async () => {
  const source = new File(["DWG"], "Draft.v2.DWG")
  const intermediate = new File(["DXF"], "intermediate.dxf")
  const prepare = vi.fn().mockResolvedValue(intermediate)
  const worker = new VectorWorker()
  createWorker.mockReturnValue(worker)
  const { container } = render(
    <DrawingSvgConverter
      format=".dwg"
      lang="en"
      messages={messages}
      prepare={prepare}
      example={async () => source}
    />
  )
  fireEvent.click(screen.getByRole("button", { name: messages.example }))
  await waitFor(() =>
    expect(worker.postMessage).toHaveBeenCalledWith({
      file: intermediate,
      lang: "en",
    })
  )
  expect(prepare).toHaveBeenCalledWith(source, expect.any(AbortSignal))
  worker.reply({
    kind: "ready",
    drawing: {
      millimetersPerUnit: 1,
      layers: [
        outline,
        {
          ...outline,
          name: "guides",
          label: "Construction guides",
          visible: false,
        },
      ],
    },
  })
  expect(
    screen
      .getByRole("link", { name: messages.download })
      .getAttribute("download")
  ).toBe("Draft.v2.svg")
  expect(screen.getByRole("checkbox", { name: "Outline" })).toHaveProperty(
    "checked",
    true
  )
  expect(
    screen.getByRole("checkbox", { name: "Construction guides" })
  ).toHaveProperty("checked", false)
  fireEvent.click(screen.getByRole("button", { name: messages.clear }))
  expect(screen.queryByRole("link", { name: messages.download })).toBeNull()
  fireEvent.click(screen.getByRole("checkbox", { name: "Construction guides" }))
  expect(screen.getByRole("link", { name: messages.download })).toBeDefined()
  prepare.mockRejectedValueOnce(new Error("Damaged drawing"))
  const broken = new File(["broken"], "Bad.dwg")
  fireEvent.change(container.querySelector('input[type="file"]')!, {
    target: { files: [broken] },
  })
  expect(await screen.findByText(messages.failed)).toBeDefined()
  expect(screen.getByText("Bad.dwg")).toBeDefined()
  expect(
    screen
      .getByRole("link", { name: messages.download })
      .getAttribute("download")
  ).toBe("Draft.v2.svg")
})

test("keeps the direct DXF input path and its binary format guidance", async () => {
  const source = new File(["DXF"], "Draft.dxf")
  const worker = new VectorWorker()
  createWorker.mockReturnValue(worker)
  render(
    <DrawingSvgConverter
      format=".dxf"
      lang="en"
      messages={messages}
      example={async () => source}
    />
  )
  fireEvent.click(screen.getByRole("button", { name: messages.example }))
  await waitFor(() =>
    expect(worker.postMessage).toHaveBeenCalledWith({
      file: source,
      lang: "en",
    })
  )
  worker.reply({ kind: "binary" })
  expect(screen.getByText(messages.binary)).toBeDefined()
  expect(screen.queryByRole("link", { name: messages.download })).toBeNull()
})
